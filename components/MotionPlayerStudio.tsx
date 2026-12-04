'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  Captions,
  Check,
  Clapperboard,
  Copy,
  Download,
  Film,
  Image as ImageIcon,
  ImagePlus,
  Images,
  Link2,
  Loader2,
  Maximize2,
  Minimize2,
  Newspaper,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Scissors,
  Sparkles,
  Trash2,
  Upload,
  Video,
  Volume2,
  VolumeX,
  Wand2,
} from 'lucide-react';
import { FbPostStudio } from '@/components/FbPostStudio';
import { CoverPosterStage } from '@/components/motion/CoverPosterStage';
import { MotionStage } from '@/components/motion/MotionStage';
import { PublishKitCard } from '@/components/PublishKitCard';
import {
  AudioAnalysisResult,
  analyzeAudioBuffer,
  autoAlignChaptersToAudio,
} from '@/lib/audioSyncEngine';
import { ALL_EMBLEM_ASSET_URLS } from '@/lib/emblems';
import { renderSvgElementToPngBlob } from '@/lib/fbImageExporter';
import { soundEngine } from '@/lib/soundFx';
import {
  fileToCompressedDataUrl,
  preloadStageImages,
} from '@/lib/stageImageCache';
import { NEWS_THEMES } from '@/lib/newsThemes';
import {
  DESIGN_STYLES,
  DesignStyleId,
  STORY_THEMES,
  StoryTheme,
  ThemeId,
  getThemeById,
} from '@/lib/themes';
import {
  StageLayersConfig,
  easeInOutCubic,
  formatTimecode,
  mapRealTimeToBaseTimeline,
  progressIn,
} from '@/lib/timeline';
import {
  ExportProgress,
  ExportResult,
  exportStageVideo,
  triggerBlobDownload,
} from '@/lib/videoExporter';
import { buildVoStylePrompt } from '@/lib/voStyle';

interface ColdOpenClipState {
  url: string;
  name: string;
  rawDuration: number;
  trimStart: number;
  trimEnd: number;
  arrayBuffer: ArrayBuffer | null;
}

const CUSTOM_EPISODES_KEY = 'kkgpai_custom_episodes_v1';
const CUSTOM_EPISODES_EVENT = 'kkgpai-custom-episodes-changed';
const MAX_CUSTOM_EPISODES = 5;
const MAX_VISIBLE_EPISODES = 5;
const EMPTY_CUSTOM_THEMES: StoryTheme[] = [];

let cachedRawCustomThemes: string | null = null;
let cachedParsedCustomThemes: StoryTheme[] = EMPTY_CUSTOM_THEMES;

function readCustomThemesSnapshot(): StoryTheme[] {
  if (typeof window === 'undefined') return EMPTY_CUSTOM_THEMES;
  try {
    const raw = window.localStorage.getItem(CUSTOM_EPISODES_KEY);
    if (raw === cachedRawCustomThemes) return cachedParsedCustomThemes;
    cachedRawCustomThemes = raw;
    if (!raw) {
      cachedParsedCustomThemes = EMPTY_CUSTOM_THEMES;
      return cachedParsedCustomThemes;
    }
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed)
      ? (parsed as StoryTheme[]).slice(0, MAX_CUSTOM_EPISODES)
      : EMPTY_CUSTOM_THEMES;
    cachedParsedCustomThemes = list;
    return cachedParsedCustomThemes;
  } catch {
    return EMPTY_CUSTOM_THEMES;
  }
}

function writeCustomThemesStore(next: StoryTheme[]) {
  if (typeof window === 'undefined') return;
  try {
    const trimmed = next.slice(0, MAX_CUSTOM_EPISODES);
    const raw = JSON.stringify(trimmed);
    window.localStorage.setItem(CUSTOM_EPISODES_KEY, raw);
    cachedRawCustomThemes = raw;
    cachedParsedCustomThemes = trimmed;
    window.dispatchEvent(new Event(CUSTOM_EPISODES_EVENT));
  } catch {
    // ignore storage quota issues gracefully
  }
}

function subscribeCustomThemes(onChange: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handler = () => onChange();
  window.addEventListener(CUSTOM_EPISODES_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(CUSTOM_EPISODES_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

function buildDefaultCuesForTheme(theme: StoryTheme, withTitle: boolean): number[] {
  if (withTitle) {
    return theme.scenes.map((s) => s.start);
  }
  const offset = theme.scenes[1]?.start ?? 0;
  return theme.scenes.map((s, idx) =>
    idx <= 1 ? 0 : Number(Math.max(0.5, s.start - offset).toFixed(2))
  );
}

function getThemeVisualDuration(theme: StoryTheme, withTitle: boolean): number {
  if (withTitle) return theme.baseDuration;
  const offset = theme.scenes[1]?.start ?? 0;
  return Number(Math.max(5, theme.baseDuration - offset).toFixed(2));
}

export function MotionPlayerStudio() {
  const initialTheme = STORY_THEMES[0];

  const customThemes = useSyncExternalStore(
    subscribeCustomThemes,
    readCustomThemesSnapshot,
    () => EMPTY_CUSTOM_THEMES
  );
  const allThemes = useMemo(
    () => [...customThemes, ...NEWS_THEMES].slice(0, MAX_VISIBLE_EPISODES),
    [customThemes]
  );

  const [activeThemeId, setActiveThemeId] = useState<ThemeId>(initialTheme.id);
  const activeTheme = useMemo(
    () => getThemeById(activeThemeId, customThemes),
    [activeThemeId, customThemes]
  );

  const [designStyle, setDesignStyle] = useState<DesignStyleId>('cinematic-dark');
  const [selectedTitle, setSelectedTitle] = useState<string>(initialTheme.titleOptions[0]);
  const [includeTitleBumper, setIncludeTitleBumper] = useState<boolean>(
    initialTheme.defaultIncludeTitle
  );
  const [cueStarts, setCueStarts] = useState<number[]>(() =>
    buildDefaultCuesForTheme(initialTheme, initialTheme.defaultIncludeTitle)
  );

  // Playback State
  const [realTime, setRealTime] = useState<number>(1.8);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);
  const [loopVideo, setLoopVideo] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const [copiedVoStyle, setCopiedVoStyle] = useState<boolean>(false);
  const [voStyleOverrides, setVoStyleOverrides] = useState<Record<string, string>>({});
  const [workspaceMode, setWorkspaceMode] = useState<'video' | 'fb-post'>('video');

  // Uploaded VO & In-App DSP State
  const [voUrl, setVoUrl] = useState<string | null>(null);
  const [voFileName, setVoFileName] = useState<string>('');
  const [voDuration, setVoDuration] = useState<number>(
    getThemeVisualDuration(initialTheme, initialTheme.defaultIncludeTitle)
  );
  const [voOffset, setVoOffset] = useState<number>(0);
  const [audioAnalysis, setAudioAnalysis] = useState<AudioAnalysisResult | null>(null);
  const [syncNotice, setSyncNotice] = useState<string>(
    'Siap menerima rekaman VO untuk tema ini (mode seamless loop tanpa pembacaan judul).'
  );
  const [voError, setVoError] = useState<string | null>(null);

  // Live Tap-to-Sync Mode
  const [isTapSyncing, setIsTapSyncing] = useState<boolean>(false);
  const [tapTargetIdx, setTapTargetIdx] = useState<number>(2);
  const [draggingCueIdx, setDraggingCueIdx] = useState<number | null>(null);

  // News Link / Topic Generator State
  const [newsInput, setNewsInput] = useState<string>('');
  const [newsPillar, setNewsPillar] = useState<string>('Berita Terkini · Otomatis');
  const [newsTone, setNewsTone] = useState<string>('Dramatik & Investigatif');
  const [isGeneratingEpisode, setIsGeneratingEpisode] = useState<boolean>(false);
  const [generateError, setGenerateError] = useState<string | null>(null);

  // Per-Scene Photo Override State (themeId -> sceneIndex -> DataURL)
  const [photoOverridesByTheme, setPhotoOverridesByTheme] = useState<
    Record<string, Record<number, string>>
  >({});

  // Per-Scene Short Video Clip Override State (themeId -> sceneIndex -> { url, name })
  const [videoOverridesByTheme, setVideoOverridesByTheme] = useState<
    Record<string, Record<number, { url: string; name: string }>>
  >({});

  // Editorial Upgrades: Source Footer, Kinetic Mode Toggle, 9:16 Cover Text & Pre-VO Cold Open Clip
  const [sourceFooterByTheme, setSourceFooterByTheme] = useState<Record<string, string>>({});
  const [kineticModeByTheme, setKineticModeByTheme] = useState<Record<string, boolean>>({});
  const [coverTextByTheme, setCoverTextByTheme] = useState<Record<string, string>>({});
  const [coldOpenByTheme, setColdOpenByTheme] = useState<Record<string, ColdOpenClipState>>({});
  const [isExportingCover, setIsExportingCover] = useState<boolean>(false);

  // Export MP4 State
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<ExportProgress | null>(null);
  const [lastExportResult, setLastExportResult] = useState<ExportResult | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const [layers, setLayers] = useState<StageLayersConfig>({
    paperGrain: true,
    whiteCutoutBorder: true,
    brassPins: true,
    stopMotionCadence: true,
    subtitles: true,
    showWatermark: false,
  });

  const stageWrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const coverSvgRef = useRef<SVGSVGElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const scenePhotoInputRef = useRef<HTMLInputElement | null>(null);
  const pendingPhotoSceneIdxRef = useRef<number>(1);
  const sceneVideoInputRef = useRef<HTMLInputElement | null>(null);
  const pendingVideoSceneIdxRef = useRef<number>(1);
  const coldOpenInputRef = useRef<HTMLInputElement | null>(null);
  const coldOpenVideoRef = useRef<HTMLVideoElement | null>(null);
  const stageVideoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const videoOverridesRef = useRef<Record<string, Record<number, { url: string; name: string }>>>({});
  const coldOpenRef = useRef<Record<string, ColdOpenClipState>>({});
  const waveformRef = useRef<HTMLDivElement | null>(null);
  const voBufferRef = useRef<ArrayBuffer | null>(null);
  const exportAbortRef = useRef<AbortController | null>(null);
  const prevBaseTimeRef = useRef<number>(
    mapRealTimeToBaseTimeline(
      1.8,
      getThemeVisualDuration(initialTheme, initialTheme.defaultIncludeTitle),
      buildDefaultCuesForTheme(initialTheme, initialTheme.defaultIncludeTitle),
      initialTheme.scenes,
      initialTheme.baseDuration
    )
  );
  const rafRef = useRef<number | null>(null);
  const lastFrameTsRef = useRef<number | null>(null);
  const lastDragEndRef = useRef<number>(0);

  const effectiveDuration = voUrl
    ? voDuration
    : getThemeVisualDuration(activeTheme, includeTitleBumper);
  const isThemeDefaultVo = Boolean(
    activeTheme.defaultVoUrl && voUrl === activeTheme.defaultVoUrl
  );

  const activeColdOpen = coldOpenByTheme[activeTheme.id] ?? null;
  const coldOpenDuration = activeColdOpen
    ? Math.max(0.2, Number((activeColdOpen.trimEnd - activeColdOpen.trimStart).toFixed(2)))
    : 0;
  const totalDuration = coldOpenDuration + effectiveDuration;
  const coldOpenTime =
    activeColdOpen && realTime < coldOpenDuration ? realTime : null;
  const storyRealTime = Math.max(
    0,
    Math.min(effectiveDuration, realTime - coldOpenDuration)
  );

  const activeSourceFooter =
    sourceFooterByTheme[activeTheme.id] ??
    activeTheme.customVisual?.sourceAttribution ??
    '';
  const activeKineticMode =
    kineticModeByTheme[activeTheme.id] ??
    Boolean(activeTheme.customVisual?.kineticMode);
  const activeCoverText =
    coverTextByTheme[activeTheme.id] ??
    activeTheme.publishKit.coverOverlayText ??
    selectedTitle;
  const hasKineticBeats = Boolean(
    activeTheme.customVisual?.scenes.some(
      (s) => s.kineticBeats && s.kineticBeats.length > 0
    )
  );

  const baseTime = useMemo(() => {
    const shifted = Math.max(
      0,
      Math.min(effectiveDuration, storyRealTime + (voUrl ? voOffset : 0))
    );
    return mapRealTimeToBaseTimeline(
      shifted,
      effectiveDuration,
      cueStarts,
      activeTheme.scenes,
      activeTheme.baseDuration
    );
  }, [
    storyRealTime,
    voOffset,
    voUrl,
    effectiveDuration,
    cueStarts,
    activeTheme.scenes,
    activeTheme.baseDuration,
  ]);

  const activeScene = useMemo(() => {
    return (
      activeTheme.scenes.find((s) => baseTime >= s.start && baseTime < s.end) ||
      activeTheme.scenes[activeTheme.scenes.length - 1]
    );
  }, [activeTheme.scenes, baseTime]);

  const triggerSoundsInWindow = useCallback(
    (fromBase: number, toBase: number) => {
      if (!soundEnabled || isExporting || toBase <= fromBase) return;
      const titleEnd = activeTheme.scenes[1]?.start ?? 0;
      const isLoopMode = !includeTitleBumper && loopVideo;
      for (const cue of activeTheme.soundCues) {
        if (
          isLoopMode &&
          (cue.type === 'boom' ||
            cue.type === 'thunder' ||
            cue.type === 'stamp' ||
            cue.type === 'whoosh' ||
            cue.type === 'news_hit') &&
          (cue.time < titleEnd + 0.35 || cue.time >= activeTheme.baseDuration - 1.2)
        ) {
          continue;
        }
        if (cue.time > fromBase && cue.time <= toBase) {
          soundEngine.play(cue.type);
        }
      }
    },
    [
      soundEnabled,
      isExporting,
      includeTitleBumper,
      loopVideo,
      activeTheme.soundCues,
      activeTheme.scenes,
      activeTheme.baseDuration,
    ]
  );

  const decodeBufferAndAnalyze = useCallback(async (arrayBuf: ArrayBuffer) => {
    voBufferRef.current = arrayBuf.slice(0);
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();
    try {
      const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
      return analyzeAudioBuffer(decoded);
    } finally {
      ctx.close().catch(() => {});
    }
  }, []);

  // Switch between catalog themes and generated episodes cleanly
  const handleSelectTheme = useCallback(
    async (theme: StoryTheme) => {
      if (isExporting) return;
      if (audioRef.current) audioRef.current.pause();
      if (voUrl && voUrl.startsWith('blob:')) URL.revokeObjectURL(voUrl);

      setIsPlaying(false);
      setIsTapSyncing(false);
      setHasInteracted(false);
      setVoError(null);
      setExportError(null);
      setLastExportResult(null);

      setActiveThemeId(theme.id);
      setSelectedTitle(theme.titleOptions[0]);
      setIncludeTitleBumper(theme.defaultIncludeTitle);

      const nextCues = buildDefaultCuesForTheme(theme, theme.defaultIncludeTitle);
      setCueStarts(nextCues);
      setVoOffset(0);

      if (theme.defaultVoUrl) {
        setVoUrl(theme.defaultVoUrl);
        setVoFileName(theme.defaultVoName || 'VO_Demo.wav');
        setVoDuration(theme.baseDuration);
        setRealTime(2.1);
        prevBaseTimeRef.current = 2.1;
        setSyncNotice('VO demo bawaan dimuat dan dikunci presisi.');
        try {
          const res = await fetch(theme.defaultVoUrl);
          if (res.ok) {
            const analysis = await decodeBufferAndAnalyze(await res.arrayBuffer());
            setAudioAnalysis(analysis);
          }
        } catch {
          setAudioAnalysis(null);
        }
      } else {
        setVoUrl(null);
        setVoFileName('');
        voBufferRef.current = null;
        setAudioAnalysis(null);
        const visDur = getThemeVisualDuration(theme, theme.defaultIncludeTitle);
        setVoDuration(visDur);
        setRealTime(1.8);
        prevBaseTimeRef.current = mapRealTimeToBaseTimeline(
          1.8,
          visDur,
          nextCues,
          theme.scenes,
          theme.baseDuration
        );
        setSyncNotice(
          theme.defaultIncludeTitle
            ? 'Siap menerima rekaman VO dengan pembacaan judul di awal.'
            : 'Siap menerima rekaman VO (mode seamless loop tanpa pembacaan judul).'
        );
      }
    },
    [isExporting, voUrl, decodeBufferAndAnalyze]
  );

  const handleDeleteCustomTheme = useCallback(
    (themeId: string) => {
      if (isExporting) return;
      const next = customThemes.filter((t) => t.id !== themeId);
      writeCustomThemesStore(next);
      if (activeThemeId === themeId) {
        handleSelectTheme(next[0] ?? STORY_THEMES[0]);
      }
    },
    [isExporting, customThemes, activeThemeId, handleSelectTheme]
  );

  const activePhotoOverrides = useMemo(
    () => photoOverridesByTheme[activeTheme.id] ?? {},
    [photoOverridesByTheme, activeTheme.id]
  );

  const activeVideoOverrides = useMemo(
    () => videoOverridesByTheme[activeTheme.id] ?? {},
    [videoOverridesByTheme, activeTheme.id]
  );

  useEffect(() => {
    videoOverridesRef.current = videoOverridesByTheme;
  }, [videoOverridesByTheme]);

  useEffect(() => {
    coldOpenRef.current = coldOpenByTheme;
  }, [coldOpenByTheme]);

  useEffect(() => {
    return () => {
      Object.values(videoOverridesRef.current).forEach((sceneMap) => {
        Object.values(sceneMap).forEach((item) => {
          if (item.url && item.url.startsWith('blob:')) {
            URL.revokeObjectURL(item.url);
          }
        });
      });
      Object.values(coldOpenRef.current).forEach((clip) => {
        if (clip.url && clip.url.startsWith('blob:')) {
          URL.revokeObjectURL(clip.url);
        }
      });
    };
  }, []);

  // Preload all scene photos & party/institution emblems to Data URLs when theme or overrides change
  useEffect(() => {
    const urls = [
      ...(activeTheme.customVisual?.scenes.map((s) => s.photoUrl) ?? []),
      ...(activeTheme.customVisual?.scenes.map((s) => s.secondaryPhotoUrl) ?? []),
      ...Object.values(activePhotoOverrides),
      ...ALL_EMBLEM_ASSET_URLS,
    ];
    if (urls.length > 0) {
      preloadStageImages(urls).catch(() => {});
    }
  }, [activeTheme, activePhotoOverrides]);

  const handleGenerateNewsEpisode = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = newsInput.trim();
      if (trimmed.length < 4 || isGeneratingEpisode || isExporting) return;
      setGenerateError(null);
      setIsGeneratingEpisode(true);
      try {
        const res = await fetch('/api/episodes/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic: trimmed,
            pillar: newsPillar,
            tone: newsTone,
          }),
        });
        const data = (await res.json()) as { episode?: StoryTheme; error?: string };
        if (!res.ok || !data.episode) {
          throw new Error(data.error || 'Gagal mengolah berita menjadi episode.');
        }
        const created = data.episode;
        const nextCustom = [created, ...customThemes].slice(0, MAX_CUSTOM_EPISODES);
        writeCustomThemesStore(nextCustom);
        setNewsInput('');
        await handleSelectTheme(created);
      } catch (err) {
        setGenerateError(
          err instanceof Error ? err.message : 'Terjadi kesalahan saat membuat episode.'
        );
      } finally {
        setIsGeneratingEpisode(false);
      }
    },
    [newsInput, newsPillar, newsTone, isGeneratingEpisode, isExporting, customThemes, handleSelectTheme]
  );

  const handleTriggerScenePhotoPick = useCallback((sceneIdx: number) => {
    pendingPhotoSceneIdxRef.current = sceneIdx;
    scenePhotoInputRef.current?.click();
  }, []);

  const handleScenePhotoSelected = useCallback(
    async (file: File) => {
      const targetIdx = pendingPhotoSceneIdxRef.current;
      try {
        const dataUrl = await fileToCompressedDataUrl(file, 1080, 0.86);
        setPhotoOverridesByTheme((prev) => ({
          ...prev,
          [activeTheme.id]: {
            ...(prev[activeTheme.id] ?? {}),
            [targetIdx]: dataUrl,
          },
        }));
      } catch {
        // Ignore invalid image files gracefully
      }
    },
    [activeTheme.id]
  );

  const handleClearScenePhotoOverride = useCallback(
    (sceneIdx: number) => {
      setPhotoOverridesByTheme((prev) => {
        const current = { ...(prev[activeTheme.id] ?? {}) };
        delete current[sceneIdx];
        return {
          ...prev,
          [activeTheme.id]: current,
        };
      });
    },
    [activeTheme.id]
  );

  const handleTriggerSceneVideoPick = useCallback((sceneIdx: number) => {
    pendingVideoSceneIdxRef.current = sceneIdx;
    sceneVideoInputRef.current?.click();
  }, []);

  const handleSceneVideoSelected = useCallback(
    (file: File) => {
      const targetIdx = pendingVideoSceneIdxRef.current;
      if (!file.type.startsWith('video/') && !/\.(mp4|webm|mov|m4v)$/i.test(file.name)) {
        setSyncNotice('Pilih file video MP4, WebM, atau MOV untuk klip babak.');
        return;
      }
      const nextUrl = URL.createObjectURL(file);
      setVideoOverridesByTheme((prev) => {
        const currentThemeMap = { ...(prev[activeTheme.id] ?? {}) };
        const existing = currentThemeMap[targetIdx];
        if (existing?.url && existing.url.startsWith('blob:')) {
          URL.revokeObjectURL(existing.url);
        }
        currentThemeMap[targetIdx] = { url: nextUrl, name: file.name };
        return {
          ...prev,
          [activeTheme.id]: currentThemeMap,
        };
      });
      const targetReal = cueStarts[targetIdx] ?? 0;
      setHasInteracted(true);
      setRealTime(targetReal);
      prevBaseTimeRef.current = activeTheme.scenes[targetIdx]?.start ?? 0;
      setSyncNotice(
        `Klip video terpasang di Babak 0${targetIdx}: ${file.name} (audio asli klip dibisukan otomatis).`
      );
    },
    [activeTheme.id, activeTheme.scenes, cueStarts]
  );

  const handleClearSceneVideoOverride = useCallback(
    (sceneIdx: number) => {
      setVideoOverridesByTheme((prev) => {
        const current = { ...(prev[activeTheme.id] ?? {}) };
        const existing = current[sceneIdx];
        if (existing?.url && existing.url.startsWith('blob:')) {
          URL.revokeObjectURL(existing.url);
        }
        delete current[sceneIdx];
        return {
          ...prev,
          [activeTheme.id]: current,
        };
      });
      setSyncNotice(`Klip video Babak 0${sceneIdx} dilepas, kembali ke visual bawaan.`);
    },
    [activeTheme.id]
  );

  const handleColdOpenSelected = useCallback(
    async (file: File) => {
      if (!file.type.startsWith('video/') && !/\.(mp4|webm|mov|m4v)$/i.test(file.name)) {
        setSyncNotice('Pilih file video MP4, WebM, atau MOV untuk video pembuka sebelum VO.');
        return;
      }
      const nextUrl = URL.createObjectURL(file);
      const prevClip = coldOpenRef.current[activeTheme.id];
      if (prevClip?.url && prevClip.url.startsWith('blob:')) {
        URL.revokeObjectURL(prevClip.url);
      }

      // Probe raw video duration using an offscreen video element
      const probedDuration = await new Promise<number>((resolve) => {
        const probe = document.createElement('video');
        probe.preload = 'metadata';
        const timer = window.setTimeout(() => resolve(5), 2500);
        probe.onloadedmetadata = () => {
          window.clearTimeout(timer);
          const d = Number.isFinite(probe.duration) && probe.duration > 0.3 ? probe.duration : 5;
          resolve(d);
        };
        probe.onerror = () => {
          window.clearTimeout(timer);
          resolve(5);
        };
        probe.src = nextUrl;
      });

      let arrBuf: ArrayBuffer | null = null;
      try {
        arrBuf = await file.arrayBuffer();
      } catch {
        arrBuf = null;
      }

      const defaultEnd = Number(Math.min(probedDuration, 6.0).toFixed(2));
      setColdOpenByTheme((prev) => ({
        ...prev,
        [activeTheme.id]: {
          url: nextUrl,
          name: file.name,
          rawDuration: Number(probedDuration.toFixed(2)),
          trimStart: 0,
          trimEnd: Math.max(0.5, defaultEnd),
          arrayBuffer: arrBuf,
        },
      }));
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      setIsPlaying(false);
      setHasInteracted(true);
      setRealTime(0);
      prevBaseTimeRef.current = includeTitleBumper
        ? 0
        : activeTheme.scenes[1]?.start ?? 0;
      setSyncNotice(
        `Video pembuka terpasang (${defaultEnd.toFixed(1)}s audio asli) sebelum VO dimulai.`
      );
    },
    [activeTheme.id, activeTheme.scenes, includeTitleBumper]
  );

  const handleClearColdOpen = useCallback(() => {
    setColdOpenByTheme((prev) => {
      const next = { ...prev };
      const existing = next[activeTheme.id];
      if (existing?.url && existing.url.startsWith('blob:')) {
        URL.revokeObjectURL(existing.url);
      }
      delete next[activeTheme.id];
      return next;
    });
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setRealTime(0);
    setSyncNotice('Video pembuka sebelum VO dilepas.');
  }, [activeTheme.id]);

  const handleUpdateColdOpenTrim = useCallback(
    (which: 'start' | 'end', value: number) => {
      setColdOpenByTheme((prev) => {
        const cur = prev[activeTheme.id];
        if (!cur) return prev;
        const minGap = 0.4;
        let trimStart = cur.trimStart;
        let trimEnd = cur.trimEnd;
        if (which === 'start') {
          trimStart = Number(Math.max(0, Math.min(cur.trimEnd - minGap, value)).toFixed(2));
        } else {
          trimEnd = Number(
            Math.min(cur.rawDuration, Math.max(cur.trimStart + minGap, value)).toFixed(2)
          );
        }
        return {
          ...prev,
          [activeTheme.id]: { ...cur, trimStart, trimEnd },
        };
      });
    },
    [activeTheme.id]
  );

  const handleExportCoverPng = useCallback(async () => {
    if (isExportingCover || isExporting) return;
    setIsExportingCover(true);
    try {
      const firstPhoto =
        activePhotoOverrides[1] ?? activeTheme.customVisual?.scenes[0]?.photoUrl;
      const firstSecondaryPhoto =
        activeTheme.customVisual?.scenes[0]?.secondaryPhotoUrl;
      await preloadStageImages([
        ...(firstPhoto ? [firstPhoto] : []),
        ...(firstSecondaryPhoto ? [firstSecondaryPhoto] : []),
        ...ALL_EMBLEM_ASSET_URLS,
      ]);
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });
      const svgEl = coverSvgRef.current;
      if (!svgEl) throw new Error('Kanvas cover 9:16 tidak ditemukan.');
      const blob = await renderSvgElementToPngBlob(svgEl, 1080, 1920);
      triggerBlobDownload(blob, `NewsAiStory_Cover_9x16_${activeTheme.id}.png`);
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : 'Gagal mengunduh Cover PNG 9:16.'
      );
    } finally {
      setIsExportingCover(false);
    }
  }, [isExportingCover, isExporting, activePhotoOverrides, activeTheme]);

  // Sync HTMLAudioElement playback rate
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed, voUrl]);

  // Revoke only dynamically created blob: URLs on change/unmount
  useEffect(() => {
    return () => {
      if (voUrl && voUrl.startsWith('blob:')) {
        URL.revokeObjectURL(voUrl);
      }
    };
  }, [voUrl]);

  // Master rAF clock (supports Pre-VO Cold Open segment [0..coldOpenDuration] + locked VO [coldOpenDuration..totalDuration])
  useEffect(() => {
    if (!isPlaying || isExporting) {
      lastFrameTsRef.current = null;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      return;
    }

    const tick = (now: number) => {
      if (lastFrameTsRef.current === null) {
        lastFrameTsRef.current = now;
      }
      const deltaSec = Math.min(0.1, (now - lastFrameTsRef.current) / 1000) * speed;
      lastFrameTsRef.current = now;

      const audioEl = audioRef.current;
      if (voUrl && audioEl && !audioEl.paused) {
        const audioT = audioEl.currentTime;
        const masterT = coldOpenDuration + audioT;
        setRealTime(masterT);
        const mapped = mapRealTimeToBaseTimeline(
          Math.max(0, Math.min(effectiveDuration, audioT + voOffset)),
          effectiveDuration,
          cueStarts,
          activeTheme.scenes,
          activeTheme.baseDuration
        );
        triggerSoundsInWindow(prevBaseTimeRef.current, mapped);
        prevBaseTimeRef.current = mapped;
      } else {
        setRealTime((prev) => {
          let next = prev + deltaSec;
          if (coldOpenDuration > 0 && prev < coldOpenDuration && next >= coldOpenDuration) {
            if (soundEnabled) soundEngine.play('riser_whoosh');
          }
          if (next >= totalDuration) {
            if (loopVideo && !isTapSyncing) {
              next = next - totalDuration;
              const startBase = includeTitleBumper
                ? 0
                : activeTheme.scenes[1]?.start ?? 0;
              prevBaseTimeRef.current = startBase;
              return next;
            }
            setIsPlaying(false);
            prevBaseTimeRef.current = activeTheme.baseDuration;
            return totalDuration;
          }

          if (next >= coldOpenDuration) {
            const storyPos = next - coldOpenDuration;
            if (voUrl && audioEl && audioEl.paused && storyPos < effectiveDuration - 0.05) {
              audioEl.currentTime = storyPos;
              audioEl.playbackRate = speed;
              audioEl.play().catch(() => {});
            }
            const mapped = mapRealTimeToBaseTimeline(
              Math.max(0, Math.min(effectiveDuration, storyPos + (voUrl ? voOffset : 0))),
              effectiveDuration,
              cueStarts,
              activeTheme.scenes,
              activeTheme.baseDuration
            );
            triggerSoundsInWindow(prevBaseTimeRef.current, mapped);
            prevBaseTimeRef.current = mapped;
          }
          return next;
        });
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [
    isPlaying,
    isExporting,
    isTapSyncing,
    speed,
    loopVideo,
    voUrl,
    voOffset,
    coldOpenDuration,
    effectiveDuration,
    totalDuration,
    soundEnabled,
    cueStarts,
    includeTitleBumper,
    activeTheme.scenes,
    activeTheme.baseDuration,
    triggerSoundsInWindow,
  ]);

  const handleTogglePlay = useCallback(() => {
    if (isExporting) return;
    soundEngine.unlock();
    const audioEl = audioRef.current;
    const startBase = includeTitleBumper ? 0 : activeTheme.scenes[1]?.start ?? 0;

    if (!hasInteracted || realTime >= totalDuration - 0.05) {
      setHasInteracted(true);
      setRealTime(0);
      prevBaseTimeRef.current = startBase - 0.01;
      if (voUrl && audioEl) {
        audioEl.currentTime = 0;
        audioEl.playbackRate = speed;
        if (coldOpenDuration <= 0.01) {
          audioEl.play().catch(() => {});
        } else {
          audioEl.pause();
        }
      }
      setIsPlaying(true);
      return;
    }

    setIsPlaying((prev) => {
      const next = !prev;
      if (voUrl && audioEl) {
        if (next) {
          if (realTime >= coldOpenDuration) {
            audioEl.currentTime = Math.max(0, realTime - coldOpenDuration);
            audioEl.playbackRate = speed;
            audioEl.play().catch(() => {});
          } else {
            audioEl.currentTime = 0;
            audioEl.pause();
          }
        } else {
          audioEl.pause();
        }
      }
      return next;
    });
  }, [
    isExporting,
    hasInteracted,
    realTime,
    coldOpenDuration,
    totalDuration,
    voUrl,
    speed,
    includeTitleBumper,
    activeTheme.scenes,
  ]);

  const handleRestart = useCallback(() => {
    if (isExporting) return;
    soundEngine.unlock();
    setHasInteracted(true);
    setRealTime(0);
    const startBase = includeTitleBumper ? 0 : activeTheme.scenes[1]?.start ?? 0;
    prevBaseTimeRef.current = startBase - 0.01;
    if (voUrl && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.playbackRate = speed;
      if (coldOpenDuration <= 0.01) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
    setIsPlaying(true);
  }, [isExporting, voUrl, speed, coldOpenDuration, includeTitleBumper, activeTheme.scenes]);

  const handleSeek = useCallback(
    (nextRealTime: number) => {
      if (isExporting) return;
      setHasInteracted(true);
      const clamped = Math.max(0, Math.min(totalDuration, nextRealTime));
      setRealTime(clamped);
      const storyPos = Math.max(0, Math.min(effectiveDuration, clamped - coldOpenDuration));
      const mapped = mapRealTimeToBaseTimeline(
        Math.max(0, Math.min(effectiveDuration, storyPos + (voUrl ? voOffset : 0))),
        effectiveDuration,
        cueStarts,
        activeTheme.scenes,
        activeTheme.baseDuration
      );
      prevBaseTimeRef.current = mapped;
      if (voUrl && audioRef.current) {
        if (clamped < coldOpenDuration) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        } else {
          audioRef.current.currentTime = storyPos;
          if (isPlaying && audioRef.current.paused) {
            audioRef.current.playbackRate = speed;
            audioRef.current.play().catch(() => {});
          }
        }
      }
    },
    [
      isExporting,
      totalDuration,
      effectiveDuration,
      coldOpenDuration,
      voUrl,
      voOffset,
      isPlaying,
      speed,
      cueStarts,
      activeTheme.scenes,
      activeTheme.baseDuration,
    ]
  );

  const handleSelectScene = useCallback(
    (sceneIndex: number) => {
      if (isExporting) return;
      soundEngine.unlock();
      setHasInteracted(true);
      const targetStoryReal = cueStarts[sceneIndex] ?? 0;
      setRealTime(coldOpenDuration + targetStoryReal);
      prevBaseTimeRef.current = activeTheme.scenes[sceneIndex].start;
      if (voUrl && audioRef.current) {
        audioRef.current.currentTime = targetStoryReal;
        audioRef.current.playbackRate = speed;
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(true);
    },
    [isExporting, cueStarts, coldOpenDuration, activeTheme.scenes, voUrl, speed]
  );

  const activeScriptBody = includeTitleBumper
    ? `${selectedTitle}\n\n${activeTheme.scriptWithTitle.split('\n\n').slice(1).join('\n\n')}`
    : activeTheme.scriptLoop;

  const voStyleKey = `${activeTheme.id}:${includeTitleBumper ? 'title' : 'loop'}`;
  const defaultVoStyle = useMemo(
    () => buildVoStylePrompt(activeTheme, includeTitleBumper),
    [activeTheme, includeTitleBumper]
  );
  const activeVoStyle = voStyleOverrides[voStyleKey] ?? defaultVoStyle;
  const hasVoStyleOverride = Object.prototype.hasOwnProperty.call(
    voStyleOverrides,
    voStyleKey
  );

  const handleCopyScript = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(activeScriptBody);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      setCopiedScript(false);
    }
  }, [activeScriptBody]);

  const handleCopyVoStyle = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(activeVoStyle);
      setCopiedVoStyle(true);
      setTimeout(() => setCopiedVoStyle(false), 2000);
    } catch {
      setCopiedVoStyle(false);
    }
  }, [activeVoStyle]);

  const handleRunDspAutoSync = useCallback(
    (analysisOverride?: AudioAnalysisResult | null, titleModeOverride?: boolean) => {
      const targetAnalysis = analysisOverride ?? audioAnalysis;
      const withTitle = titleModeOverride ?? includeTitleBumper;

      if (!targetAnalysis) {
        if (!voUrl) {
          setCueStarts(buildDefaultCuesForTheme(activeTheme, withTitle));
          setSyncNotice(
            withTitle
              ? 'Menampilkan alur dengan bumper judul (00–05).'
              : 'Menampilkan alur seamless loop langsung ke cerita (01–05).'
          );
          return;
        }
        const dur = effectiveDuration;
        if (!withTitle) {
          const storyStart = activeTheme.scenes[1]?.start ?? 0;
          const span = Math.max(1, activeTheme.baseDuration - storyStart);
          setCueStarts(
            activeTheme.scenes.map((s, idx) =>
              idx <= 1 ? 0 : Number((((s.start - storyStart) / span) * dur).toFixed(2))
            )
          );
          setSyncNotice('Babak 01–05 disesuaikan proporsional (tanpa bumper judul).');
        } else {
          const ratio = dur / activeTheme.baseDuration;
          setCueStarts(
            activeTheme.scenes.map((s) => Number((s.start * ratio).toFixed(2)))
          );
          setSyncNotice(`Titik babak disesuaikan proporsional ke ${dur.toFixed(2)} dtk.`);
        }
        return;
      }

      const { cueStarts: snapped, snappedCount } = autoAlignChaptersToAudio(
        targetAnalysis,
        withTitle,
        activeTheme.scenes,
        activeTheme.baseDuration
      );
      setCueStarts(snapped);
      setVoOffset(0);
      setSyncNotice(
        withTitle
          ? `DSP mengunci ${snappedCount} transisi babak ke jeda napas audio (${targetAnalysis.pauseValleys.length} jeda terdeteksi).`
          : `Mode seamless loop: Babak 01–05 dikunci ke ${snappedCount} jeda napas audio.`
      );
    },
    [audioAnalysis, includeTitleBumper, voUrl, effectiveDuration, activeTheme]
  );

  const handleToggleTitleMode = useCallback(
    (nextWithTitle: boolean) => {
      setIncludeTitleBumper(nextWithTitle);
      if (isThemeDefaultVo && nextWithTitle) {
        setCueStarts(activeTheme.scenes.map((s) => s.start));
        setVoOffset(0);
        setSyncNotice('VO demo bawaan dikunci presisi ke jeda & kata.');
      } else {
        handleRunDspAutoSync(audioAnalysis, nextWithTitle);
      }
      if (!voUrl) {
        setRealTime(nextWithTitle ? 1.4 : 1.8);
      }
    },
    [isThemeDefaultVo, activeTheme.scenes, audioAnalysis, handleRunDspAutoSync, voUrl]
  );

  const handleVoUpload = useCallback(
    async (file: File) => {
      setVoError(null);
      setLastExportResult(null);
      if (voUrl && voUrl.startsWith('blob:')) URL.revokeObjectURL(voUrl);

      const url = URL.createObjectURL(file);
      setVoUrl(url);
      setVoFileName(file.name);
      setVoOffset(0);
      setHasInteracted(true);
      setIsPlaying(false);
      setRealTime(0);
      prevBaseTimeRef.current = includeTitleBumper
        ? 0
        : activeTheme.scenes[1]?.start ?? 0;

      try {
        const arrayBuf = await file.arrayBuffer();
        const analysis = await decodeBufferAndAnalyze(arrayBuf);
        setAudioAnalysis(analysis);
        setVoDuration(analysis.duration);

        const { cueStarts: snapped, snappedCount } = autoAlignChaptersToAudio(
          analysis,
          includeTitleBumper,
          activeTheme.scenes,
          activeTheme.baseDuration
        );
        setCueStarts(snapped);
        setSyncNotice(
          `Otomatis menganalisis ${analysis.speechSegments.length} segmen suara & mengunci ${snappedCount} transisi babak ke jeda napas.`
        );
      } catch {
        setAudioAnalysis(null);
        voBufferRef.current = null;
        setSyncNotice('Audio dimuat. Gunakan Tap Sync atau geser marker untuk penyelarasan.');
      }
    },
    [voUrl, decodeBufferAndAnalyze, includeTitleBumper, activeTheme.scenes, activeTheme.baseDuration]
  );

  const handleClearVo = useCallback(() => {
    if (audioRef.current) audioRef.current.pause();
    if (voUrl && voUrl.startsWith('blob:')) URL.revokeObjectURL(voUrl);
    setVoUrl(null);
    setVoFileName('');
    setVoDuration(getThemeVisualDuration(activeTheme, includeTitleBumper));
    setVoOffset(0);
    setAudioAnalysis(null);
    voBufferRef.current = null;
    setCueStarts(buildDefaultCuesForTheme(activeTheme, includeTitleBumper));
    setRealTime(0);
    prevBaseTimeRef.current = includeTitleBumper
      ? 0
      : activeTheme.scenes[1]?.start ?? 0;
    setIsPlaying(false);
    setSyncNotice('Mode pratinjau visual tanpa audio VO.');
  }, [voUrl, activeTheme, includeTitleBumper]);

  const handleCueChange = useCallback(
    (idx: number, val: number) => {
      setCueStarts((prev) => {
        const next = [...prev];
        const firstEditable = includeTitleBumper ? 1 : 2;
        if (idx < firstEditable) {
          next[idx] = 0;
          return next;
        }
        const prevFloor = idx === 1 ? 0.4 : (next[idx - 1] ?? 0) + 0.4;
        const maxVal =
          idx === next.length - 1 ? effectiveDuration - 0.5 : (next[idx + 1] ?? effectiveDuration) - 0.4;
        const safeMax = Math.max(prevFloor, maxVal);
        next[idx] = Number(Math.max(prevFloor, Math.min(safeMax, val)).toFixed(2));
        return next;
      });
    },
    [effectiveDuration, includeTitleBumper]
  );

  const handleResetCues = useCallback(() => {
    setCueStarts(buildDefaultCuesForTheme(activeTheme, includeTitleBumper));
    setVoOffset(0);
    setSyncNotice('Titik pindah babak dikembalikan ke waktu bawaan.');
  }, [activeTheme, includeTitleBumper]);

  // Live Tap-to-Sync Engine
  const handleStartTapSync = useCallback(() => {
    soundEngine.unlock();
    setHasInteracted(true);
    setIsTapSyncing(true);
    setTapTargetIdx(includeTitleBumper ? 1 : 2);
    setRealTime(0);
    prevBaseTimeRef.current = includeTitleBumper
      ? 0
      : activeTheme.scenes[1]?.start ?? 0;
    if (voUrl && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.playbackRate = 1;
      audioRef.current.play().catch(() => {});
    }
    setSpeed(1);
    setIsPlaying(true);
  }, [includeTitleBumper, voUrl, activeTheme.scenes]);

  const handleTapCueMark = useCallback(() => {
    if (!isTapSyncing) return;
    const currentAudioT =
      voUrl && audioRef.current && !audioRef.current.paused
        ? audioRef.current.currentTime
        : storyRealTime;
    const idx = tapTargetIdx;
    if (idx < activeTheme.scenes.length) {
      handleCueChange(idx, currentAudioT);
      if (idx + 1 >= activeTheme.scenes.length) {
        setIsTapSyncing(false);
        setSyncNotice('Semua ketukan babak berhasil dikunci langsung sesuai rekaman Anda!');
      } else {
        setTapTargetIdx(idx + 1);
      }
    }
  }, [isTapSyncing, voUrl, storyRealTime, tapTargetIdx, activeTheme.scenes.length, handleCueChange]);

  // Direct drag helper for timeline / waveform cue pins (uses element pointer capture)
  const updateCueFromPointerX = useCallback(
    (idx: number, clientX: number, syncAudioEl: boolean) => {
      const box = waveformRef.current?.getBoundingClientRect();
      if (!box || box.width <= 0) return;
      const pct = Math.max(0, Math.min(1, (clientX - box.left) / box.width));
      const newSec = pct * effectiveDuration;
      handleCueChange(idx, newSec);

      const clamped = Math.max(0, Math.min(effectiveDuration, newSec));
      setHasInteracted(true);
      setRealTime(coldOpenDuration + clamped);
      prevBaseTimeRef.current = mapRealTimeToBaseTimeline(
        Math.max(0, Math.min(effectiveDuration, clamped + (voUrl ? voOffset : 0))),
        effectiveDuration,
        cueStarts,
        activeTheme.scenes,
        activeTheme.baseDuration
      );
      if (syncAudioEl && voUrl && audioRef.current) {
        audioRef.current.currentTime = clamped;
      }
    },
    [
      effectiveDuration,
      coldOpenDuration,
      handleCueChange,
      voUrl,
      voOffset,
      cueStarts,
      activeTheme.scenes,
      activeTheme.baseDuration,
    ]
  );

  // Direct 9:16 MP4/WebM Export Handler
  const handleExportVideo = useCallback(async () => {
    if (isExporting) return;
    setExportError(null);
    setLastExportResult(null);

    if (audioRef.current) audioRef.current.pause();
    setIsPlaying(false);
    setIsTapSyncing(false);
    setHasInteracted(true);
    setIsExporting(true);
    setExportProgress({
      phase: 'audio',
      progress: 0,
      currentFrame: 0,
      totalFrames: Math.max(1, Math.round(totalDuration * 30)),
      codecLabel: 'Menyiapkan aset & audio...',
    });

    const controller = new AbortController();
    exportAbortRef.current = controller;

    let audioBuf = voBufferRef.current;
    if (voUrl && !audioBuf) {
      try {
        const res = await fetch(voUrl);
        if (res.ok) {
          audioBuf = await res.arrayBuffer();
          voBufferRef.current = audioBuf.slice(0);
        }
      } catch {
        audioBuf = null;
      }
    }

    try {
      if (controller.signal.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }

      // Ensure all stage photos & party/institution emblems are pre-encoded before SVG rasterization
      await preloadStageImages([
        ...(activeTheme.customVisual?.scenes.map((s) => s.photoUrl) ?? []),
        ...(activeTheme.customVisual?.scenes.map((s) => s.secondaryPhotoUrl) ?? []),
        ...Object.values(activePhotoOverrides),
        ...ALL_EMBLEM_ASSET_URLS,
      ]);

      if (controller.signal.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }

      const waitVideoSeek = async (
        video: HTMLVideoElement | null | undefined,
        targetSec: number
      ): Promise<HTMLVideoElement | null> => {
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
        const dur =
          Number.isFinite(video.duration) && video.duration > 0.05 ? video.duration : 0;
        const clamped = dur > 0 ? targetSec % dur : targetSec;
        if (!video.paused) video.pause();
        if (Math.abs(video.currentTime - clamped) <= 0.015 && video.readyState >= 2) {
          return video;
        }
        await new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, 400);
          const onSeeked = () => {
            clearTimeout(timer);
            resolve();
          };
          video.addEventListener('seeked', onSeeked, { once: true });
          video.currentTime = clamped;
        });
        return video;
      };

      const hasAnyVideo = Object.keys(activeVideoOverrides).length > 0;

      const result = await exportStageVideo({
        duration: effectiveDuration,
        cueStarts,
        voOffset: voUrl ? voOffset : 0,
        voArrayBuffer: voUrl ? audioBuf : null,
        soundEnabled,
        layers,
        scenes: activeTheme.scenes,
        subtitles: activeTheme.subtitles,
        soundCues: activeTheme.soundCues,
        baseDuration: activeTheme.baseDuration,
        filenamePrefix: `NewsAiStory_${activeTheme.id}`,
        coldOpen: activeColdOpen
          ? {
              arrayBuffer: activeColdOpen.arrayBuffer,
              trimStart: activeColdOpen.trimStart,
              trimEnd: activeColdOpen.trimEnd,
              videoElement: coldOpenVideoRef.current,
            }
          : null,
        suppressSubtitlesForBaseTime: (targetBase) => {
          const cv = activeTheme.customVisual;
          if (!cv) return false;
          const scIdx = activeTheme.scenes.findIndex(
            (s) => targetBase >= s.start && targetBase < s.end
          );
          const idx = scIdx === -1 ? activeTheme.scenes.length - 1 : scIdx;
          if (idx <= 0) return false;
          const sv = cv.scenes.find((item) => item.sceneIndex === idx);
          if (!sv) return false;
          if (sv.hideBottomSubtitle) return true;
          return activeKineticMode && Boolean(sv.kineticBeats && sv.kineticBeats.length > 0);
        },
        getSvgElement: () => svgRef.current,
        setFrameRealTime: (targetT) =>
          new Promise<void>((resolve) => {
            setRealTime(targetT);
            requestAnimationFrame(() => {
              requestAnimationFrame(() => resolve());
            });
          }),
        prepareVideoFrame: hasAnyVideo
          ? async (targetBaseTime: number) => {
              const titleEnd = activeTheme.scenes[1]?.start ?? 2.8;
              if (targetBaseTime < titleEnd) return null;
              let activeIdx = activeTheme.scenes.length - 1;
              for (let i = 1; i < activeTheme.scenes.length; i++) {
                if (
                  targetBaseTime >= activeTheme.scenes[i].start &&
                  targetBaseTime < activeTheme.scenes[i].end
                ) {
                  activeIdx = i;
                  break;
                }
              }
              const activeSc = activeTheme.scenes[activeIdx] ?? activeTheme.scenes[1];
              const lt = Math.max(0, targetBaseTime - activeSc.start);
              const span = Math.max(1, activeSc.end - activeSc.start);
              const lo =
                activeIdx === activeTheme.scenes.length - 1
                  ? easeInOutCubic(
                      progressIn(lt, Math.max(0.5, span - 1.35), Math.max(0.65, span - 0.1))
                    )
                  : 0;

              const primaryEl = activeVideoOverrides[activeIdx]
                ? await waitVideoSeek(stageVideoRefs.current[activeIdx], lt)
                : null;
              const loopEl =
                lo > 0.005 && activeVideoOverrides[1]
                  ? await waitVideoSeek(stageVideoRefs.current[1], 0)
                  : null;

              if (!primaryEl && !loopEl) return null;
              return {
                primary: primaryEl,
                loopVideo: loopEl,
                loopOpacity: lo,
              };
            }
          : undefined,
        onProgress: (p) => setExportProgress(p),
        abortSignal: controller.signal,
      });

      setLastExportResult(result);
      triggerBlobDownload(result.blob, result.filename);
    } catch (err) {
      if (!(err instanceof DOMException && err.name === 'AbortError')) {
        setExportError(
          err instanceof Error
            ? `Gagal merender video: ${err.message}`
            : 'Terjadi kendala saat merender video di browser.'
        );
      }
    } finally {
      setIsExporting(false);
      setExportProgress(null);
      exportAbortRef.current = null;
      setRealTime(coldOpenDuration > 0 ? 0.2 : 1.8);
    }
  }, [
    isExporting,
    voUrl,
    effectiveDuration,
    coldOpenDuration,
    totalDuration,
    activeColdOpen,
    activeKineticMode,
    cueStarts,
    voOffset,
    soundEnabled,
    layers,
    activeTheme,
    activePhotoOverrides,
    activeVideoOverrides,
  ]);

  const handleCancelExport = useCallback(() => {
    exportAbortRef.current?.abort();
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    const el = stageWrapRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.code === 'Space' &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement) &&
        !(e.target instanceof HTMLButtonElement)
      ) {
        e.preventDefault();
        if (isTapSyncing) {
          handleTapCueMark();
        } else {
          handleTogglePlay();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTapSyncing, handleTapCueMark, handleTogglePlay]);

  const toggleLayer = (key: keyof StageLayersConfig) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const progressPct = totalDuration > 0 ? Math.min(100, (realTime / totalDuration) * 100) : 0;
  const storyProgressPct =
    effectiveDuration > 0 ? Math.min(100, (storyRealTime / effectiveDuration) * 100) : 0;
  const waveformBars = audioAnalysis?.peaks ?? [];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3EE] text-[#1C1917]">
      {/* Offscreen 9:16 Cover Generator Stage for instant PNG export */}
      <div className="fixed -left-[9999px] top-0 w-[1080px] h-[1920px] pointer-events-none opacity-0 overflow-hidden">
        <CoverPosterStage
          svgRef={coverSvgRef}
          coverText={activeCoverText}
          subText={selectedTitle}
          photoUrl={
            activePhotoOverrides[1] ?? activeTheme.customVisual?.scenes[0]?.photoUrl
          }
          secondaryPhotoUrl={
            activeTheme.customVisual?.scenes[0]?.secondaryPhotoUrl
          }
          photoFit={activeTheme.customVisual?.scenes[0]?.photoFit ?? 'cover'}
          photoFocusX={activeTheme.customVisual?.scenes[0]?.photoFocusX}
          photoFocusY={activeTheme.customVisual?.scenes[0]?.photoFocusY}
          photoBoxW={activeTheme.customVisual?.scenes[0]?.photoBoxW}
          photoBoxH={activeTheme.customVisual?.scenes[0]?.photoBoxH}
          paletteId={activeTheme.customVisual?.palette ?? 'crimson-news'}
          newsMode={activeTheme.customVisual?.newsMode ?? true}
          designStyle={designStyle}
          sourceFooter={activeSourceFooter}
        />
      </div>

      {voUrl && (
        <audio
          ref={audioRef}
          src={voUrl}
          preload="auto"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 2 && !isThemeDefaultVo && !audioAnalysis) {
              setVoDuration(d);
              handleRunDspAutoSync(null, includeTitleBumper);
            }
          }}
          onEnded={() => {
            if (loopVideo && !isTapSyncing && audioRef.current) {
              if (coldOpenDuration > 0) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
              } else {
                audioRef.current.currentTime = 0;
                audioRef.current.play().catch(() => {});
              }
              setRealTime(0);
              prevBaseTimeRef.current = includeTitleBumper
                ? 0
                : activeTheme.scenes[1]?.start ?? 0;
            } else {
              setIsPlaying(false);
              setIsTapSyncing(false);
            }
          }}
          onError={() => setVoError('Format audio tidak dapat diputar oleh browser.')}
        />
      )}

      {/* Hidden Per-Scene Photo Picker */}
      <input
        ref={scenePhotoInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleScenePhotoSelected(f);
          e.target.value = '';
        }}
      />

      {/* Hidden Per-Scene Short Video Clip Picker */}
      <input
        ref={sceneVideoInputRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime,video/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleSceneVideoSelected(f);
          e.target.value = '';
        }}
      />

      {/* Hidden Pre-VO Cold Open Video Picker */}
      <input
        ref={coldOpenInputRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime,video/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleColdOpenSelected(f);
          e.target.value = '';
        }}
      />

      {/* 3-Zone Top Navigation Bar */}
      <header className="border-b border-[#E2DDD2] bg-[#FAF8F4]/90 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#tema"
            className="font-display text-lg font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            News AiStory
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]">
            {workspaceMode === 'video' ? (
              <>
                <a href="#tema" className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0">
                  Sumber &amp; Episode
                </a>
                <a href="#naskah-vo" className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0">
                  Naskah VO
                </a>
                <a href="#ekspor" className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0">
                  Ekspor MP4
                </a>
                <a href="#publish-kit" className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0">
                  Publikasi
                </a>
              </>
            ) : (
              <span className="text-[#57534E] whitespace-nowrap shrink-0">
                Studio Post Gambar &amp; Narasi Facebook
              </span>
            )}
          </nav>

          <div className="flex items-center shrink-0">
            {workspaceMode === 'video' ? (
              <button
                type="button"
                disabled={isExporting}
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C2410C] text-white text-xs sm:text-sm font-semibold hover:bg-[#9A3412] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Jeda' : 'Putar Short'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setWorkspaceMode('video')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1C1917] text-[#FAF8F4] text-xs sm:text-sm font-semibold hover:bg-[#332E2A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Clapperboard className="w-4 h-4" />
                <span>Ke Studio Video</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Clean Studio Header + Mode Switcher */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917] text-balance">
              {activeTheme.name}
            </h1>
            <div className="text-xs font-mono tabular-nums text-[#57534E] flex items-center gap-2">
              <span>{activeTheme.category}</span>
              <span aria-hidden="true">·</span>
              <span>
                {workspaceMode === 'video'
                  ? `Babak ${activeScene.index} / 05`
                  : 'Facebook Feed (4:5 & 1:1)'}
              </span>
            </div>
          </div>

          {/* 2-Format Output Switcher */}
          <div className="inline-flex rounded-xl border border-[#DFDAD0] bg-[#EFECE5] p-1 text-xs">
            <button
              type="button"
              onClick={() => setWorkspaceMode('video')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                workspaceMode === 'video'
                  ? 'bg-white text-[#C2410C] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Clapperboard className="w-3.5 h-3.5" />
              <span>Video 9:16 (Reels / Shorts)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (isPlaying) {
                  setIsPlaying(false);
                  if (audioRef.current) audioRef.current.pause();
                }
                setWorkspaceMode('fb-post');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                workspaceMode === 'fb-post'
                  ? 'bg-white text-[#C2410C] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Images className="w-3.5 h-3.5" />
              <span>FB Post (Gambar &amp; Narasi)</span>
            </button>
          </div>
        </section>

        {workspaceMode === 'fb-post' ? (
          <div className="space-y-5">
            {/* Compact Episode Switcher in FB Post Mode */}
            <div className="flex flex-wrap items-center gap-2">
              {allThemes.map((theme) => {
                const active = theme.id === activeTheme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => handleSelectTheme(theme)}
                    className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[#C2410C] bg-[#FFF7ED] text-[#9A3412]'
                        : 'border-[#DFDAD0] bg-[#FAF8F4] text-[#44403C] hover:border-[#C7BFB0]'
                    }`}
                  >
                    {theme.name}
                  </button>
                );
              })}
            </div>

            <FbPostStudio
              key={activeTheme.id}
              theme={activeTheme}
              selectedTitle={selectedTitle}
              designStyle={designStyle}
              photoOverrides={activePhotoOverrides}
              sourceFooter={activeSourceFooter}
              onChangeSourceFooter={(val) =>
                setSourceFooterByTheme((prev) => ({ ...prev, [activeTheme.id]: val }))
              }
              kineticMode={activeKineticMode}
              onPickScenePhoto={handleTriggerScenePhotoPick}
              onClearScenePhoto={handleClearScenePhotoOverride}
            />
          </div>
        ) : (
          /* Main 2-Zone Vertical Video Studio Split */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Zone: 9:16 Vertical Phone Stage + Transport Controls */}
          <section
            aria-label="Panggung Vertikal 9:16"
            className="lg:col-span-5 lg:sticky lg:top-20 space-y-3"
          >
            <div
              ref={stageWrapRef}
              className="mx-auto w-full max-w-[360px] sm:max-w-[385px] rounded-2xl overflow-hidden border border-[#DED8CC] bg-[#1C1611] shadow-md relative"
            >
              <MotionStage
                baseTime={baseTime}
                layers={layers}
                themeId={activeTheme.id}
                selectedTitle={selectedTitle}
                category={activeTheme.category}
                scenes={activeTheme.scenes}
                subtitles={activeTheme.subtitles}
                customVisual={activeTheme.customVisual}
                scenePhotoOverrides={activePhotoOverrides}
                sceneVideoOverrides={activeVideoOverrides}
                sourceFooter={activeSourceFooter}
                kineticModeOverride={activeKineticMode}
                coldOpenClip={
                  activeColdOpen
                    ? {
                        url: activeColdOpen.url,
                        name: activeColdOpen.name,
                        trimStart: activeColdOpen.trimStart,
                        trimEnd: activeColdOpen.trimEnd,
                      }
                    : null
                }
                coldOpenTime={coldOpenTime}
                coldOpenHookHeadline={activeCoverText}
                coldOpenVideoRef={coldOpenVideoRef}
                isPlaying={isPlaying}
                playbackSpeed={speed}
                isExporting={isExporting}
                videoRefsMap={stageVideoRefs}
                designStyle={designStyle}
                svgRef={svgRef}
              />

              {!hasInteracted && !isPlaying && !isExporting && (
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label="Putar Short 9:16 dari awal"
                  className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer group"
                >
                  <span className="w-16 h-16 rounded-full bg-[#FAF8F4]/95 text-[#C2410C] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    <Play className="w-7 h-7 ml-0.5 fill-current" />
                  </span>
                </button>
              )}

              {isExporting && (
                <div className="absolute inset-0 z-30 bg-[#1C1611]/80 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center text-[#FAF8F4] gap-3">
                  <Film className="w-8 h-8 text-[#F59E2D] animate-pulse" />
                  <div className="space-y-1">
                    <div className="text-sm font-semibold">
                      {exportProgress?.codecLabel || 'Menyiapkan render...'}
                    </div>
                    <div className="text-xs font-mono tabular-nums text-[#D6CFC2]">
                      Frame {exportProgress?.currentFrame ?? 0} /{' '}
                      {exportProgress?.totalFrames ?? Math.max(1, Math.round(totalDuration * 30))} ·{' '}
                      {Math.round((exportProgress?.progress ?? 0) * 100)}%
                    </div>
                  </div>
                  <div className="w-full max-w-[240px] h-2 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full bg-[#EAB338] transition-all duration-150"
                      style={{ width: `${Math.round((exportProgress?.progress ?? 0) * 100)}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleCancelExport}
                    className="mt-1 px-3.5 py-1.5 rounded-lg bg-[#DC2626]/90 border border-white/25 text-xs font-semibold text-white hover:bg-[#B91C1C] cursor-pointer"
                  >
                    Batalkan Render
                  </button>
                </div>
              )}
            </div>

            {/* Compact Transport Bar beneath 9:16 Stage */}
            <div className="mx-auto w-full max-w-[385px] rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3.5 py-3 space-y-2.5">
              <div className="relative w-full h-5 flex items-center">
                <div className="absolute inset-x-0 h-1.5 rounded-full bg-[#E5E0D5] overflow-hidden pointer-events-none">
                  {coldOpenDuration > 0 && (
                    <div
                      className="absolute inset-y-0 left-0 bg-[#F59E2D]/40"
                      style={{ width: `${Math.min(100, (coldOpenDuration / totalDuration) * 100)}%` }}
                    />
                  )}
                  <div className="relative h-full bg-[#C2410C]" style={{ width: `${progressPct}%` }} />
                </div>
                {coldOpenDuration > 0 && (
                  <div
                    className="absolute top-0.5 w-1 h-4 rounded-full bg-[#F59E2D] pointer-events-none"
                    style={{ left: `${Math.min(99, (coldOpenDuration / totalDuration) * 100)}%` }}
                    title="Titik mulai VO setelah cuplikan pembuka"
                  />
                )}
                {cueStarts.slice(1).map((cue, idx) => (
                  <div
                    key={idx}
                    className="absolute top-1 w-0.5 h-3 bg-[#A8A095]/80 pointer-events-none"
                    style={{
                      left: `${Math.min(99, ((coldOpenDuration + cue) / totalDuration) * 100)}%`,
                    }}
                  />
                ))}
                <input
                  type="range"
                  min={0}
                  max={totalDuration}
                  step={0.05}
                  value={realTime}
                  disabled={isExporting}
                  onChange={(e) => handleSeek(parseFloat(e.target.value))}
                  aria-label="Penggeser waktu video pendek"
                  className="timeline-scrubber relative z-10 w-full h-5"
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Jeda' : 'Putar'}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1C1917] text-[#FAF8F4] hover:bg-[#332E2A] disabled:opacity-50 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={handleRestart}
                    aria-label="Putar ulang"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFDAD0] bg-white text-[#44403C] hover:bg-[#F0ECE3] disabled:opacity-50 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <span className="pl-1 font-mono text-xs tabular-nums text-[#1C1917]">
                    {formatTimecode(realTime)}{' '}
                    <span className="text-[#78716C]">/ {formatTimecode(totalDuration)}</span>
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setLoopVideo((v) => !v)}
                    aria-pressed={loopVideo}
                    title="Putar berulang otomatis (Seamless Loop)"
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border cursor-pointer ${
                      loopVideo
                        ? 'border-[#C2410C] bg-[#C2410C]/10 text-[#9A3412]'
                        : 'border-[#DFDAD0] bg-white text-[#57534E]'
                    }`}
                  >
                    <Repeat className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.unlock();
                      setSoundEnabled((v) => !v);
                    }}
                    aria-pressed={soundEnabled}
                    title="Efek suara sintesis"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFDAD0] bg-white text-[#44403C] cursor-pointer"
                  >
                    {soundEnabled ? (
                      <Volume2 className="w-3.5 h-3.5" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleLayer('subtitles')}
                    aria-pressed={layers.subtitles}
                    title="Tampilkan subtitle"
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border cursor-pointer ${
                      layers.subtitles
                        ? 'border-[#C2410C] bg-[#C2410C]/10 text-[#9A3412]'
                        : 'border-[#DFDAD0] bg-white text-[#57534E]'
                    }`}
                  >
                    <Captions className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleFullscreen}
                    aria-label="Layar penuh"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFDAD0] bg-white text-[#57534E] cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-3.5 h-3.5" />
                    ) : (
                      <Maximize2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-[#E6E1D6]">
                <span className="text-[11px] font-medium text-[#57534E] truncate">
                  {activeScene.index}. {activeScene.title}
                </span>
                <div className="inline-flex items-center rounded-md border border-[#DFDAD0] bg-[#EFECE5] p-0.5">
                  {[0.75, 1, 1.25].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSpeed(s)}
                      className={`px-2 py-0.5 text-[11px] font-mono tabular-nums rounded cursor-pointer ${
                        speed === s
                          ? 'bg-white text-[#1C1917] font-semibold'
                          : 'text-[#57534E]'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Right Zone: Full In-App Workflow (Theme -> Title -> Script -> VO Sync -> MP4) */}
          <div className="lg:col-span-7 space-y-5">
            {/* Step 1: News Link Generator + Theme Selector + Title Options */}
            <section
              id="tema"
              className="rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#1C1917]">
                  Sumber Berita &amp; Episode
                </h2>
                <span className="text-[11px] font-mono tabular-nums text-[#78716C]">
                  {allThemes.length} Episode
                </span>
              </div>

              {/* News Link / Topic Quick Generator */}
              <form
                onSubmit={handleGenerateNewsEpisode}
                className="rounded-lg border border-[#E5E0D5] bg-white p-3.5 space-y-3"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#1C1917]">
                  <Newspaper className="w-4 h-4 text-[#C2410C]" />
                  <span>Buat Episode dari Link Berita / YouTube</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Link2 className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={newsInput}
                      onChange={(e) => setNewsInput(e.target.value)}
                      disabled={isGeneratingEpisode || isExporting}
                      placeholder="Tempel link berita, YouTube, atau topik..."
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#DFDAD0] bg-[#FAF8F4] text-xs sm:text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#C2410C]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={newsInput.trim().length < 4 || isGeneratingEpisode || isExporting}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#1C1917] text-[#FAF8F4] text-xs font-semibold hover:bg-[#332E2A] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isGeneratingEpisode ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Mengolah Sumber...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-[#F59E2D]" />
                        <span>Buat Motion Berita</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <label className="text-[11px] text-[#57534E] flex items-center gap-2">
                    <span className="shrink-0 font-medium">Rubrik:</span>
                    <select
                      value={newsPillar}
                      onChange={(e) => setNewsPillar(e.target.value)}
                      disabled={isGeneratingEpisode}
                      className="flex-1 px-2.5 py-1.5 rounded-md border border-[#DFDAD0] bg-[#FAF8F4] text-xs text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
                    >
                      <option value="Berita Terkini · Otomatis">Berita Terkini (Otomatis)</option>
                      <option value="Politik & Pemerintah">Politik &amp; Pemerintah</option>
                      <option value="Kriminal & Hukum">Kriminal &amp; Hukum</option>
                      <option value="Figur Publik & Viral">Figur Publik &amp; Viral</option>
                      <option value="Ekonomi & Kebijakan Publik">Ekonomi &amp; Kebijakan Publik</option>
                    </select>
                  </label>
                  <label className="text-[11px] text-[#57534E] flex items-center gap-2">
                    <span className="shrink-0 font-medium">Gaya Narasi:</span>
                    <select
                      value={newsTone}
                      onChange={(e) => setNewsTone(e.target.value)}
                      disabled={isGeneratingEpisode}
                      className="flex-1 px-2.5 py-1.5 rounded-md border border-[#DFDAD0] bg-[#FAF8F4] text-xs text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
                    >
                      <option value="Dramatik & Investigatif">Dramatik &amp; Investigatif</option>
                      <option value="Breaking News Tegas">Breaking News Tegas</option>
                      <option value="Analitis & Tajam">Analitis &amp; Tajam</option>
                    </select>
                  </label>
                </div>

                {generateError && (
                  <p className="text-xs text-[#DC2626] font-medium">{generateError}</p>
                )}
              </form>

              {/* 3 Curated Design Styles Selector */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[#57534E]">
                  Gaya Visual
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {DESIGN_STYLES.map((st) => {
                    const active = designStyle === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        disabled={isExporting}
                        onClick={() => setDesignStyle(st.id)}
                        className={`text-left rounded-lg border p-2.5 transition-colors cursor-pointer ${
                          active
                            ? 'border-[#C2410C] bg-[#FFF7ED] ring-1 ring-[#C2410C]/30'
                            : 'border-[#E5E0D5] bg-white hover:border-[#C7BFB0]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-4 h-4 rounded-full border border-black/15 shrink-0 inline-flex items-center justify-center"
                            style={{ backgroundColor: st.swatchBg }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: st.swatchAccent }}
                            />
                          </span>
                          <span className="text-xs font-bold text-[#1C1917] leading-tight">
                            {st.name}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#57534E] leading-snug mt-1">
                          {st.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Theme Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {allThemes.map((theme) => {
                  const selected = theme.id === activeTheme.id;
                  return (
                    <div
                      key={theme.id}
                      className={`relative rounded-lg border transition-colors ${
                        selected
                          ? 'border-[#C2410C] bg-[#FFF7ED]'
                          : 'border-[#E5E0D5] bg-white hover:border-[#C7BFB0]'
                      }`}
                    >
                      <button
                        type="button"
                        disabled={isExporting}
                        onClick={() => handleSelectTheme(theme)}
                        className="w-full text-left p-3 cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono text-[#9A3412] font-semibold">
                            {theme.isCustom ? `Baru · ${theme.category}` : theme.category}
                          </span>
                          <span
                            className={`text-[11px] font-mono tabular-nums text-[#78716C] ${
                              theme.isCustom ? 'pr-6' : ''
                            }`}
                          >
                            {Math.round(theme.baseDuration)}d
                          </span>
                        </div>
                        <div className="text-sm font-bold text-[#1C1917] mt-0.5">
                          {theme.name}
                        </div>
                        <p className="text-xs text-[#57534E] line-clamp-2 mt-0.5">
                          {theme.summary}
                        </p>
                      </button>

                      {theme.isCustom && (
                        <button
                          type="button"
                          disabled={isExporting}
                          onClick={() => handleDeleteCustomTheme(theme.id)}
                          aria-label={`Hapus episode ${theme.name}`}
                          title="Hapus episode buatan ini"
                          className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-6 h-6 rounded-md text-[#78716C] hover:text-[#DC2626] hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Selectable & Editable Title Options */}
              <div className="space-y-2 pt-2 border-t border-[#E5E0D5]">
                <div className="text-xs font-semibold text-[#1C1917]">
                  Judul Pilihan
                </div>
                <div className="space-y-1.5">
                  {activeTheme.titleOptions.map((opt, idx) => {
                    const isPicked = selectedTitle === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedTitle(opt)}
                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          isPicked
                            ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F4] font-semibold'
                            : 'border-[#E5E0D5] bg-white text-[#292524] hover:bg-[#F5F1E8]'
                        }`}
                      >
                        <span>
                          {idx + 1}. {opt}
                        </span>
                        {isPicked && <Check className="w-3.5 h-3.5 shrink-0 text-[#F59E2D]" />}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  aria-label="Ubah judul secara manual"
                  value={selectedTitle}
                  onChange={(e) => setSelectedTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#DFDAD0] bg-white text-sm font-medium text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
                />
              </div>

              {/* Editorial Controls: Mode Visual (Kinetic Photo vs Klasik) & Editable Footer Sumber Berita */}
              <div className="pt-2 border-t border-[#E5E0D5] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-[#1C1917]">
                    Mode Tampilan Babak
                  </div>
                  <div className="inline-flex rounded-lg border border-[#DFDAD0] bg-[#EFECE5] p-0.5 text-xs">
                    <button
                      type="button"
                      disabled={!hasKineticBeats || isExporting}
                      onClick={() =>
                        setKineticModeByTheme((prev) => ({ ...prev, [activeTheme.id]: true }))
                      }
                      title={
                        hasKineticBeats
                          ? 'Foto gelap + teks besar bertahap mengikuti ketukan VO tanpa subtitle bawah'
                          : 'Tersedia pada episode dengan beat kinetik'
                      }
                      className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                        activeKineticMode && hasKineticBeats
                          ? 'bg-white text-[#C2410C] shadow-xs'
                          : 'text-[#57534E]'
                      }`}
                    >
                      Kinetic Photo
                    </button>
                    <button
                      type="button"
                      disabled={isExporting}
                      onClick={() =>
                        setKineticModeByTheme((prev) => ({ ...prev, [activeTheme.id]: false }))
                      }
                      className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                        !activeKineticMode || !hasKineticBeats
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E]'
                      }`}
                    >
                      Klasik + Subtitle
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="video-source-footer" className="font-semibold text-[#1C1917]">
                      Footer Sumber Berita
                    </label>
                    {activeSourceFooter && (
                      <button
                        type="button"
                        onClick={() =>
                          setSourceFooterByTheme((prev) => ({ ...prev, [activeTheme.id]: '' }))
                        }
                        className="text-[11px] font-medium text-[#78716C] hover:text-[#DC2626] cursor-pointer"
                      >
                        Kosongkan
                      </button>
                    )}
                  </div>
                  <input
                    id="video-source-footer"
                    type="text"
                    value={activeSourceFooter}
                    onChange={(e) =>
                      setSourceFooterByTheme((prev) => ({
                        ...prev,
                        [activeTheme.id]: e.target.value,
                      }))
                    }
                    placeholder="Contoh: Sumber: CNN Indonesia (1 Des 2026)"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#DFDAD0] bg-white text-xs text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#C2410C]"
                  />
                </div>
              </div>
            </section>

            {/* Step 2: Google AI Studio TTS Style + Copy-Ready Script + Seamless Loop Mode */}
            <section
              id="naskah-vo"
              className="rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-[#1C1917]">
                  Naskah VO
                </h2>
                <div className="inline-flex rounded-lg border border-[#DFDAD0] bg-[#EFECE5] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => handleToggleTitleMode(false)}
                    className={`px-3 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                      !includeTitleBumper
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E]'
                    }`}
                  >
                    Seamless Loop
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleTitleMode(true)}
                    className={`px-3 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                      includeTitleBumper
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E]'
                    }`}
                  >
                    Dengan Intro Judul
                  </button>
                </div>
              </div>

              {/* Google AI Studio TTS Style Instructions */}
              <div className="rounded-lg border border-[#E5E0D5] bg-[#F4F0E8] p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
                    <Wand2 className="w-3.5 h-3.5 text-[#C2410C]" />
                    <span>Style TTS (Google AI Studio)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {hasVoStyleOverride && (
                      <button
                        type="button"
                        onClick={() =>
                          setVoStyleOverrides((prev) => {
                            const next = { ...prev };
                            delete next[voStyleKey];
                            return next;
                          })
                        }
                        className="text-[11px] font-medium text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyVoStyle}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C2410C] text-white text-xs font-semibold hover:bg-[#9A3412] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedVoStyle ? (
                        <Check className="w-3.5 h-3.5 text-emerald-200" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedVoStyle ? 'Tersalin' : 'Salin Style TTS'}</span>
                    </button>
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={activeVoStyle}
                  onChange={(e) =>
                    setVoStyleOverrides((prev) => ({
                      ...prev,
                      [voStyleKey]: e.target.value,
                    }))
                  }
                  aria-label="Style TTS Google AI Studio"
                  className="w-full rounded-lg border border-[#E5E0D5] bg-white px-3 py-2 text-xs text-[#292524] leading-relaxed focus:outline-none focus:border-[#C2410C] resize-y"
                />
                <p className="text-[11px] text-[#57534E]">
                  Tempel ke kolom <span className="font-semibold text-[#1C1917]">Style instructions</span> di TTS Google AI Studio agar intonasi narator pas dengan beritanya.
                </p>
              </div>

              {/* Copy-Ready VO Transcript */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#57534E]">
                    Teks Naskah VO
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyScript}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1C1917] text-[#FAF8F4] text-xs font-semibold hover:bg-[#332E2A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedScript ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedScript ? 'Tersalin' : 'Salin Naskah VO'}</span>
                  </button>
                </div>
                <div className="rounded-lg border border-[#E5E0D5] bg-white p-4 text-sm text-[#292524] leading-relaxed whitespace-pre-line">
                  {activeScriptBody}
                </div>
              </div>
            </section>

            {/* Step 3: In-App DSP Audio-First Sync + Draggable Waveform + Tap Sync */}
            <section
              id="sinkronisasi"
              className="rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-[#1C1917]">
                  Audio VO &amp; Timeline
                </h2>

                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleVoUpload(f);
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C2410C] text-white text-xs font-semibold hover:bg-[#9A3412] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{voUrl ? 'Ganti Audio VO' : 'Unggah Audio VO'}</span>
                  </button>
                  {voUrl && (
                    <button
                      type="button"
                      onClick={handleClearVo}
                      aria-label="Hapus audio VO"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFDAD0] bg-white text-[#57534E] hover:text-[#DC2626] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {voError && <p className="text-xs text-[#DC2626] font-medium">{voError}</p>}

              <div className="space-y-3 rounded-lg border border-[#E5E0D5] bg-white p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#1C1917] truncate max-w-[260px]">
                    {voUrl ? voFileName : 'Timeline Visual (Pratinjau & Geser Marker Manual)'}
                  </span>
                  <span className="font-mono tabular-nums text-[#57534E]">
                    {effectiveDuration.toFixed(2)} dtk ·{' '}
                    {voUrl
                      ? audioAnalysis
                        ? `${audioAnalysis.speechSegments.length} segmen · ${audioAnalysis.pauseValleys.length} jeda`
                        : 'Menganalisis...'
                      : `Seret pin ${includeTitleBumper ? '01–05' : '02–05'} untuk geser batas`}
                  </span>
                </div>

                {/* Interactive Waveform / Chapter Timeline with Draggable Handles */}
                <div
                  ref={waveformRef}
                  className="relative h-24 rounded-md bg-[#F6F3EC] border border-[#E5E0D5] select-none cursor-pointer touch-none"
                  onClick={(e) => {
                    if (
                      draggingCueIdx !== null ||
                      performance.now() - lastDragEndRef.current < 220
                    ) {
                      return;
                    }
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    handleSeek(coldOpenDuration + pct * effectiveDuration);
                  }}
                >
                  <div className="absolute inset-0 rounded-md overflow-hidden pointer-events-none">
                    <svg
                      viewBox="0 0 960 96"
                      preserveAspectRatio="none"
                      className="w-full h-full block"
                    >
                      {voUrl &&
                        audioAnalysis?.speechSegments.map((seg, i) => {
                          const x = (seg.start / effectiveDuration) * 960;
                          const w = Math.max(2, ((seg.end - seg.start) / effectiveDuration) * 960);
                          return (
                            <rect
                              key={i}
                              x={x}
                              y={0}
                              width={w}
                              height={96}
                              fill="#EAB338"
                              fillOpacity={0.16}
                            />
                          );
                        })}

                      {!voUrl &&
                        activeTheme.scenes.map((sc, i) => {
                          if (!includeTitleBumper && i === 0) return null;
                          const startSec = cueStarts[i] ?? sc.start;
                          const endSec = cueStarts[i + 1] ?? effectiveDuration;
                          const x = (startSec / effectiveDuration) * 960;
                          const w = Math.max(4, ((endSec - startSec) / effectiveDuration) * 960);
                          const isCurrent = activeScene.id === sc.id;
                          return (
                            <g key={sc.id}>
                              <rect
                                x={x}
                                y={0}
                                width={w}
                                height={96}
                                fill={isCurrent ? '#C2410C' : i % 2 === 0 ? '#EAB338' : '#78716C'}
                                fillOpacity={isCurrent ? 0.14 : 0.08}
                              />
                              <rect
                                x={x}
                                y={78}
                                width={w}
                                height={18}
                                fill={isCurrent ? '#C2410C' : '#D6CFC2'}
                                fillOpacity={isCurrent ? 0.25 : 0.35}
                              />
                            </g>
                          );
                        })}

                      {voUrl &&
                        waveformBars.length > 0 &&
                        waveformBars.map((peak, idx) => {
                          const barCount = waveformBars.length;
                          const step = 960 / barCount;
                          const barW = Math.max(2, step * 0.68);
                          const barH = Math.max(3, peak * 82);
                          const x = idx * step + (step - barW) / 2;
                          const isPlayed = ((idx + 0.5) / barCount) * 100 <= storyProgressPct;
                          return (
                            <rect
                              key={idx}
                              x={x}
                              y={(96 - barH) / 2}
                              width={barW}
                              height={barH}
                              rx={1.2}
                              fill={isPlayed ? '#C2410C' : '#9C9488'}
                            />
                          );
                        })}

                      <line
                        x1={(storyRealTime / effectiveDuration) * 960}
                        y1={0}
                        x2={(storyRealTime / effectiveDuration) * 960}
                        y2={96}
                        stroke="#1C1917"
                        strokeWidth={2}
                      />
                    </svg>

                    {!voUrl && (
                      <div className="absolute inset-0 flex items-center pointer-events-none">
                        {activeTheme.scenes.map((sc, i) => {
                          if (!includeTitleBumper && i === 0) return null;
                          const startSec = cueStarts[i] ?? sc.start;
                          const endSec = cueStarts[i + 1] ?? effectiveDuration;
                          const leftPct = (startSec / effectiveDuration) * 100;
                          const widthPct = Math.max(
                            1,
                            ((endSec - startSec) / effectiveDuration) * 100
                          );
                          return (
                            <div
                              key={sc.id}
                              style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                              className="absolute inset-y-0 px-1.5 flex flex-col justify-center overflow-hidden"
                            >
                              <span className="font-mono text-[10px] font-bold text-[#9A3412] leading-none">
                                {sc.index}
                              </span>
                              <span className="text-[10px] font-medium text-[#57534E] truncate mt-0.5">
                                {sc.shortTitle}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {voUrl && waveformBars.length === 0 && (
                      <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-[#78716C]">
                        Membaca gelombang suara &amp; jeda napas...
                      </div>
                    )}
                  </div>

                  {cueStarts.map((cue, idx) => {
                    if (idx === 0) return null;
                    if (!includeTitleBumper && idx === 1) return null;
                    const leftPct = Math.max(1, Math.min(98, (cue / effectiveDuration) * 100));
                    const isDragging = draggingCueIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        draggable={false}
                        onPointerDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          e.currentTarget.setPointerCapture(e.pointerId);
                          setDraggingCueIdx(idx);
                          updateCueFromPointerX(idx, e.clientX, false);
                        }}
                        onPointerMove={(e) => {
                          if (
                            draggingCueIdx !== idx &&
                            !e.currentTarget.hasPointerCapture(e.pointerId)
                          ) {
                            return;
                          }
                          e.preventDefault();
                          e.stopPropagation();
                          updateCueFromPointerX(idx, e.clientX, false);
                        }}
                        onPointerUp={(e) => {
                          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                            e.currentTarget.releasePointerCapture(e.pointerId);
                          }
                          e.stopPropagation();
                          lastDragEndRef.current = performance.now();
                          updateCueFromPointerX(idx, e.clientX, true);
                          setDraggingCueIdx(null);
                        }}
                        onPointerCancel={(e) => {
                          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                            e.currentTarget.releasePointerCapture(e.pointerId);
                          }
                          lastDragEndRef.current = performance.now();
                          setDraggingCueIdx(null);
                        }}
                        onClick={(e) => e.stopPropagation()}
                        title={`Seret untuk menggeser batas Babak ${activeTheme.scenes[idx].index} (${cue.toFixed(2)}s)`}
                        style={{ left: `${leftPct}%` }}
                        className={`absolute inset-y-0 -translate-x-1/2 w-8 flex flex-col items-center cursor-ew-resize group touch-none select-none focus:outline-none ${
                          isDragging ? 'z-30' : 'z-20'
                        }`}
                      >
                        <span
                          className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold leading-none shadow-xs transition-transform ${
                            isDragging
                              ? 'bg-[#C2410C] text-white scale-110'
                              : 'bg-[#1C1917] group-hover:bg-[#C2410C] text-[#FAF8F4]'
                          }`}
                        >
                          {isDragging ? `${cue.toFixed(1)}s` : activeTheme.scenes[idx].index}
                        </span>
                        <span
                          className={`flex-1 w-[2.5px] ${
                            isDragging
                              ? 'bg-[#C2410C]'
                              : 'bg-[#1C1917]/75 group-hover:bg-[#C2410C]'
                          }`}
                        />
                        <span
                          className={`w-2.5 h-2.5 rounded-full border border-white shadow-xs mb-0.5 ${
                            isDragging
                              ? 'bg-[#C2410C] scale-110'
                              : 'bg-[#1C1917] group-hover:bg-[#C2410C]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Action Strip: DSP Auto-Snap + Tap-to-Sync + Reset + VO Offset */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {voUrl && (
                      <button
                        type="button"
                        onClick={() => handleRunDspAutoSync()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1917] text-[#FAF8F4] text-xs font-semibold hover:bg-[#332E2A] cursor-pointer"
                      >
                        <Wand2 className="w-3.5 h-3.5 text-[#F59E2D]" />
                        <span>Auto-Sinkron Jeda (DSP)</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={
                        isTapSyncing
                          ? () => setIsTapSyncing(false)
                          : handleStartTapSync
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                        isTapSyncing
                          ? 'border-[#C2410C] bg-[#C2410C]/10 text-[#9A3412]'
                          : 'border-[#DFDAD0] bg-[#FAF8F4] text-[#1C1917] hover:bg-[#EFECE5]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        {isTapSyncing ? 'Tutup Tap Sync' : 'Tandai Ketukan Live'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetCues}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#DFDAD0] bg-white text-[#57534E] hover:text-[#1C1917] hover:bg-[#F5F1E8] text-xs font-medium cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset Jeda</span>
                    </button>
                  </div>

                  {voUrl && (
                    <label className="flex items-center gap-2 text-xs text-[#44403C]">
                      <span>Geser VO:</span>
                      <input
                        type="range"
                        min={-2}
                        max={2}
                        step={0.05}
                        value={voOffset}
                        onChange={(e) => setVoOffset(parseFloat(e.target.value))}
                        className="w-24 accent-[#C2410C]"
                      />
                      <span className="font-mono tabular-nums w-11 text-right">
                        {voOffset >= 0 ? `+${voOffset.toFixed(2)}s` : `${voOffset.toFixed(2)}s`}
                      </span>
                    </label>
                  )}
                </div>

                {isTapSyncing && tapTargetIdx < activeTheme.scenes.length && (
                  <div className="rounded-lg border border-[#C2410C]/40 bg-[#FFF7ED] p-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-[#7C2D12]">
                      Putar dan ketuk tepat saat masuk ke{' '}
                      <strong>
                        Babak {activeTheme.scenes[tapTargetIdx].index}:{' '}
                        {activeTheme.scenes[tapTargetIdx].shortTitle}
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={handleTapCueMark}
                      className="px-4 py-2 rounded-lg bg-[#C2410C] text-white text-xs font-bold hover:bg-[#9A3412] cursor-pointer whitespace-nowrap"
                    >
                      Ketuk Babak {activeTheme.scenes[tapTargetIdx].index} [Spasi]
                    </button>
                  </div>
                )}

                {voUrl && (
                  <p className="text-[11px] text-[#57534E]">{syncNotice}</p>
                )}
              </div>

              {/* Pre-VO Cold Open Video Clip Slot + Trim Controls */}
              <div className="space-y-3 rounded-lg border border-[#E5E0D5] bg-white p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1C1917]">
                      <Scissors className="w-3.5 h-3.5 text-[#C2410C]" />
                      <span>Video Pembuka Sebelum VO (Pre-VO Cold Open)</span>
                    </div>
                    <p className="text-[11px] text-[#57534E]">
                      Opsional: sisipkan cuplikan ucapan asli tokoh di awal; audio VO &amp; babak bergeser otomatis.
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={isExporting}
                      onClick={() => coldOpenInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DFDAD0] bg-[#FAF8F4] hover:bg-[#EFECE5] text-xs font-semibold text-[#1C1917] cursor-pointer whitespace-nowrap"
                    >
                      <Video className="w-3.5 h-3.5 text-[#C2410C]" />
                      <span>{activeColdOpen ? 'Ganti Klip Pembuka' : 'Sisipkan Video Pembuka'}</span>
                    </button>
                    {activeColdOpen && (
                      <button
                        type="button"
                        disabled={isExporting}
                        onClick={handleClearColdOpen}
                        title="Hapus video pembuka"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFDAD0] bg-white text-[#57534E] hover:text-[#DC2626] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {activeColdOpen && (
                  <div className="rounded-lg border border-[#EFEAE0] bg-[#FAF8F4] p-3 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#1C1917] truncate max-w-[240px]">
                        {activeColdOpen.name}
                      </span>
                      <span className="font-mono tabular-nums text-[11px] text-[#9A3412] font-semibold">
                        Tayang {coldOpenDuration.toFixed(1)}d (Audio Asli 100%) · VO mulai +{coldOpenDuration.toFixed(1)}d
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <label className="space-y-1">
                        <div className="flex justify-between text-[11px] text-[#57534E]">
                          <span>Mulai Potongan (Trim Awal)</span>
                          <span className="font-mono tabular-nums text-[#1C1917]">
                            {activeColdOpen.trimStart.toFixed(1)}s
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={Math.max(0, activeColdOpen.trimEnd - 0.4)}
                          step={0.1}
                          value={activeColdOpen.trimStart}
                          onChange={(e) =>
                            handleUpdateColdOpenTrim('start', parseFloat(e.target.value))
                          }
                          className="w-full accent-[#C2410C]"
                        />
                      </label>

                      <label className="space-y-1">
                        <div className="flex justify-between text-[11px] text-[#57534E]">
                          <span>Akhir Potongan (Trim Akhir)</span>
                          <span className="font-mono tabular-nums text-[#1C1917]">
                            {activeColdOpen.trimEnd.toFixed(1)}s / {activeColdOpen.rawDuration.toFixed(1)}s
                          </span>
                        </div>
                        <input
                          type="range"
                          min={Math.min(activeColdOpen.rawDuration, activeColdOpen.trimStart + 0.4)}
                          max={activeColdOpen.rawDuration}
                          step={0.1}
                          value={activeColdOpen.trimEnd}
                          onChange={(e) =>
                            handleUpdateColdOpenTrim('end', parseFloat(e.target.value))
                          }
                          className="w-full accent-[#C2410C]"
                        />
                      </label>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Step 4: Render MP4 HD & Standalone 9:16 Cover PNG */}
            <section
              id="ekspor"
              className="rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] p-5 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1C1917]">
                    Ekspor Video MP4 &amp; Cover (9:16)
                  </h2>
                  <p className="text-xs font-mono text-[#78716C] mt-0.5">
                    1080×1920 · H.264 · {activeColdOpen ? 'Cold Open + ' : ''}VO + SFX ({totalDuration.toFixed(1)}d)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={isExporting || isExportingCover}
                    onClick={handleExportCoverPng}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#DFDAD0] bg-white text-[#1C1917] text-xs font-semibold hover:bg-[#EFECE5] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isExportingCover ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5 text-[#C2410C]" />
                    )}
                    <span>Unduh Cover PNG (9:16)</span>
                  </button>

                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={handleExportVideo}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#C2410C] text-white text-xs font-semibold hover:bg-[#9A3412] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isExporting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Film className="w-4 h-4" />
                    )}
                    <span>
                      {isExporting
                        ? `Merender ${Math.round((exportProgress?.progress ?? 0) * 100)}%...`
                        : 'Render & Unduh MP4 (9:16)'}
                    </span>
                  </button>
                </div>
              </div>

              {isExporting && (
                <div className="rounded-lg border border-[#C2410C]/35 bg-[#FFF7ED] p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold text-[#9A3412] flex items-center gap-1.5">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{exportProgress?.codecLabel || 'Menyiapkan render...'}</span>
                      </div>
                      <div className="text-[11px] font-mono tabular-nums text-[#78716C]">
                        Frame {exportProgress?.currentFrame ?? 0} /{' '}
                        {exportProgress?.totalFrames ?? Math.max(1, Math.round(totalDuration * 30))} ·{' '}
                        <strong className="text-[#1C1917]">
                          {Math.round((exportProgress?.progress ?? 0) * 100)}%
                        </strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCancelExport}
                      className="px-3.5 py-1.5 rounded-lg bg-[#DC2626] text-white text-xs font-semibold hover:bg-[#B91C1C] transition-colors cursor-pointer shrink-0"
                    >
                      Batalkan Render
                    </button>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#FED7AA] overflow-hidden">
                    <div
                      className="h-full bg-[#C2410C] transition-all duration-150"
                      style={{ width: `${Math.round((exportProgress?.progress ?? 0) * 100)}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="rounded-lg border border-[#E5E0D5] bg-white p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="cover-text-input" className="font-semibold text-[#1C1917]">
                    Teks Sampul Cover 9:16 (Untuk Unggahan Custom Cover Reels / Shorts)
                  </label>
                  <span className="text-[11px] font-mono text-[#78716C]">1080×1920 PNG</span>
                </div>
                <input
                  id="cover-text-input"
                  type="text"
                  value={activeCoverText}
                  onChange={(e) =>
                    setCoverTextByTheme((prev) => ({
                      ...prev,
                      [activeTheme.id]: e.target.value,
                    }))
                  }
                  placeholder="Contoh: 54 MILIAR CUMA PILIH WAPRES?!"
                  className="w-full px-3 py-1.5 rounded-md border border-[#DFDAD0] bg-[#FAF8F4] text-xs sm:text-sm font-bold text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
                />
              </div>

              {exportError && (
                <p className="text-xs text-[#DC2626] font-medium leading-relaxed">
                  {exportError}
                </p>
              )}

              {lastExportResult && (
                <div className="rounded-lg border border-emerald-600/30 bg-emerald-50 p-3 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-950">
                  <div>
                    <strong>File selesai:</strong> {lastExportResult.filename} (
                    {lastExportResult.resolution} ·{' '}
                    {(lastExportResult.blob.size / (1024 * 1024)).toFixed(2)} MB)
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      triggerBlobDownload(lastExportResult.blob, lastExportResult.filename)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-700 text-white font-semibold hover:bg-emerald-800 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh Lagi</span>
                  </button>
                </div>
              )}
            </section>

            {/* Step 5: Copy-Ready YT Shorts & FB Reels Publish Kit */}
            <PublishKitCard
              key={activeTheme.id}
              theme={activeTheme}
              selectedTitle={selectedTitle}
              onOpenFbPostMode={() => setWorkspaceMode('fb-post')}
            />

            {/* Scene Cues & Layer Controls */}
            <section className="rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] p-5 space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-lg font-bold text-[#1C1917]">
                  Babak &amp; Foto Adegan
                </h2>
              </div>

              <div className="divide-y divide-[#E5E0D5] rounded-lg border border-[#E5E0D5] bg-white overflow-hidden">
                {activeTheme.scenes.map((scene, idx) => {
                  const isActive = activeScene.id === scene.id;
                  const isSkipped = !includeTitleBumper && idx === 0;
                  const cueStart = cueStarts[idx] ?? scene.start;
                  return (
                    <div
                      key={scene.id}
                      className={`px-3.5 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 transition-colors ${
                        isSkipped
                          ? 'opacity-45 bg-[#FAF8F4]'
                          : isActive
                          ? 'bg-[#F5F1E8]'
                          : 'hover:bg-[#FAF8F4]'
                      }`}
                    >
                      <button
                        type="button"
                        disabled={isSkipped || isExporting}
                        onClick={() => handleSelectScene(idx)}
                        className="min-w-0 flex-1 text-left space-y-0.5 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-xs tabular-nums font-bold ${
                              isActive && !isSkipped ? 'text-[#C2410C]' : 'text-[#78716C]'
                            }`}
                          >
                            {scene.index}
                          </span>
                          <span className="text-sm font-semibold text-[#1C1917] truncate">
                            {scene.title}
                          </span>
                        </div>
                        <p className="text-xs text-[#57534E] line-clamp-1">
                          {isSkipped ? 'Dilewati (mode seamless loop tanpa pembacaan judul)' : scene.voLine}
                        </p>
                        {activeVideoOverrides[idx] && (
                          <p className="text-[11px] font-mono text-[#9A3412] truncate">
                            Klip video aktif (suara klip dibisukan): {activeVideoOverrides[idx].name}
                          </p>
                        )}
                      </button>

                      <div className="shrink-0 flex flex-wrap items-center gap-2">
                        {activeTheme.customVisual && idx > 0 && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={isExporting}
                              onClick={() => handleTriggerSceneVideoPick(idx)}
                              title={
                                activeVideoOverrides[idx]
                                  ? `Ganti klip video Babak ${scene.index}: ${activeVideoOverrides[idx].name}`
                                  : `Sisipkan klip video singkat MP4/WebM di Babak ${scene.index}`
                              }
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] font-medium cursor-pointer whitespace-nowrap transition-colors ${
                                activeVideoOverrides[idx]
                                  ? 'border-[#C2410C] bg-[#FFF7ED] text-[#9A3412] hover:bg-[#FFEDD5]'
                                  : 'border-[#DFDAD0] bg-[#FAF8F4] hover:bg-[#EFECE5] text-[#1C1917]'
                              }`}
                            >
                              <Video className="w-3 h-3 text-[#C2410C]" />
                              <span>{activeVideoOverrides[idx] ? 'Ganti Klip' : 'Klip Video'}</span>
                            </button>
                            {activeVideoOverrides[idx] && (
                              <button
                                type="button"
                                disabled={isExporting}
                                onClick={() => handleClearSceneVideoOverride(idx)}
                                title="Lepas klip video dan kembali ke visual bawaan"
                                className="inline-flex items-center justify-center w-6 h-6 rounded border border-[#DFDAD0] bg-white text-[#78716C] hover:text-[#DC2626] cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" />
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={isExporting}
                              onClick={() => handleTriggerScenePhotoPick(idx)}
                              title={`Unggah atau ganti foto cutout Babak ${scene.index}`}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#DFDAD0] bg-[#FAF8F4] hover:bg-[#EFECE5] text-[11px] font-medium text-[#1C1917] cursor-pointer whitespace-nowrap"
                            >
                              <ImagePlus className="w-3 h-3 text-[#C2410C]" />
                              <span>
                                {activePhotoOverrides[idx] ||
                                activeTheme.customVisual.scenes.find((s) => s.sceneIndex === idx)
                                  ?.photoUrl
                                  ? 'Ganti Foto'
                                  : 'Foto'}
                              </span>
                            </button>
                            {activePhotoOverrides[idx] && (
                              <button
                                type="button"
                                disabled={isExporting}
                                onClick={() => handleClearScenePhotoOverride(idx)}
                                title="Kembalikan foto bawaan babak ini"
                                className="inline-flex items-center justify-center w-6 h-6 rounded border border-[#DFDAD0] bg-white text-[#78716C] hover:text-[#DC2626] cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        )}

                        {!isSkipped && (includeTitleBumper ? idx > 0 : idx > 1) ? (
                          <div className="flex items-center gap-2">
                            <input
                              type="range"
                              min={
                                idx === 1
                                  ? 0.4
                                  : Number(((cueStarts[idx - 1] ?? 0) + 0.4).toFixed(2))
                              }
                              max={Number(
                                (idx === activeTheme.scenes.length - 1
                                  ? effectiveDuration - 0.5
                                  : (cueStarts[idx + 1] ?? effectiveDuration) - 0.4
                                ).toFixed(2)
                              )}
                              step={0.05}
                              value={cueStart}
                              onChange={(e) =>
                                handleCueChange(idx, parseFloat(e.target.value))
                              }
                              aria-label={`Geser detik mulai babak ${scene.index}`}
                              className="w-20 sm:w-28 accent-[#C2410C] cursor-pointer"
                            />
                            <label className="flex items-center gap-1 text-[11px] font-mono text-[#57534E]">
                              <input
                                type="number"
                                step={0.05}
                                value={cueStart}
                                onChange={(e) => {
                                  const parsed = parseFloat(e.target.value);
                                  if (!Number.isNaN(parsed)) handleCueChange(idx, parsed);
                                }}
                                aria-label={`Detik mulai babak ${scene.index}`}
                                className="w-16 px-1.5 py-1 rounded border border-[#DFDAD0] bg-[#FAF8F4] text-right tabular-nums text-[#1C1917]"
                              />
                              <span>d</span>
                            </label>
                          </div>
                        ) : (
                          <span className="text-[11px] font-mono tabular-nums text-[#78716C] px-2">
                            {isSkipped ? 'Skip' : '0.0 d'}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { key: 'paperGrain' as const, label: 'Tekstur Kertas' },
                    { key: 'whiteCutoutBorder' as const, label: 'Border Putih' },
                    { key: 'brassPins' as const, label: 'Pin Kuningan' },
                    { key: 'stopMotionCadence' as const, label: 'Paper Boil 8fps' },
                  ].map((item) => {
                    const enabled = layers[item.key] !== false;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => toggleLayer(item.key)}
                        aria-pressed={enabled}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                          enabled
                            ? 'border-[#C2410C] bg-[#C2410C]/10 text-[#9A3412]'
                            : 'border-[#DFDAD0] bg-white text-[#57534E]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.unlock();
                      setSoundEnabled((v) => !v);
                    }}
                    aria-pressed={soundEnabled}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      soundEnabled
                        ? 'border-emerald-700/30 bg-emerald-50 text-emerald-900'
                        : 'border-[#DFDAD0] bg-white text-[#57534E]'
                    }`}
                  >
                    {soundEnabled ? (
                      <Volume2 className="w-3.5 h-3.5" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5" />
                    )}
                    <span>SFX Foley ({activeTheme.soundCues.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.unlock();
                      soundEngine.playPreviewSequence();
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-[#DFDAD0] bg-white hover:bg-[#EFECE5] text-xs font-medium text-[#1C1917] cursor-pointer"
                  >
                    Uji SFX
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
        )}
      </main>
    </div>
  );
}
