import { ArrayBufferTarget, Muxer } from 'mp4-muxer';
import { mapBaseTimeToRealTime } from '@/lib/audioSyncEngine';
import { SOUND_CUES, ScheduledSoundCue, scheduleSoundOnContext } from '@/lib/soundFx';
import {
  BASE_DURATION,
  SCENES,
  SUBTITLES,
  SceneChapter,
  StageLayersConfig,
  SubtitleCue,
  mapRealTimeToBaseTimeline,
} from '@/lib/timeline';

export interface ExportProgress {
  phase: 'audio' | 'video' | 'finalizing';
  progress: number;
  currentFrame: number;
  totalFrames: number;
  codecLabel: string;
}

export interface ExportResult {
  blob: Blob;
  filename: string;
  mimeType: string;
  resolution: string;
}

export interface VideoFrameLayer {
  primary: HTMLVideoElement | null;
  loopVideo?: HTMLVideoElement | null;
  loopOpacity?: number;
}

export interface ColdOpenExportConfig {
  arrayBuffer: ArrayBuffer | null;
  trimStart: number;
  trimEnd: number;
  videoElement: HTMLVideoElement | null;
}

export interface ExportStageOptions {
  duration: number;
  cueStarts: number[];
  voOffset: number;
  voArrayBuffer: ArrayBuffer | null;
  soundEnabled: boolean;
  layers: StageLayersConfig;
  scenes?: SceneChapter[];
  subtitles?: SubtitleCue[];
  soundCues?: ScheduledSoundCue[];
  baseDuration?: number;
  filenamePrefix?: string;
  coldOpen?: ColdOpenExportConfig | null;
  suppressSubtitlesForBaseTime?: (baseTime: number) => boolean;
  getSvgElement: () => SVGSVGElement | null;
  setFrameRealTime: (realTime: number) => Promise<void>;
  prepareVideoFrame?: (baseTime: number) => Promise<VideoFrameLayer | null>;
  onProgress: (p: ExportProgress) => void;
  abortSignal: AbortSignal;
}

async function seekVideoForExport(
  video: HTMLVideoElement | null,
  targetSec: number
): Promise<HTMLVideoElement | null> {
  if (!video) return null;
  if (video.readyState < 1) {
    await new Promise<void>((resolve) => {
      const timer = setTimeout(resolve, 1200);
      const onLoaded = () => {
        clearTimeout(timer);
        resolve();
      };
      video.addEventListener('loadedmetadata', onLoaded, { once: true });
    });
  }
  const dur = Number.isFinite(video.duration) && video.duration > 0.05 ? video.duration : 0;
  const clamped = dur > 0 ? Math.max(0, Math.min(dur - 0.02, targetSec)) : Math.max(0, targetSec);
  if (!video.paused) video.pause();
  if (Math.abs(video.currentTime - clamped) <= 0.015 && video.readyState >= 2) {
    return video;
  }
  await new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, 420);
    const onSeeked = () => {
      clearTimeout(timer);
      resolve();
    };
    video.addEventListener('seeked', onSeeked, { once: true });
    video.currentTime = clamped;
  });
  return video;
}

async function renderMixedAudioBuffer(
  storyDuration: number,
  coldOpenDuration: number,
  coldOpen: ColdOpenExportConfig | null | undefined,
  cueStarts: number[],
  voOffset: number,
  voArrayBuffer: ArrayBuffer | null,
  soundEnabled: boolean,
  scenes: SceneChapter[],
  soundCues: ScheduledSoundCue[],
  baseDuration: number
): Promise<AudioBuffer> {
  const totalDuration = coldOpenDuration + storyDuration;
  const sampleRate = 44100;
  const totalSamples = Math.max(sampleRate, Math.ceil(totalDuration * sampleRate));
  const offlineCtx = new OfflineAudioContext(2, totalSamples, sampleRate);

  const masterComp = offlineCtx.createDynamicsCompressor();
  masterComp.threshold.setValueAtTime(-9, 0);
  masterComp.knee.setValueAtTime(6, 0);
  masterComp.ratio.setValueAtTime(5.5, 0);
  masterComp.attack.setValueAtTime(0.002, 0);
  masterComp.release.setValueAtTime(0.12, 0);
  masterComp.connect(offlineCtx.destination);

  if (coldOpen && coldOpenDuration > 0 && coldOpen.arrayBuffer) {
    try {
      const decodedCold = await offlineCtx.decodeAudioData(coldOpen.arrayBuffer.slice(0));
      const src = offlineCtx.createBufferSource();
      src.buffer = decodedCold;

      const coldGain = offlineCtx.createGain();
      coldGain.gain.setValueAtTime(0.01, 0);
      coldGain.gain.linearRampToValueAtTime(1.0, Math.min(0.025, coldOpenDuration * 0.25));
      coldGain.gain.setValueAtTime(1.0, Math.max(0.03, coldOpenDuration - 0.035));
      coldGain.gain.linearRampToValueAtTime(0.001, coldOpenDuration);

      src.connect(coldGain);
      coldGain.connect(masterComp);
      const safeStart = Math.max(0, Math.min(decodedCold.duration - 0.05, coldOpen.trimStart));
      const playLen = Math.min(coldOpenDuration, Math.max(0.05, decodedCold.duration - safeStart));
      src.start(0, safeStart, playLen);
    } catch {
      // Ignore undecodable cold open audio track gracefully
    }
  }

  if (voArrayBuffer) {
    try {
      const decodedVo = await offlineCtx.decodeAudioData(voArrayBuffer.slice(0));
      const src = offlineCtx.createBufferSource();
      src.buffer = decodedVo;
      src.connect(masterComp);
      if (voOffset >= 0) {
        src.start(coldOpenDuration, voOffset);
      } else {
        src.start(coldOpenDuration - voOffset, 0);
      }
    } catch {
      // Fallback gracefully if custom audio codec isn't decodable
    }
  }

  if (soundEnabled) {
    if (coldOpenDuration > 0.1) {
      scheduleSoundOnContext(
        offlineCtx,
        masterComp,
        'riser_whoosh',
        Math.max(0.04, coldOpenDuration - 0.08),
        1.45
      );
    }
    const titleEnd = scenes[1]?.start ?? 0;
    const isSeamlessLoopMode = cueStarts[1] !== undefined && cueStarts[1] <= 0.01;
    for (const cue of soundCues) {
      if (isSeamlessLoopMode && cue.time < titleEnd) {
        continue;
      }
      if (
        isSeamlessLoopMode &&
        (cue.type === 'boom' ||
          cue.type === 'thunder' ||
          cue.type === 'stamp' ||
          cue.type === 'whoosh' ||
          cue.type === 'news_hit') &&
        (cue.time < titleEnd + 0.35 || cue.time >= baseDuration - 1.2)
      ) {
        continue;
      }
      const realWhen =
        coldOpenDuration +
        mapBaseTimeToRealTime(cue.time, storyDuration, cueStarts, scenes, baseDuration) -
        voOffset;
      if (realWhen >= coldOpenDuration && realWhen < totalDuration - 0.05) {
        scheduleSoundOnContext(offlineCtx, masterComp, cue.type, realWhen, 1.45);
      }
    }
  }

  return offlineCtx.startRendering();
}

function drawCoverVideoFrame(
  ctx: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  targetW: number,
  targetH: number,
  alpha = 1
) {
  if (video.readyState < 2 || video.videoWidth <= 0 || video.videoHeight <= 0) return;
  const vw = video.videoWidth;
  const vh = video.videoHeight;
  const targetAspect = targetW / targetH;
  const srcAspect = vw / vh;

  let sx = 0;
  let sy = 0;
  let sw = vw;
  let sh = vh;

  if (srcAspect > targetAspect) {
    sw = vh * targetAspect;
    sx = (vw - sw) / 2;
  } else if (srcAspect < targetAspect) {
    sh = vw / targetAspect;
    sy = (vh - sh) / 2;
  }

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.drawImage(video, sx, sy, sw, sh, 0, 0, targetW, targetH);
  ctx.restore();
}

async function drawStageFrameToCanvas(
  svgEl: SVGSVGElement,
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  baseTime: number,
  layers: StageLayersConfig,
  subtitles: SubtitleCue[],
  videoLayer?: VideoFrameLayer | null,
  suppressSubtitle = false
): Promise<void> {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
  clone.setAttribute('width', String(canvas.width));
  clone.setAttribute('height', String(canvas.height));

  const styleNode = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  styleNode.textContent = `
    .stage-font-display { font-family: "Bricolage Grotesque", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif; }
    .stage-font-mono { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace; }
  `;
  clone.insertBefore(styleNode, clone.firstChild);

  const xml = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  try {
    const img = new Image();
    img.decoding = 'sync';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('SVG rasterization failed'));
      img.src = url;
    });
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (
      videoLayer &&
      (videoLayer.primary ||
        (videoLayer.loopVideo && (videoLayer.loopOpacity ?? 0) > 0.005))
    ) {
      ctx.fillStyle = '#090D14';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (videoLayer.primary) {
        drawCoverVideoFrame(ctx, videoLayer.primary, canvas.width, canvas.height, 1);
      }
      if (videoLayer.loopVideo && (videoLayer.loopOpacity ?? 0) > 0.005) {
        drawCoverVideoFrame(
          ctx,
          videoLayer.loopVideo,
          canvas.width,
          canvas.height,
          videoLayer.loopOpacity ?? 0
        );
      }
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  } finally {
    URL.revokeObjectURL(url);
  }

  if (layers.subtitles && !suppressSubtitle) {
    const activeSubtitle = subtitles.find((c) => baseTime >= c.start && baseTime < c.end);
    if (activeSubtitle) {
      drawOutlinedSubtitle(ctx, activeSubtitle.text, canvas.width, canvas.height);
    }
  }
}

function drawOutlinedSubtitle(
  ctx: CanvasRenderingContext2D,
  text: string,
  width: number,
  height: number
) {
  const fontSize = Math.round(width * 0.042);
  ctx.save();
  ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;

  const maxWidth = width * 0.86;
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  const lineHeight = fontSize * 1.26;
  const topY = height * 0.840;

  lines.forEach((line, idx) => {
    const y = topY + idx * lineHeight;
    ctx.shadowColor = 'rgba(15, 10, 6, 0.9)';
    ctx.shadowBlur = Math.round(width * 0.015);
    ctx.shadowOffsetY = 2;
    ctx.strokeStyle = '#1A130D';
    ctx.lineWidth = Math.max(6, Math.round(fontSize * 0.22));
    ctx.strokeText(line, width / 2, y);

    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#FAF6EE';
    ctx.fillText(line, width / 2, y);
  });

  ctx.restore();
}

async function selectWebCodecsVideoConfig(): Promise<{
  codec: string;
  width: number;
  height: number;
  bitrate: number;
} | null> {
  if (typeof VideoEncoder === 'undefined' || typeof AudioEncoder === 'undefined') {
    return null;
  }

  const audioSupport = await AudioEncoder.isConfigSupported({
    codec: 'mp4a.40.2',
    numberOfChannels: 2,
    sampleRate: 44100,
    bitrate: 128_000,
  }).catch(() => ({ supported: false }));

  if (!audioSupport.supported) return null;

  const candidates = [
    { codec: 'avc1.640029', width: 1080, height: 1920, bitrate: 6_000_000 },
    { codec: 'avc1.4d0028', width: 1080, height: 1920, bitrate: 6_000_000 },
    { codec: 'avc1.420028', width: 1080, height: 1920, bitrate: 5_500_000 },
    { codec: 'avc1.4d001f', width: 720, height: 1280, bitrate: 4_000_000 },
    { codec: 'avc1.42001f', width: 720, height: 1280, bitrate: 3_800_000 },
  ];

  for (const c of candidates) {
    try {
      const res = await VideoEncoder.isConfigSupported({
        codec: c.codec,
        width: c.width,
        height: c.height,
        bitrate: c.bitrate,
        framerate: 30,
      });
      if (res.supported) return c;
    } catch {
      // try next candidate
    }
  }

  return null;
}

export async function exportStageVideo(options: ExportStageOptions): Promise<ExportResult> {
  const {
    duration,
    cueStarts,
    voOffset,
    voArrayBuffer,
    soundEnabled,
    coldOpen,
    onProgress,
    abortSignal,
  } = options;

  const scenes = options.scenes ?? SCENES;
  const subtitles = options.subtitles ?? SUBTITLES;
  const soundCues = options.soundCues ?? SOUND_CUES;
  const baseDuration = options.baseDuration ?? BASE_DURATION;
  const filenamePrefix = options.filenamePrefix ?? 'KKGPAI_Motion_9x16';

  const coldOpenDuration = coldOpen
    ? Math.max(0, coldOpen.trimEnd - coldOpen.trimStart)
    : 0;
  const totalDuration = coldOpenDuration + duration;

  const fps = 30;
  const totalFrames = Math.max(1, Math.ceil(totalDuration * fps));

  onProgress({
    phase: 'audio',
    progress: 0.02,
    currentFrame: 0,
    totalFrames,
    codecLabel: coldOpenDuration > 0 ? 'Meracik Klip Pembuka + VO + SFX' : 'Meracik Audio VO + SFX',
  });

  const mixedAudio = await renderMixedAudioBuffer(
    duration,
    coldOpenDuration,
    coldOpen,
    cueStarts,
    voOffset,
    voArrayBuffer,
    soundEnabled,
    scenes,
    soundCues,
    baseDuration
  );

  if (abortSignal.aborted) throw new DOMException('Export dibatalkan', 'AbortError');

  const webCodecsCfg = await selectWebCodecsVideoConfig();

  if (webCodecsCfg) {
    return exportViaWebCodecsMp4({
      ...options,
      scenes,
      subtitles,
      baseDuration,
      coldOpenDuration,
      totalDuration,
      filenamePrefix,
      fps,
      totalFrames,
      mixedAudio,
      width: webCodecsCfg.width,
      height: webCodecsCfg.height,
      codec: webCodecsCfg.codec,
      bitrate: webCodecsCfg.bitrate,
    });
  }

  return exportViaMediaRecorder({
    ...options,
    scenes,
    subtitles,
    baseDuration,
    coldOpenDuration,
    totalDuration,
    filenamePrefix,
    fps,
    totalFrames,
    mixedAudio,
  });
}

async function exportViaWebCodecsMp4(
  opts: ExportStageOptions & {
    scenes: SceneChapter[];
    subtitles: SubtitleCue[];
    baseDuration: number;
    coldOpenDuration: number;
    totalDuration: number;
    filenamePrefix: string;
    fps: number;
    totalFrames: number;
    mixedAudio: AudioBuffer;
    width: number;
    height: number;
    codec: string;
    bitrate: number;
  }
): Promise<ExportResult> {
  const {
    duration,
    cueStarts,
    voOffset,
    layers,
    scenes,
    subtitles,
    baseDuration,
    coldOpenDuration,
    filenamePrefix,
    fps,
    totalFrames,
    mixedAudio,
    width,
    height,
    codec,
    bitrate,
    coldOpen,
    suppressSubtitlesForBaseTime,
    getSvgElement,
    setFrameRealTime,
    prepareVideoFrame,
    onProgress,
    abortSignal,
  } = opts;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context tidak tersedia.');

  const muxer = new Muxer({
    target: new ArrayBufferTarget(),
    video: { codec: 'avc', width, height },
    audio: { codec: 'aac', numberOfChannels: 2, sampleRate: 44100 },
    fastStart: 'in-memory',
  });

  const videoEncoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: (err) => {
      throw err;
    },
  });

  videoEncoder.configure({ codec, width, height, bitrate, framerate: fps });

  const audioEncoder = new AudioEncoder({
    output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
    error: (err) => {
      throw err;
    },
  });

  audioEncoder.configure({
    codec: 'mp4a.40.2',
    numberOfChannels: 2,
    sampleRate: 44100,
    bitrate: 128_000,
  });

  const ch0 = mixedAudio.getChannelData(0);
  const ch1 = mixedAudio.numberOfChannels > 1 ? mixedAudio.getChannelData(1) : ch0;
  const chunkFrames = 4096;

  for (let offset = 0; offset < mixedAudio.length; offset += chunkFrames) {
    if (abortSignal.aborted) {
      videoEncoder.close();
      audioEncoder.close();
      throw new DOMException('Export dibatalkan', 'AbortError');
    }
    const frames = Math.min(chunkFrames, mixedAudio.length - offset);
    const planar = new Float32Array(frames * 2);
    planar.set(ch0.subarray(offset, offset + frames), 0);
    planar.set(ch1.subarray(offset, offset + frames), frames);

    const audioData = new AudioData({
      format: 'f32-planar',
      sampleRate: 44100,
      numberOfFrames: frames,
      numberOfChannels: 2,
      timestamp: Math.round((offset / 44100) * 1_000_000),
      data: planar,
    });
    audioEncoder.encode(audioData);
    audioData.close();
  }
  await audioEncoder.flush();
  audioEncoder.close();

  const codecLabel = `Render MP4 (${width}×${height} H.264)`;

  for (let f = 0; f < totalFrames; f++) {
    if (abortSignal.aborted) {
      videoEncoder.close();
      throw new DOMException('Export dibatalkan', 'AbortError');
    }

    const realTime = f / fps;
    await setFrameRealTime(realTime);

    const svgEl = getSvgElement();
    if (!svgEl) {
      videoEncoder.close();
      throw new Error('Elemen SVG panggung tidak ditemukan.');
    }

    const shifted = Math.max(
      0,
      Math.min(duration, realTime - coldOpenDuration + voOffset)
    );
    const baseTime = mapRealTimeToBaseTimeline(
      shifted,
      duration,
      cueStarts,
      scenes,
      baseDuration
    );

    const isColdOpenFrame = coldOpenDuration > 0 && realTime < coldOpenDuration;
    let videoLayer: VideoFrameLayer | null = null;
    if (isColdOpenFrame && coldOpen?.videoElement) {
      const coldEl = await seekVideoForExport(
        coldOpen.videoElement,
        coldOpen.trimStart + realTime
      );
      if (coldEl) videoLayer = { primary: coldEl };
    } else if (!isColdOpenFrame && prepareVideoFrame) {
      videoLayer = await prepareVideoFrame(baseTime);
    }

    const suppressSub =
      isColdOpenFrame ||
      (suppressSubtitlesForBaseTime ? suppressSubtitlesForBaseTime(baseTime) : false);

    await drawStageFrameToCanvas(
      svgEl,
      canvas,
      ctx,
      baseTime,
      layers,
      subtitles,
      videoLayer,
      suppressSub
    );

    while (videoEncoder.encodeQueueSize > 8) {
      await new Promise((r) => setTimeout(r, 10));
    }

    const frame = new VideoFrame(canvas, {
      timestamp: Math.round(realTime * 1_000_000),
      duration: Math.round(1_000_000 / fps),
    });
    videoEncoder.encode(frame, { keyFrame: f % 60 === 0 });
    frame.close();

    onProgress({
      phase: 'video',
      progress: (f + 1) / totalFrames,
      currentFrame: f + 1,
      totalFrames,
      codecLabel,
    });
  }

  onProgress({
    phase: 'finalizing',
    progress: 1,
    currentFrame: totalFrames,
    totalFrames,
    codecLabel: 'Membungkus file .MP4...',
  });

  await videoEncoder.flush();
  videoEncoder.close();
  muxer.finalize();

  const { buffer } = muxer.target;
  const blob = new Blob([buffer], { type: 'video/mp4' });
  return {
    blob,
    filename: `${filenamePrefix}_${width}x${height}.mp4`,
    mimeType: 'video/mp4',
    resolution: `${width}×${height}`,
  };
}

async function exportViaMediaRecorder(
  opts: ExportStageOptions & {
    scenes: SceneChapter[];
    subtitles: SubtitleCue[];
    baseDuration: number;
    coldOpenDuration: number;
    totalDuration: number;
    filenamePrefix: string;
    fps: number;
    totalFrames: number;
    mixedAudio: AudioBuffer;
  }
): Promise<ExportResult> {
  const {
    duration,
    cueStarts,
    voOffset,
    layers,
    scenes,
    subtitles,
    baseDuration,
    coldOpenDuration,
    totalDuration,
    filenamePrefix,
    fps,
    totalFrames,
    mixedAudio,
    coldOpen,
    suppressSubtitlesForBaseTime,
    getSvgElement,
    setFrameRealTime,
    prepareVideoFrame,
    onProgress,
    abortSignal,
  } = opts;

  const width = 720;
  const height = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D tidak didukung.');

  const mimeCandidates = [
    'video/mp4;codecs=avc1,mp4a.40.2',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
  ];
  const selectedMime =
    mimeCandidates.find(
      (m) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)
    ) || '';

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  const liveAudioCtx = new AudioCtx();
  const dest = liveAudioCtx.createMediaStreamDestination();
  const audioSrc = liveAudioCtx.createBufferSource();
  audioSrc.buffer = mixedAudio;
  audioSrc.connect(dest);

  const canvasStream = canvas.captureStream(fps);
  const combinedStream = new MediaStream([
    ...canvasStream.getVideoTracks(),
    ...dest.stream.getAudioTracks(),
  ]);

  const recorder = new MediaRecorder(combinedStream, {
    ...(selectedMime ? { mimeType: selectedMime } : {}),
    videoBitsPerSecond: 4_500_000,
  });

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const stoppedPromise = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });

  await setFrameRealTime(0);
  const startSvg = getSvgElement();
  if (startSvg) {
    const startBase = mapRealTimeToBaseTimeline(0, duration, cueStarts, scenes, baseDuration);
    let startVideoLayer: VideoFrameLayer | null = null;
    if (coldOpenDuration > 0 && coldOpen?.videoElement) {
      const coldEl = await seekVideoForExport(coldOpen.videoElement, coldOpen.trimStart);
      if (coldEl) startVideoLayer = { primary: coldEl };
    } else if (prepareVideoFrame) {
      startVideoLayer = await prepareVideoFrame(startBase);
    }
    const suppressStart =
      coldOpenDuration > 0 ||
      (suppressSubtitlesForBaseTime ? suppressSubtitlesForBaseTime(startBase) : false);
    await drawStageFrameToCanvas(
      startSvg,
      canvas,
      ctx,
      startBase,
      layers,
      subtitles,
      startVideoLayer,
      suppressStart
    );
  }

  recorder.start(250);
  audioSrc.start(0);
  const startWall = performance.now();
  const isMp4 = selectedMime.includes('mp4');
  const codecLabel = isMp4
    ? `Rekam Langsung MP4 (${width}×${height})`
    : `Rekam Langsung WebM (${width}×${height})`;

  try {
    while (true) {
      if (abortSignal.aborted) {
        throw new DOMException('Rekaman dibatalkan', 'AbortError');
      }
      const elapsed = (performance.now() - startWall) / 1000;
      if (elapsed >= totalDuration) break;

      await setFrameRealTime(elapsed);
      const svgEl = getSvgElement();
      if (svgEl) {
        const shifted = Math.max(
          0,
          Math.min(duration, elapsed - coldOpenDuration + voOffset)
        );
        const baseTime = mapRealTimeToBaseTimeline(
          shifted,
          duration,
          cueStarts,
          scenes,
          baseDuration
        );
        const isColdOpenFrame = coldOpenDuration > 0 && elapsed < coldOpenDuration;
        let videoLayer: VideoFrameLayer | null = null;
        if (isColdOpenFrame && coldOpen?.videoElement) {
          const coldEl = await seekVideoForExport(
            coldOpen.videoElement,
            coldOpen.trimStart + elapsed
          );
          if (coldEl) videoLayer = { primary: coldEl };
        } else if (!isColdOpenFrame && prepareVideoFrame) {
          videoLayer = await prepareVideoFrame(baseTime);
        }
        const suppressSub =
          isColdOpenFrame ||
          (suppressSubtitlesForBaseTime ? suppressSubtitlesForBaseTime(baseTime) : false);
        await drawStageFrameToCanvas(
          svgEl,
          canvas,
          ctx,
          baseTime,
          layers,
          subtitles,
          videoLayer,
          suppressSub
        );
      }

      onProgress({
        phase: 'video',
        progress: Math.min(0.99, elapsed / totalDuration),
        currentFrame: Math.min(totalFrames, Math.floor(elapsed * fps)),
        totalFrames,
        codecLabel,
      });

      await new Promise((r) => setTimeout(r, 1000 / fps));
    }
  } finally {
    try {
      audioSrc.stop();
    } catch {
      // ignore
    }
    if (recorder.state !== 'inactive') {
      recorder.stop();
    }
    await stoppedPromise;
    combinedStream.getTracks().forEach((tr) => tr.stop());
    liveAudioCtx.close().catch(() => {});
  }

  const finalMime = recorder.mimeType || (isMp4 ? 'video/mp4' : 'video/webm');
  const ext = finalMime.includes('mp4') ? 'mp4' : 'webm';
  const blob = new Blob(chunks, { type: finalMime });

  return {
    blob,
    filename: `${filenamePrefix}_${width}x${height}.${ext}`,
    mimeType: finalMime,
    resolution: `${width}×${height}`,
  };
}

export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
