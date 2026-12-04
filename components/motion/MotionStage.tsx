'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { SvgDefs } from '@/components/motion/CutoutPrimitives';
import { RichVectorDefs } from '@/components/motion/RichVectorScenes';
import { BaktiOrangTuaScenes } from '@/components/motion/scenes/BaktiOrangTuaScenes';
import { CustomEpisodeScenes } from '@/components/motion/scenes/CustomEpisodeScenes';
import { TangisanRasulullahScenes } from '@/components/motion/scenes/TangisanRasulullahScenes';
import { TipsDihinaRasulullahScenes } from '@/components/motion/scenes/TipsDihinaRasulullahScenes';
import {
  VerticalScene0Title,
  VerticalScene1Hook,
  VerticalScene2Impact,
  VerticalScene3Survivor,
  VerticalScene4Reveal,
  VerticalScene5Loop,
} from '@/components/motion/scenes/VerticalScenes';
import { CustomEpisodeVisualSpec, DesignStyleId, ThemeId } from '@/lib/themes';
import {
  SCENES,
  SUBTITLES,
  SceneChapter,
  StageLayersConfig,
  SubtitleCue,
  easeInOutCubic,
  progressIn,
} from '@/lib/timeline';

export interface ColdOpenClipConfig {
  url: string;
  name: string;
  trimStart: number;
  trimEnd: number;
}

export function MotionStage({
  baseTime,
  layers,
  themeId = 'ayam-dinosaurus',
  selectedTitle = 'Yang Ada di Piringmu Itu Dinosaurus?!',
  category = 'Edukasi Islami',
  scenes = SCENES,
  subtitles = SUBTITLES,
  customVisual,
  scenePhotoOverrides,
  sceneVideoOverrides,
  sourceFooter,
  kineticModeOverride,
  coldOpenClip,
  coldOpenTime = null,
  coldOpenHookHeadline,
  coldOpenVideoRef,
  isPlaying = false,
  playbackSpeed = 1,
  isExporting = false,
  videoRefsMap,
  designStyle = 'cinematic-dark',
  svgRef,
}: {
  baseTime: number;
  layers: StageLayersConfig;
  themeId?: ThemeId;
  selectedTitle?: string;
  category?: string;
  scenes?: SceneChapter[];
  subtitles?: SubtitleCue[];
  customVisual?: CustomEpisodeVisualSpec;
  scenePhotoOverrides?: Record<number, string>;
  sceneVideoOverrides?: Record<number, { url: string; name: string }>;
  sourceFooter?: string;
  kineticModeOverride?: boolean;
  coldOpenClip?: ColdOpenClipConfig | null;
  coldOpenTime?: number | null;
  coldOpenHookHeadline?: string;
  coldOpenVideoRef?: React.RefObject<HTMLVideoElement | null>;
  isPlaying?: boolean;
  playbackSpeed?: number;
  isExporting?: boolean;
  videoRefsMap?: React.MutableRefObject<Record<number, HTMLVideoElement | null>>;
  designStyle?: DesignStyleId;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}) {
  const t = baseTime;
  const localVideoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const localColdOpenRef = useRef<HTMLVideoElement | null>(null);

  const isColdOpenActive = Boolean(
    coldOpenClip?.url && coldOpenTime !== null && coldOpenTime !== undefined
  );

  const usesCustomEpisode =
    Boolean(customVisual) &&
    themeId !== 'tips-rasulullah-saat-dihina' &&
    themeId !== 'tangisan-rasulullah-untuk-umatnya' &&
    themeId !== 'bakti-orang-tua-sebelum-terlambat';

  const { activeSceneIdx, localT, loopOut } = useMemo(() => {
    const titleEnd = scenes[1]?.start ?? 2.8;
    if (t < titleEnd) {
      return { activeSceneIdx: 0, localT: Math.max(0, t), loopOut: 0 };
    }
    let idx = scenes.length - 1;
    for (let i = 1; i < scenes.length; i++) {
      if (t >= scenes[i].start && t < scenes[i].end) {
        idx = i;
        break;
      }
    }
    const sc = scenes[idx] ?? scenes[1];
    const lt = Math.max(0, t - sc.start);
    const span = Math.max(1, sc.end - sc.start);
    const lo =
      idx === scenes.length - 1
        ? easeInOutCubic(
            progressIn(lt, Math.max(0.5, span - 1.35), Math.max(0.65, span - 0.1))
          )
        : 0;
    return { activeSceneIdx: idx, localT: lt, loopOut: lo };
  }, [scenes, t]);

  const videoEntries = useMemo(() => {
    if (!usesCustomEpisode || !sceneVideoOverrides) return [];
    return Object.entries(sceneVideoOverrides)
      .map(([k, val]) => ({ idx: Number(k), url: val.url, name: val.name }))
      .filter((item) => Number.isFinite(item.idx) && item.idx > 0 && Boolean(item.url));
  }, [usesCustomEpisode, sceneVideoOverrides]);

  // Keep live Pre-VO Cold Open <video> synchronized with original audio unmuted
  useEffect(() => {
    if (isExporting || !coldOpenClip?.url) return;
    const video = localColdOpenRef.current;
    if (!video) return;

    video.playbackRate = playbackSpeed;
    video.muted = !isPlaying || !isColdOpenActive;

    const targetTime = Math.max(
      coldOpenClip.trimStart,
      Math.min(coldOpenClip.trimEnd, coldOpenClip.trimStart + (coldOpenTime ?? 0))
    );

    if (isPlaying && isColdOpenActive) {
      if (video.paused) {
        if (video.readyState >= 1 && Math.abs(video.currentTime - targetTime) > 0.08) {
          video.currentTime = targetTime;
        }
        video.play().catch(() => {});
      } else if (Math.abs(video.currentTime - targetTime) > 0.35 && video.readyState >= 1) {
        video.currentTime = targetTime;
      }
    } else {
      if (!video.paused) {
        video.pause();
      }
      if (isColdOpenActive && video.readyState >= 1 && Math.abs(video.currentTime - targetTime) > 0.04) {
        video.currentTime = targetTime;
      }
    }
  }, [coldOpenClip, coldOpenTime, isColdOpenActive, isPlaying, playbackSpeed, isExporting]);

  // Keep live preview <video> layers synchronized with master timeline
  useEffect(() => {
    if (isExporting || !usesCustomEpisode || videoEntries.length === 0) return;

    for (const entry of videoEntries) {
      const video = localVideoRefs.current[entry.idx];
      if (!video) continue;

      const isActive = !isColdOpenActive && entry.idx === activeSceneIdx;
      const isOpeningLoopTarget = !isColdOpenActive && entry.idx === 1 && loopOut > 0.005;
      const isVisible = isActive || isOpeningLoopTarget;

      video.muted = true;
      video.playbackRate = playbackSpeed;

      const dur =
        Number.isFinite(video.duration) && video.duration > 0.05 ? video.duration : 0;
      const rawTarget = isActive ? localT : 0;
      const targetTime = dur > 0 ? rawTarget % dur : rawTarget;

      if (isPlaying && isVisible) {
        if (video.paused) {
          if (video.readyState >= 1 && Math.abs(video.currentTime - targetTime) > 0.08) {
            video.currentTime = targetTime;
          }
          video.play().catch(() => {});
        } else if (dur > 0) {
          const directDiff = Math.abs(video.currentTime - targetTime);
          const wrapDiff = Math.min(directDiff, dur - directDiff);
          if (wrapDiff > 0.35 && video.readyState >= 1) {
            video.currentTime = targetTime;
          }
        }
      } else {
        if (!video.paused) {
          video.pause();
        }
        if (isVisible && video.readyState >= 1) {
          const diff = Math.abs(video.currentTime - targetTime);
          if (diff > 0.04) {
            video.currentTime = targetTime;
          }
        }
      }
    }
  }, [
    usesCustomEpisode,
    videoEntries,
    activeSceneIdx,
    localT,
    loopOut,
    isPlaying,
    playbackSpeed,
    isExporting,
    isColdOpenActive,
  ]);

  const activeSceneVisual = usesCustomEpisode
    ? customVisual?.scenes.find((sv) => sv.sceneIndex === activeSceneIdx)
    : undefined;
  const isKineticActiveForScene =
    usesCustomEpisode &&
    (kineticModeOverride ?? Boolean(customVisual?.kineticMode)) &&
    Boolean(activeSceneVisual?.kineticBeats && activeSceneVisual.kineticBeats.length > 0);
  const suppressSubtitle =
    isColdOpenActive ||
    Boolean(activeSceneVisual?.hideBottomSubtitle) ||
    isKineticActiveForScene;

  const activeSubtitle =
    layers.subtitles && !suppressSubtitle
      ? subtitles.find((c) => t >= c.start && t < c.end)
      : undefined;

  const renderScene = () => {
    if (themeId === 'tips-rasulullah-saat-dihina') {
      return (
        <TipsDihinaRasulullahScenes
          t={t}
          layers={layers}
          selectedTitle={selectedTitle}
          category={category}
          scenes={scenes}
          designStyle={designStyle}
        />
      );
    }

    if (themeId === 'tangisan-rasulullah-untuk-umatnya') {
      return (
        <TangisanRasulullahScenes
          t={t}
          layers={layers}
          selectedTitle={selectedTitle}
          category={category}
          scenes={scenes}
          designStyle={designStyle}
        />
      );
    }

    if (themeId === 'bakti-orang-tua-sebelum-terlambat') {
      return (
        <BaktiOrangTuaScenes
          t={t}
          layers={layers}
          selectedTitle={selectedTitle}
          category={category}
          scenes={scenes}
          designStyle={designStyle}
        />
      );
    }

    if (customVisual) {
      return (
        <CustomEpisodeScenes
          t={t}
          layers={layers}
          selectedTitle={selectedTitle}
          category={category}
          scenes={scenes}
          visualSpec={customVisual}
          designStyle={designStyle}
          scenePhotoOverrides={scenePhotoOverrides}
          sceneVideoOverrides={sceneVideoOverrides}
          sourceFooter={sourceFooter}
          kineticModeOverride={kineticModeOverride}
          coldOpenOverlay={
            isColdOpenActive
              ? {
                  active: true,
                  hookHeadline:
                    coldOpenHookHeadline ||
                    customVisual.scenes[0]?.headlineBadge ||
                    selectedTitle,
                  badgeText: 'CUPLIKAN PERNYATAAN · AUDIO ASLI',
                }
              : undefined
          }
        />
      );
    }

    if (t < 3.15) return <VerticalScene0Title t={t} layers={layers} />;
    if (t < 9.35) return <VerticalScene1Hook t={t} layers={layers} />;
    if (t < 17.6) return <VerticalScene2Impact t={t} layers={layers} />;
    if (t < 27.85) return <VerticalScene3Survivor t={t} layers={layers} />;
    if (t < 36.6) return <VerticalScene4Reveal t={t} layers={layers} />;
    return <VerticalScene5Loop t={t} layers={layers} />;
  };

  // Subtle style atmosphere tint when viewing legacy scenes under Cinematic Dark or Modern Vector
  const legacyStyleGrade = !customVisual && designStyle !== 'manuscript-classic';

  return (
    <div className="relative w-full aspect-[9/16] bg-[#1C1611] overflow-hidden select-none">
      {/* Pre-VO Cold Open Video Clip Layer (plays speaker's original voice before VO begins) */}
      {coldOpenClip?.url && (
        <video
          key={`cold-open-${coldOpenClip.url}`}
          ref={(el) => {
            localColdOpenRef.current = el;
            if (coldOpenVideoRef) {
              coldOpenVideoRef.current = el;
            }
          }}
          src={coldOpenClip.url}
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{
            opacity: isColdOpenActive ? 1 : 0,
            zIndex: isColdOpenActive ? 5 : 0,
          }}
        />
      )}

      {/* Background Video Clip Layer (muted, behind transparent SVG graphics) */}
      {videoEntries.map((entry) => {
        const isActive = !isColdOpenActive && entry.idx === activeSceneIdx;
        const isOpeningLoopTarget = !isColdOpenActive && entry.idx === 1 && loopOut > 0.005;
        const hasOpeningClip = Boolean(sceneVideoOverrides?.[1]?.url);
        let opacity = 0;
        if (isActive) {
          opacity = hasOpeningClip && loopOut > 0.005 && entry.idx !== 1 ? 1 - loopOut : 1;
        } else if (isOpeningLoopTarget) {
          opacity = loopOut;
        }
        return (
          <video
            key={`${entry.idx}-${entry.url}`}
            ref={(el) => {
              localVideoRefs.current[entry.idx] = el;
              if (videoRefsMap) {
                videoRefsMap.current[entry.idx] = el;
              }
            }}
            src={entry.url}
            muted
            playsInline
            loop
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            style={{
              opacity,
              zIndex: isOpeningLoopTarget ? 2 : 1,
            }}
          />
        );
      })}

      <svg
        ref={svgRef}
        viewBox="0 0 1080 1920"
        preserveAspectRatio="xMidYMid slice"
        className="relative z-10 w-full h-full block"
        role="img"
        aria-label={`Animasi motion grafik vertikal 9:16 ${selectedTitle}`}
      >
        <SvgDefs />
        <RichVectorDefs />
        <defs>
          <clipPath id="kkgpai-watermark-clip">
            <circle cx="0" cy="0" r="35" />
          </clipPath>
        </defs>

        {renderScene()}

        {legacyStyleGrade && (
          <rect
            width="1080"
            height="1920"
            fill={designStyle === 'cinematic-dark' ? '#090E17' : '#0F294A'}
            opacity={designStyle === 'cinematic-dark' ? 0.22 : 0.16}
            pointerEvents="none"
          />
        )}

        {layers.paperGrain && designStyle === 'manuscript-classic' && (
          <rect
            width="1080"
            height="1920"
            filter="url(#paper-grain)"
            opacity={0.72}
            pointerEvents="none"
          />
        )}

        {/* Top-right watermark removed cleanly per user preference */}

        <rect
          width="1080"
          height="1920"
          fill="none"
          stroke="#1C140C"
          strokeOpacity={0.14}
          strokeWidth="22"
          pointerEvents="none"
        />
      </svg>

      {/* Outlined Subtitles without box background — positioned just under the red stat box, clear of FB/YT bottom UI */}
      {activeSubtitle && (
        <div className="pointer-events-none absolute inset-x-4 top-[82.6%] z-20 flex justify-center">
          <p
            className="max-w-[92%] text-[#FAF6EE] text-center text-sm sm:text-base font-extrabold leading-snug tracking-wide"
            style={{
              textShadow:
                '0 2px 6px rgba(15, 10, 6, 0.96), 0 0 14px rgba(15, 10, 6, 0.85), -1.5px -1.5px 0 #1A130D, 1.5px -1.5px 0 #1A130D, -1.5px 1.5px 0 #1A130D, 1.5px 1.5px 0 #1A130D',
            }}
          >
            {activeSubtitle.text}
          </p>
        </div>
      )}
    </div>
  );
}
