import { BASE_DURATION, SCENES, clamp01, lerp } from '@/lib/timeline';

export interface SpeechSegment {
  start: number;
  end: number;
  peakRms: number;
}

export interface PauseValley {
  start: number;
  end: number;
  mid: number;
  duration: number;
}

export interface AudioAnalysisResult {
  duration: number;
  peaks: number[];
  speechSegments: SpeechSegment[];
  pauseValleys: PauseValley[];
  firstSpeechAt: number;
  lastSpeechAt: number;
}

/**
 * Analyzes an AudioBuffer in pure JS/Web Audio DSP:
 * - Builds normalized 96-bar waveform peaks for UI visualization
 * - Computes 20ms RMS energy envelope & adaptive noise floor
 * - Extracts speech segments and pause valleys (breath/sentence gaps)
 */
export function analyzeAudioBuffer(decoded: AudioBuffer): AudioAnalysisResult {
  const duration = Math.max(4, decoded.duration);
  const sampleRate = decoded.sampleRate;
  const channelData = decoded.getChannelData(0);

  // 1) 20ms RMS frames for acoustic speech/pause segmentation
  const frameSec = 0.02;
  const frameSamples = Math.max(128, Math.floor(sampleRate * frameSec));
  const frameCount = Math.floor(channelData.length / frameSamples);
  const rmsFrames: number[] = [];

  for (let f = 0; f < frameCount; f++) {
    let sumSq = 0;
    const offset = f * frameSamples;
    for (let s = 0; s < frameSamples; s++) {
      const v = channelData[offset + s];
      sumSq += v * v;
    }
    rmsFrames.push(Math.sqrt(sumSq / frameSamples));
  }

  if (rmsFrames.length === 0) {
    return {
      duration,
      peaks: Array.from({ length: 192 }, () => 0.04),
      speechSegments: [{ start: 0, end: duration, peakRms: 0.5 }],
      pauseValleys: [],
      firstSpeechAt: 0,
      lastSpeechAt: duration,
    };
  }

  const sorted = [...rmsFrames].sort((a, b) => a - b);
  const noiseFloor = sorted[Math.floor(sorted.length * 0.15)] ?? 0.004;
  const peakRef = Math.max(0.03, sorted[Math.floor(sorted.length * 0.96)] ?? 0.25);
  const speechThreshold = Math.max(noiseFloor * 2.4, peakRef * 0.085, 0.012);

  // 2) 192 high-contrast RMS waveform bars so every pause valley is clearly visible
  const barCount = 192;
  const barStep = Math.floor(channelData.length / barCount) || 1;
  const peaks: number[] = [];
  const floorCut = noiseFloor * 0.75;
  const normDenom = Math.max(0.02, peakRef - floorCut);

  for (let i = 0; i < barCount; i++) {
    let sumSq = 0;
    let maxAmp = 0;
    const startIdx = i * barStep;
    const endIdx = Math.min(channelData.length, startIdx + barStep);
    const len = Math.max(1, endIdx - startIdx);
    for (let j = startIdx; j < endIdx; j++) {
      const val = Math.abs(channelData[j]);
      sumSq += val * val;
      if (val > maxAmp) maxAmp = val;
    }
    const rms = Math.sqrt(sumSq / len);
    const blended = rms * 0.8 + maxAmp * 0.2;
    const normalized = Math.max(0, Math.min(1, (blended - floorCut) / normDenom));
    peaks.push(Math.max(0.03, Math.min(1, Math.pow(normalized, 0.85))));
  }

  // Raw active/silent intervals
  const rawSegments: SpeechSegment[] = [];
  let inSpeech = false;
  let segStart = 0;
  let segPeak = 0;

  for (let f = 0; f < rmsFrames.length; f++) {
    const t = f * frameSec;
    const rms = rmsFrames[f];
    if (rms >= speechThreshold) {
      if (!inSpeech) {
        inSpeech = true;
        segStart = t;
        segPeak = rms;
      } else if (rms > segPeak) {
        segPeak = rms;
      }
    } else if (inSpeech) {
      inSpeech = false;
      rawSegments.push({ start: segStart, end: t, peakRms: segPeak });
    }
  }
  if (inSpeech) {
    rawSegments.push({ start: segStart, end: duration, peakRms: segPeak });
  }

  // Merge consonant micro-gaps (< 0.17s) and drop tiny clicks (< 0.09s)
  const merged: SpeechSegment[] = [];
  for (const seg of rawSegments) {
    if (merged.length === 0) {
      merged.push({ ...seg });
      continue;
    }
    const prev = merged[merged.length - 1];
    if (seg.start - prev.end < 0.17) {
      prev.end = seg.end;
      prev.peakRms = Math.max(prev.peakRms, seg.peakRms);
    } else {
      merged.push({ ...seg });
    }
  }

  const speechSegments = merged.filter((s) => s.end - s.start >= 0.09);
  const pauseValleys: PauseValley[] = [];

  for (let i = 0; i < speechSegments.length - 1; i++) {
    const gapStart = speechSegments[i].end;
    const gapEnd = speechSegments[i + 1].start;
    const gapDur = gapEnd - gapStart;
    if (gapDur >= 0.16) {
      pauseValleys.push({
        start: gapStart,
        end: gapEnd,
        mid: Number(((gapStart + gapEnd) / 2).toFixed(2)),
        duration: Number(gapDur.toFixed(2)),
      });
    }
  }

  const firstSpeechAt = speechSegments[0]?.start ?? 0;
  const lastSpeechAt = speechSegments[speechSegments.length - 1]?.end ?? duration;

  return {
    duration,
    peaks,
    speechSegments,
    pauseValleys,
    firstSpeechAt: Number(firstSpeechAt.toFixed(2)),
    lastSpeechAt: Number(lastSpeechAt.toFixed(2)),
  };
}

/**
 * Snaps the 6 scene boundary timestamps to actual silence/pause valleys detected
 * inside the uploaded VO recording, weighted by the expected script proportions.
 */
export function autoAlignChaptersToAudio(
  analysis: AudioAnalysisResult,
  includeTitleBumper = true,
  scenes = SCENES,
  baseDuration = BASE_DURATION
): { cueStarts: number[]; snappedCount: number } {
  const dur = Math.max(5, analysis.duration);
  const activeStart = Math.max(0, Math.min(dur * 0.15, analysis.firstSpeechAt - 0.1));
  const activeEnd = Math.max(activeStart + 4, Math.min(dur, analysis.lastSpeechAt + 0.25));
  const activeSpan = activeEnd - activeStart;

  if (!includeTitleBumper) {
    const storyBaseStart = scenes[1]?.start ?? 0;
    const storySpan = Math.max(1, baseDuration - storyBaseStart);
    const cues: number[] = [0, 0];
    let snappedCount = 0;

    for (let i = 2; i < scenes.length; i++) {
      const norm = (scenes[i].start - storyBaseStart) / storySpan;
      const expected = activeStart + norm * activeSpan;
      const minBound = cues[i - 1] + 1.0;
      const maxBound = activeEnd - (scenes.length - i) * 0.9;
      const best = findBestPauseValley(analysis.pauseValleys, expected, minBound, maxBound, dur * 0.18);
      if (best !== null) {
        cues.push(best);
        snappedCount++;
      } else {
        cues.push(Number(Math.max(minBound, Math.min(maxBound, expected)).toFixed(2)));
      }
    }
    return { cueStarts: cues, snappedCount };
  }

  const cues: number[] = [0];
  let snappedCount = 0;

  for (let i = 1; i < scenes.length; i++) {
    const norm = scenes[i].start / baseDuration;
    const expected = activeStart + norm * activeSpan;
    const minBound = cues[i - 1] + 1.1;
    const maxBound = activeEnd - (scenes.length - i) * 1.0;
    const searchRadius = Math.max(1.8, dur * 0.16);
    const best = findBestPauseValley(analysis.pauseValleys, expected, minBound, maxBound, searchRadius);
    if (best !== null) {
      cues.push(best);
      snappedCount++;
    } else {
      cues.push(Number(Math.max(minBound, Math.min(maxBound, expected)).toFixed(2)));
    }
  }

  return { cueStarts: cues, snappedCount };
}

function findBestPauseValley(
  valleys: PauseValley[],
  expected: number,
  minBound: number,
  maxBound: number,
  searchRadius: number
): number | null {
  let bestMid: number | null = null;
  let bestScore = -Infinity;

  for (const v of valleys) {
    if (v.mid < minBound || v.mid > maxBound) continue;
    const dist = Math.abs(v.mid - expected);
    if (dist > searchRadius) continue;

    const proximityScore = 1 - dist / searchRadius;
    const clarityBonus = Math.min(0.45, v.duration * 0.65);
    const score = proximityScore * 1.2 + clarityBonus;

    if (score > bestScore) {
      bestScore = score;
      bestMid = Number(v.mid.toFixed(2));
    }
  }

  return bestMid;
}

/**
 * Inverse mapping: converts a base timeline timestamp into real audio seconds
 * according to cueStarts, used for scheduling SFX cues inside OfflineAudioContext export.
 */
export function mapBaseTimeToRealTime(
  baseTime: number,
  totalRealDuration: number,
  cueStarts: number[],
  scenes = SCENES,
  baseDuration = BASE_DURATION
): number {
  const safeTotal = Math.max(5, totalRealDuration);
  const clamped = Math.max(0, Math.min(baseDuration, baseTime));
  const baseBounds = [...scenes.map((s) => s.start), baseDuration];
  const realBounds = [...cueStarts, safeTotal];

  for (let i = 0; i < scenes.length; i++) {
    const bStart = baseBounds[i];
    const bEnd = baseBounds[i + 1];
    if (clamped <= bEnd || i === scenes.length - 1) {
      const span = Math.max(0.01, bEnd - bStart);
      const localP = clamp01((clamped - bStart) / span);
      return lerp(realBounds[i], realBounds[i + 1], localP);
    }
  }
  return safeTotal;
}
