'use client';

import React from 'react';
import {
  BrassPin,
  FloatingDustMotes,
  IslamicGeometricRosette,
  OutlinedStageText,
  StudioDeskSurface,
} from '@/components/motion/CutoutPrimitives';
import { EntityBadgesStrip, RichVectorSceneProp } from '@/components/motion/RichVectorScenes';
import { KineticBeatsStack } from '@/components/motion/KineticBeatsStack';
import { DynamicTitleBumper } from '@/components/motion/scenes/GpaiThemesScenes';
import { useStageImageDataUrl } from '@/lib/stageImageCache';
import { fitSvgTextLayout } from '@/lib/svgTextFit';
import {
  CustomEpisodeVisualSpec,
  CustomPaletteId,
  CustomPropType,
  DesignStyleId,
} from '@/lib/themes';
import {
  SceneChapter,
  StageLayersConfig,
  clamp01,
  easeInCubic,
  easeInOutCubic,
  lerp,
  progressIn,
  springPop,
} from '@/lib/timeline';

const PALETTES: Record<
  CustomPaletteId,
  {
    bgFill: string;
    accent: string;
    rosette: string;
    badgeBg: string;
    badgeText: string;
    darkBackdrop: boolean;
  }
> = {
  parchment: {
    bgFill: 'url(#style-manuscript-bg)',
    accent: '#C2410C',
    rosette: '#8C5E2A',
    badgeBg: '#D1463B',
    badgeText: '#FAF6EE',
    darkBackdrop: false,
  },
  emerald: {
    bgFill: 'url(#chalkboard-slate)',
    accent: '#EAB844',
    rosette: '#D6B87A',
    badgeBg: '#EAB844',
    badgeText: '#1C1815',
    darkBackdrop: true,
  },
  cordoba: {
    bgFill: 'url(#sky-cordoba)',
    accent: '#1E5461',
    rosette: '#5B7C88',
    badgeBg: '#2B7D88',
    badgeText: '#FAF6EE',
    darkBackdrop: false,
  },
  midnight: {
    bgFill: 'url(#blueprint-sky)',
    accent: '#F2C344',
    rosette: '#94B8D7',
    badgeBg: '#D1463B',
    badgeText: '#FAF6EE',
    darkBackdrop: true,
  },
  terracotta: {
    bgFill: 'url(#style-manuscript-bg)',
    accent: '#9A3412',
    rosette: '#9D4A27',
    badgeBg: '#578854',
    badgeText: '#FAF6EE',
    darkBackdrop: false,
  },
  'crimson-news': {
    bgFill: 'url(#style-crimson-news-bg)',
    accent: '#EF4444',
    rosette: '#DC2626',
    badgeBg: '#DC2626',
    badgeText: '#FAF6EE',
    darkBackdrop: true,
  },
  'slate-news': {
    bgFill: 'url(#style-slate-news-bg)',
    accent: '#F59E0B',
    rosette: '#64748B',
    badgeBg: '#DC2626',
    badgeText: '#FAF6EE',
    darkBackdrop: true,
  },
};

function computeCameraRig(sceneIdx: number, p: number, loopOut: number) {
  const easeP = easeInOutCubic(p);
  const mode = sceneIdx % 5;
  let camScale = 1.0;
  let panX = 0;
  let panY = 0;

  if (mode === 1) {
    camScale = lerp(1.0, 1.08, easeP);
    panY = lerp(14, -18, easeP);
  } else if (mode === 2) {
    camScale = lerp(1.04, 1.07, easeP);
    panX = lerp(-28, 28, easeP);
  } else if (mode === 3) {
    camScale = lerp(1.09, 1.0, easeP);
    panY = lerp(-16, 12, easeP);
  } else if (mode === 4) {
    camScale = lerp(1.02, 1.075, easeP);
    panX = lerp(26, -26, easeP);
  } else {
    camScale = lerp(1.0, 1.085, easeP);
  }

  camScale = lerp(camScale, 1.0, loopOut);
  return { camScale, panX, panY };
}

function FullscreenPhotoStage({
  photoSrc,
  secondaryPhotoSrc,
  photoFit = 'cover',
  photoFocusX,
  photoFocusY,
  photoBoxW,
  photoBoxH,
  sceneIdx,
  p,
  localT,
  enterPop,
  designStyle,
}: {
  photoSrc: string;
  secondaryPhotoSrc?: string;
  photoFit?: 'cover' | 'contain-wide' | 'portrait-focus' | 'duo-split';
  photoFocusX?: number;
  photoFocusY?: number;
  photoBoxW?: number;
  photoBoxH?: number;
  caption?: string;
  credit?: string;
  sceneIdx: number;
  p: number;
  localT: number;
  enterPop: number;
  designStyle: DesignStyleId;
  newsMode?: boolean;
}) {
  const resolvedHref = useStageImageDataUrl(photoSrc);
  const resolvedSecondaryHref = useStageImageDataUrl(secondaryPhotoSrc);
  const easeP = easeInOutCubic(p);
  const mode = sceneIdx % 5;

  // Dynamic per-slide Ken Burns choreography (Zoom-In, Dolly Pan, Pull-Back Reveal, Diagonal Push)
  // Scene 1 starts strictly at (1.0, 0, 0, 0) at p=0 so Scene 5 -> Scene 1 loop crossfade is pixel-seamless.
  let kbScale = 1.08;
  let kbX = 0;
  let kbY = 0;
  let kbTilt = 0;

  let frameScale = 1.0;
  let frameX = 0;
  let frameY = 0;
  let frameTilt = 0;

  if (mode === 1) {
    kbScale = lerp(1.04, 1.24, easeP);
    kbY = lerp(26, -34, easeP);
    kbTilt = lerp(0, 1.1, easeP);

    frameScale = lerp(1.0, 1.15, easeP);
    frameX = lerp(0, -14, easeP);
    frameY = lerp(0, -10, easeP);
    frameTilt = lerp(0, 0.75, easeP);
  } else if (mode === 2) {
    kbScale = lerp(1.05, 1.23, easeP);
    kbX = lerp(-64, 64, easeP);
    kbTilt = lerp(-1.1, 0.7, easeP);

    frameScale = lerp(1.02, 1.17, easeP);
    frameX = lerp(-42, 42, easeP);
    frameY = lerp(12, -14, easeP);
    frameTilt = lerp(-0.9, 0.55, easeP);
  } else if (mode === 3) {
    kbScale = lerp(1.24, 1.04, easeP);
    kbY = lerp(-28, 28, easeP);
    kbTilt = lerp(1.1, -0.8, easeP);

    frameScale = lerp(1.18, 1.01, easeP);
    frameX = lerp(26, -26, easeP);
    frameY = lerp(-18, 14, easeP);
    frameTilt = lerp(0.85, -0.6, easeP);
  } else if (mode === 4) {
    kbScale = lerp(1.04, 1.22, easeP);
    kbX = lerp(56, -56, easeP);
    kbY = lerp(24, -26, easeP);

    frameScale = lerp(1.0, 1.16, easeP);
    frameX = lerp(36, -32, easeP);
    frameY = lerp(14, -16, easeP);
    frameTilt = lerp(-0.75, 0.85, easeP);
  } else {
    kbScale = lerp(1.04, 1.21, easeP);
    kbTilt = lerp(-1.3, 1.2, easeP);

    frameScale = lerp(1.0, 1.15, easeP);
    frameX = lerp(-24, 24, easeP);
    frameY = lerp(12, -12, easeP);
    frameTilt = lerp(0.8, -0.8, easeP);
  }

  // Snappy entry scale punch + flash on cut (skipped on Scene 1 so loop return is pixel-seamless)
  const entryPunch = sceneIdx === 1 ? 1.0 : lerp(1.11, 1.0, clamp01(enterPop));
  const bgParallaxScale = lerp(1.13, 1.02, easeP);
  const bgParallaxX = -frameX * 0.45;
  const cutFlashOpacity = sceneIdx === 1 ? 0 : Math.max(0, 1 - localT * 4.5) * 0.3;
  const sheenOffset = lerp(-620, 1340, easeP);
  const sheenOpacity = Math.sin(p * Math.PI) * 0.095;
  const bracketSnap = sceneIdx === 1 ? 0 : (1 - clamp01(enterPop)) * 14;
  const bracketPulse = 0.24 + 0.14 * Math.sin(localT * 3.1);

  const isKurz = designStyle === 'kurzgesagt-vector';
  const isManuscript = designStyle === 'manuscript-classic';

  return (
    <g>
      <defs>
        <linearGradient id="fullscreen-scrim-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05080E" stopOpacity="0.88" />
          <stop offset="52%" stopColor="#05080E" stopOpacity="0.54" />
          <stop offset="100%" stopColor="#05080E" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fullscreen-scrim-bottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05080E" stopOpacity="0" />
          <stop offset="38%" stopColor="#05080E" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#05080E" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id="stage-light-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#FEF3C7" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`stage-wide-clip-${sceneIdx}`}>
          <rect x="0" y="340" width="1080" height="855" />
        </clipPath>
        <linearGradient id="stage-wide-top-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090D14" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#090D14" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="stage-wide-bot-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090D14" stopOpacity="0" />
          <stop offset="100%" stopColor="#090D14" stopOpacity="0.92" />
        </linearGradient>
      </defs>

      {/* Deep fallback canvas while image initializes */}
      <rect x="-80" y="-80" width="1240" height="2080" fill="#090D14" />

      {/* Full-Screen Bleed Photo Layer OR Large Gradients-Blended Wide Photo OR Portrait-Focus */}
      {resolvedHref && photoFit === 'contain-wide' ? (
        <g>
          <g transform={`translate(540, 960) scale(${bgParallaxScale}) translate(${bgParallaxX - 540}, -960)`}>
            <image
              href={resolvedHref}
              x="-80"
              y="-80"
              width="1240"
              height="2080"
              preserveAspectRatio="xMidYMid slice"
              opacity={0.24}
            />
          </g>
          <rect x="-80" y="-80" width="1240" height="2080" fill="#090D14" fillOpacity={0.48} />
          <g clipPath={`url(#stage-wide-clip-${sceneIdx})`}>
            <g
              transform={`translate(540, 768) scale(${frameScale * entryPunch}) rotate(${frameTilt}) translate(${frameX - 540}, ${frameY - 768})`}
            >
              <image
                href={resolvedHref}
                x="-150"
                y="340"
                width="1380"
                height="855"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
            <rect x="0" y="340" width="1080" height="72" fill="url(#stage-wide-top-fade)" pointerEvents="none" />
            <rect x="0" y="1115" width="1080" height="80" fill="url(#stage-wide-bot-fade)" pointerEvents="none" />
          </g>
        </g>
      ) : resolvedHref && photoFit === 'portrait-focus' ? (
        (() => {
          const fx = Math.min(0.82, Math.max(0.18, photoFocusX ?? 0.5));
          const focusW = photoBoxW ?? 2650;
          const focusH = photoBoxH ?? 1480;
          const focusYPos = photoFocusY ?? 335;
          const focusXPos = Math.round(540 - fx * focusW);
          const featherH = focusYPos < 300 ? 190 : 120;
          const anchorY = Math.round(focusYPos + focusH * 0.34);
          return (
            <g>
              <defs>
                <linearGradient id="stage-portrait-feather" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#090D14" stopOpacity="0.98" />
                  <stop offset="100%" stopColor="#090D14" stopOpacity="0" />
                </linearGradient>
                <clipPath id={`stage-portrait-clip-${sceneIdx}`}>
                  <rect x="-40" y={focusYPos - 10} width="1160" height={focusH + 60} />
                </clipPath>
              </defs>
              <g transform={`translate(540, 960) scale(${bgParallaxScale}) translate(${bgParallaxX - 540}, -960)`}>
                <image
                  href={resolvedHref}
                  x="-80"
                  y="-80"
                  width="1240"
                  height="2080"
                  preserveAspectRatio="xMidYMid slice"
                  opacity={0.24}
                />
              </g>
              <rect x="-80" y="-80" width="1240" height="2080" fill="#090D14" fillOpacity={0.58} />
              <g clipPath={`url(#stage-portrait-clip-${sceneIdx})`}>
                <g
                  transform={`translate(540, ${anchorY}) scale(${frameScale * entryPunch}) rotate(${frameTilt}) translate(${frameX - 540}, ${frameY - anchorY})`}
                >
                  <image
                    href={resolvedHref}
                    x={focusXPos}
                    y={focusYPos}
                    width={focusW}
                    height={focusH}
                    preserveAspectRatio="xMidYMid slice"
                  />
                </g>
                <rect
                  x="-40"
                  y={focusYPos - 12}
                  width="1160"
                  height={featherH}
                  fill="url(#stage-portrait-feather)"
                  pointerEvents="none"
                />
              </g>
            </g>
          );
        })()
      ) : resolvedHref && photoFit === 'duo-split' && resolvedSecondaryHref ? (
        <g>
          <defs>
            <clipPath id="stage-duo-left">
              <rect x="0" y="445" width="536" height="760" />
            </clipPath>
            <clipPath id="stage-duo-right">
              <rect x="544" y="445" width="536" height="760" />
            </clipPath>
            <linearGradient id="stage-duo-top-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090D14" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#090D14" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="stage-duo-bot-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090D14" stopOpacity="0" />
              <stop offset="100%" stopColor="#090D14" stopOpacity="0.96" />
            </linearGradient>
          </defs>
          <rect x="-80" y="-80" width="1240" height="2080" fill="#090D14" />
          <g clipPath="url(#stage-duo-left)">
            <g
              transform={`translate(268, 825) scale(${frameScale * entryPunch}) translate(${frameX * 0.45 - 268}, ${frameY * 0.45 - 825})`}
            >
              <image
                href={resolvedHref}
                x="-22"
                y="440"
                width="580"
                height="792"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          </g>
          <g clipPath="url(#stage-duo-right)">
            <image
              href={resolvedSecondaryHref}
              x="544"
              y="445"
              width="536"
              height="760"
              preserveAspectRatio="xMidYMid slice"
              opacity={0.24}
            />
            <rect x="544" y="445" width="536" height="760" fill="#090D14" fillOpacity={0.56} />
            <g
              transform={`translate(812, 740) scale(${lerp(1.0, 1.15, easeP) * entryPunch}) translate(${-frameX * 0.45 - 812}, ${-frameY * 0.45 - 740})`}
            >
              <image
                href={resolvedSecondaryHref}
                x="508"
                y="505"
                width="840"
                height="472"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
            <rect x="544" y="495" width="536" height="70" fill="url(#stage-duo-top-fade)" />
            <rect x="544" y="885" width="536" height="100" fill="url(#stage-duo-bot-fade)" />
          </g>
          <rect x="0" y="440" width="1080" height="80" fill="url(#stage-duo-top-fade)" />
          <rect x="0" y="1095" width="1080" height="115" fill="url(#stage-duo-bot-fade)" />
          <rect x="536" y="455" width="8" height="740" fill="#090D14" />
          <line x1="540" y1="470" x2="540" y2="1175" stroke="#FACC15" strokeOpacity={0.48} strokeWidth="2" />
        </g>
      ) : (
        resolvedHref && (
          <g
            transform={`translate(540, 960) scale(${kbScale * entryPunch}) rotate(${kbTilt}) translate(${kbX - 540}, ${kbY - 960})`}
          >
            <image
              href={resolvedHref}
              x="-40"
              y="-40"
              width="1160"
              height="2000"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
        )
      )}

      {/* Subtle Manuscript Warm Film Grade if Manuscript style selected */}
      {isManuscript && (
        <rect
          x="0"
          y="0"
          width="1080"
          height="1920"
          fill="#78350F"
          fillOpacity={0.14}
          pointerEvents="none"
        />
      )}

      {/* Moving Diagonal Light Sheen across Subject Window */}
      {sheenOpacity > 0.005 && (
        <g transform={`translate(${sheenOffset}, 0) rotate(18, 540, 960)`} opacity={sheenOpacity} pointerEvents="none">
          <rect x="0" y="280" width="220" height="1060" fill="url(#stage-light-sheen)" />
        </g>
      )}

      {/* Top & Bottom Contrast Scrims (center subject 480..1180 stays crystal clear) */}
      <rect x="0" y="0" width="1080" height="580" fill="url(#fullscreen-scrim-top)" pointerEvents="none" />
      <rect x="0" y="1060" width="1080" height="860" fill="url(#fullscreen-scrim-bottom)" pointerEvents="none" />

      {/* Animated Broadcast Focus Brackets (snap inward on cut & pulse gently) */}
      <g
        stroke="#FFFFFF"
        strokeOpacity={bracketPulse}
        strokeWidth="3.5"
        fill="none"
        pointerEvents="none"
      >
        <path d={`M ${48 - bracketSnap} ${520 - bracketSnap} L ${48 - bracketSnap} ${486 - bracketSnap} L ${82 - bracketSnap} ${486 - bracketSnap}`} />
        <path d={`M ${1032 + bracketSnap} ${520 - bracketSnap} L ${1032 + bracketSnap} ${486 - bracketSnap} L ${998 + bracketSnap} ${486 - bracketSnap}`} />
        <path d={`M ${48 - bracketSnap} ${1245 + bracketSnap} L ${48 - bracketSnap} ${1279 + bracketSnap} L ${82 - bracketSnap} ${1279 + bracketSnap}`} />
        <path d={`M ${1032 + bracketSnap} ${1245 + bracketSnap} L ${1032 + bracketSnap} ${1279 + bracketSnap} L ${998 + bracketSnap} ${1279 + bracketSnap}`} />
      </g>

      {/* Brief Entry Light Flash on Cut */}
      {cutFlashOpacity > 0.01 && (
        <rect
          x="0"
          y="0"
          width="1080"
          height="1920"
          fill="#FFFFFF"
          fillOpacity={cutFlashOpacity}
          pointerEvents="none"
        />
      )}

    </g>
  );
}

function VideoScrimStage({
  sceneIdx,
  localT,
  designStyle,
}: {
  caption?: string;
  sceneIdx: number;
  localT: number;
  designStyle: DesignStyleId;
  newsMode?: boolean;
}) {
  const cutFlashOpacity = sceneIdx === 1 ? 0 : Math.max(0, 1 - localT * 4.2) * 0.24;
  const isManuscript = designStyle === 'manuscript-classic';

  return (
    <g>
      <defs>
        <linearGradient id="video-scrim-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05080E" stopOpacity="0.86" />
          <stop offset="55%" stopColor="#05080E" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#05080E" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="video-scrim-bottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05080E" stopOpacity="0" />
          <stop offset="40%" stopColor="#05080E" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#05080E" stopOpacity="0.92" />
        </linearGradient>
      </defs>

      {isManuscript && (
        <rect
          x="0"
          y="0"
          width="1080"
          height="1920"
          fill="#78350F"
          fillOpacity={0.12}
          pointerEvents="none"
        />
      )}

      {/* Transparent Top & Bottom Readability Scrims over Live Video Clip */}
      <rect x="0" y="0" width="1080" height="600" fill="url(#video-scrim-top)" pointerEvents="none" />
      <rect x="0" y="1180" width="1080" height="740" fill="url(#video-scrim-bottom)" pointerEvents="none" />

      <g
        stroke="#FFFFFF"
        strokeOpacity={0.32}
        strokeWidth="3"
        fill="none"
        pointerEvents="none"
      >
        <path d="M 48 520 L 48 486 L 82 486" />
        <path d="M 1032 520 L 1032 486 L 998 486" />
        <path d="M 48 1245 L 48 1279 L 82 1279" />
        <path d="M 1032 1245 L 1032 1279 L 998 1279" />
      </g>

      {cutFlashOpacity > 0.01 && (
        <rect
          x="0"
          y="0"
          width="1080"
          height="1920"
          fill="#FFFFFF"
          fillOpacity={cutFlashOpacity}
          pointerEvents="none"
        />
      )}
    </g>
  );
}

export function CustomEpisodeScenes({
  t,
  layers,
  selectedTitle,
  category,
  scenes,
  visualSpec,
  designStyle = 'cinematic-dark',
  scenePhotoOverrides,
  sceneVideoOverrides,
  sourceFooter,
  kineticModeOverride,
  coldOpenOverlay,
}: {
  t: number;
  layers: StageLayersConfig;
  selectedTitle: string;
  category: string;
  scenes: SceneChapter[];
  visualSpec: CustomEpisodeVisualSpec;
  designStyle?: DesignStyleId;
  scenePhotoOverrides?: Record<number, string>;
  sceneVideoOverrides?: Record<number, { url: string; name: string }>;
  sourceFooter?: string;
  kineticModeOverride?: boolean;
  coldOpenOverlay?: { active: boolean; hookHeadline: string; badgeText?: string };
}) {
  const isNewsMode = Boolean(visualSpec.newsMode);

  if (coldOpenOverlay?.active) {
    const hookLayout = fitSvgTextLayout({
      text: (coldOpenOverlay.hookHeadline || selectedTitle).toUpperCase(),
      maxWidth: 910,
      baseFontSize: 112,
      minFontSize: 64,
      maxLines: 3,
      charWidthRatio: 0.65,
      preferSingleLineUntilFontSize: 88,
    });
    const badgeLabel = (coldOpenOverlay.badgeText || 'CUPLIKAN PERNYATAAN · AUDIO ASLI').toUpperCase();
    return (
      <g>
        <defs>
          <linearGradient id="coldopen-scrim-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#05080E" stopOpacity="0.92" />
            <stop offset="60%" stopColor="#05080E" stopOpacity="0.54" />
            <stop offset="100%" stopColor="#05080E" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="coldopen-scrim-bottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#05080E" stopOpacity="0" />
            <stop offset="45%" stopColor="#05080E" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#05080E" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="620" fill="url(#coldopen-scrim-top)" pointerEvents="none" />
        <rect x="0" y="1320" width="1080" height="600" fill="url(#coldopen-scrim-bottom)" pointerEvents="none" />

        {/* Masthead */}
        <g transform="translate(540, 142)" filter="url(#paper-shadow)">
          <rect
            x="-210"
            y="-26"
            width="420"
            height="52"
            rx="10"
            fill={isNewsMode ? '#991B1B' : '#111827'}
            stroke="#FAF6EE"
            strokeWidth="3"
          />
          <circle cx="-168" cy="0" r="7.5" fill="#FACC15" opacity={0.55 + 0.45 * Math.sin(t * 9)} />
          <text
            x="12"
            y="8"
            textAnchor="middle"
            fill="#FAF6EE"
            fontSize="23"
            fontWeight="800"
            letterSpacing="2.4"
            className="stage-font-mono"
          >
            NEWS AISTORY
          </text>
        </g>

        {/* Hook Headline at Top above Subject */}
        <g
          transform={`translate(540, ${hookLayout.lines.length >= 3 ? 345 : hookLayout.lines.length === 2 ? 310 : 318})`}
          filter="url(#paper-shadow-deep)"
        >
          {hookLayout.lines.map((line, idx) => (
            <OutlinedStageText
              key={idx}
              text={line}
              x={0}
              y={
                hookLayout.fontSize * 0.3 -
                ((hookLayout.lines.length - 1) * hookLayout.fontSize * 1.08) / 2 +
                idx * hookLayout.fontSize * 1.08
              }
              fill="#FACC15"
              outline="#06090F"
              outlineWidth={hookLayout.lines.length > 1 ? 14 : 17}
              fontSize={hookLayout.fontSize}
            />
          ))}
        </g>

        {/* Live Clip Badge */}
        <g transform="translate(540, 1435)" filter="url(#paper-shadow)">
          <rect
            x="-290"
            y="-28"
            width="580"
            height="56"
            rx="12"
            fill="#111827"
            fillOpacity={0.9}
            stroke="#EF4444"
            strokeWidth="3"
          />
          <circle cx="-248" cy="0" r="7" fill="#EF4444" opacity={0.55 + 0.45 * Math.sin(t * 10)} />
          <OutlinedStageText
            text={badgeLabel}
            x={10}
            y={8}
            fontSize={21}
            fill="#FDE047"
            outline="#05080E"
            outlineWidth={0}
            mono={true}
          />
        </g>

        {sourceFooter && sourceFooter.trim() && (
          <g transform="translate(540, 1545)">
            <OutlinedStageText
              text={sourceFooter.trim()}
              x={0}
              y={0}
              fill="#E2E8F0"
              outline="#05080E"
              outlineWidth={4}
              fontSize={20}
              mono={true}
            />
          </g>
        )}
      </g>
    );
  }

  const titleEnd = scenes[1]?.start ?? 2.8;
  if (t < titleEnd) {
    return (
      <DynamicTitleBumper
        t={t}
        layers={layers}
        selectedTitle={selectedTitle}
        category={category}
        emblem={visualSpec.bumperEmblem}
        designStyle={designStyle}
      />
    );
  }

  const activeIdx = Math.max(
    1,
    scenes.findIndex((s) => t >= s.start && t < s.end)
  );
  const currentSceneIdx = activeIdx === -1 ? scenes.length - 1 : activeIdx;
  const activeScene = scenes[currentSceneIdx] ?? scenes[1];
  const localT = Math.max(0, t - activeScene.start);
  const sceneSpan = Math.max(1, activeScene.end - activeScene.start);
  const p = clamp01(localT / sceneSpan);
  const palette = PALETTES[visualSpec.palette] ?? PALETTES.parchment;

  const sceneVisual =
    visualSpec.scenes.find((sv) => sv.sceneIndex === currentSceneIdx) ??
    visualSpec.scenes[0] ?? {
      sceneIndex: 1,
      headlineBadge: 'SIMAK',
      heroProp: 'scholar' as CustomPropType,
      statLabel: category.toUpperCase(),
    };

  const effectivePhotoUrl = scenePhotoOverrides?.[currentSceneIdx] ?? sceneVisual.photoUrl;
  const hasPhoto = Boolean(effectivePhotoUrl && effectivePhotoUrl.trim().length > 0);
  const hasVideo = Boolean(sceneVideoOverrides?.[currentSceneIdx]?.url);
  const isKineticEpisode = kineticModeOverride ?? Boolean(visualSpec.kineticMode);
  const useKineticLayout =
    isKineticEpisode && Boolean(sceneVisual.kineticBeats && sceneVisual.kineticBeats.length > 0);

  const isSceneOneOpening = currentSceneIdx === 1;
  const enterPop = isSceneOneOpening
    ? 1.0
    : springPop(progressIn(localT, 0, 0.65), 5.6, 13.0);
  const secondaryPop = isSceneOneOpening
    ? 1.0
    : springPop(progressIn(localT, 0.25, 0.9), 5.4, 12.5);
  const loopOut =
    currentSceneIdx === scenes.length - 1
      ? easeInOutCubic(
          progressIn(localT, Math.max(0.5, sceneSpan - 1.35), Math.max(0.65, sceneSpan - 0.1))
        )
      : 0;

  const openingSceneVisual =
    visualSpec.scenes.find((sv) => sv.sceneIndex === 1) ?? visualSpec.scenes[0] ?? sceneVisual;
  const openingSceneChapter = scenes[1] ?? activeScene;
  const openingPhotoUrl = scenePhotoOverrides?.[1] ?? openingSceneVisual.photoUrl;
  const hasOpeningPhoto = Boolean(openingPhotoUrl && openingPhotoUrl.trim().length > 0);
  const hasOpeningVideo = Boolean(sceneVideoOverrides?.[1]?.url);
  const openingPointRaw = (openingSceneVisual.headlineBadge || openingSceneChapter.shortTitle).toUpperCase();
  const openingPointLayout = fitSvgTextLayout({
    text: openingPointRaw,
    maxWidth: 920,
    baseFontSize: 124,
    minFontSize: 70,
    maxLines: 2,
    charWidthRatio: 0.65,
    preferSingleLineUntilFontSize: 96,
  });
  const openingSubLayout = fitSvgTextLayout({
    text: openingSceneChapter.shortTitle,
    maxWidth: 860,
    baseFontSize: 42,
    minFontSize: 32,
    maxLines: 2,
    charWidthRatio: 0.63,
    preferSingleLineUntilFontSize: 34,
  });
  const openingStatText = openingSceneVisual.statLabel?.trim()
    ? openingSceneVisual.statLabel.trim().toUpperCase()
    : '';
  const openingStatLayout = openingStatText
    ? fitSvgTextLayout({
        text: openingStatText,
        maxWidth: 830,
        baseFontSize: 32,
        minFontSize: 25,
        maxLines: 2,
        charWidthRatio: 0.63,
        preferSingleLineUntilFontSize: 26,
      })
    : null;
  const openingPointFill = isNewsMode
    ? '#FACC15'
    : designStyle === 'cinematic-dark'
    ? '#FDE047'
    : designStyle === 'kurzgesagt-vector'
    ? '#38BDF8'
    : '#FAF6EE';

  const { camScale, panX, panY } = computeCameraRig(currentSceneIdx, p, loopOut);
  const isCinematic = designStyle === 'cinematic-dark';
  const isKurz = designStyle === 'kurzgesagt-vector';
  const isManuscript = designStyle === 'manuscript-classic';

  const bgFill =
    isNewsMode && isCinematic
      ? palette.bgFill
      : isCinematic
      ? 'url(#style-cinematic-bg)'
      : isKurz
      ? 'url(#style-kurzgesagt-bg)'
      : palette.bgFill;

  const rosetteColor = isNewsMode
    ? '#EF4444'
    : isCinematic
    ? '#F2C344'
    : isKurz
    ? '#38BDF8'
    : palette.rosette;

  const pointRaw = (sceneVisual.headlineBadge || activeScene.shortTitle).toUpperCase();
  const pointLayout = fitSvgTextLayout({
    text: pointRaw,
    maxWidth: 920,
    baseFontSize: 124,
    minFontSize: 70,
    maxLines: 2,
    charWidthRatio: 0.65,
    preferSingleLineUntilFontSize: 96,
  });
  const subLayout = fitSvgTextLayout({
    text: activeScene.shortTitle,
    maxWidth: 860,
    baseFontSize: 42,
    minFontSize: 32,
    maxLines: 2,
    charWidthRatio: 0.63,
    preferSingleLineUntilFontSize: 34,
  });
  const activeStatText = sceneVisual.statLabel?.trim()
    ? sceneVisual.statLabel.trim().toUpperCase()
    : '';
  const activeStatLayout = activeStatText
    ? fitSvgTextLayout({
        text: activeStatText,
        maxWidth: 830,
        baseFontSize: 32,
        minFontSize: 25,
        maxLines: 2,
        charWidthRatio: 0.63,
        preferSingleLineUntilFontSize: 26,
      })
    : null;
  const pointFill = isNewsMode
    ? currentSceneIdx % 2 === 1
      ? '#FACC15'
      : '#FFFFFF'
    : isCinematic
    ? '#FDE047'
    : isKurz
    ? '#38BDF8'
    : '#FAF6EE';

  const floatY = Math.sin(t * 2.2) * 8;
  const redPulse = 0.16 + 0.22 * Math.max(0, Math.sin(t * 7));
  const bluePulse = 0.16 + 0.22 * Math.max(0, -Math.sin(t * 7));
  const sweepX = lerp(-240, 240, easeInOutCubic(p));
  const driftWordX = lerp(90, -90, p);

  const openingRedPulse =
    0.16 + 0.22 * Math.max(0, Math.sin(openingSceneChapter.start * 7));
  const openingBluePulse =
    0.16 + 0.22 * Math.max(0, -Math.sin(openingSceneChapter.start * 7));
  const effectiveClockT = lerp(t, openingSceneChapter.start, loopOut);

  const isCenterFocus = Boolean(sceneVisual.centerFocus);
  const isOpeningCenterFocus = Boolean(openingSceneVisual.centerFocus);

  return (
    <g>
      <defs>
        <linearGradient id="kinetic-lower-panel-scrim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05080E" stopOpacity="0" />
          <stop offset="22%" stopColor="#05080E" stopOpacity="0.66" />
          <stop offset="52%" stopColor="#05080E" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#05080E" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id="kinetic-center-panel-scrim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05080E" stopOpacity="0" />
          <stop offset="18%" stopColor="#05080E" stopOpacity="0.68" />
          <stop offset="52%" stopColor="#05080E" stopOpacity="0.82" />
          <stop offset="82%" stopColor="#05080E" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#05080E" stopOpacity="0.96" />
        </linearGradient>
      </defs>
      <g
        transform={
          hasPhoto || hasVideo
            ? undefined
            : `translate(540, 960) scale(${camScale}) translate(-540, -960)`
        }
      >
      {/* CASE A: FULL-SCREEN PHOTO OR LIVE VIDEO CLIP STAGE */}
      {hasVideo ? (
        <g>
          <VideoScrimStage
            caption={sceneVisual.photoCaption}
            sceneIdx={currentSceneIdx}
            localT={localT}
            designStyle={designStyle}
            newsMode={isNewsMode}
          />
          {sceneVisual.overlayProp && (
            <g
              opacity={1 - loopOut}
              transform={`translate(${540 + panX * 0.35}, ${885 + panY * 0.35}) scale(${enterPop * 1.02})`}
            >
              <RichVectorSceneProp
                prop={sceneVisual.overlayProp}
                t={t}
                localT={localT}
                sceneSpan={sceneSpan}
                designStyle={designStyle}
                layers={layers}
              />
            </g>
          )}
          {isNewsMode && (
            <g pointerEvents="none">
              <circle cx="80" cy="360" r="320" fill="url(#siren-red-glow)" opacity={redPulse * 0.75} />
              <circle cx="1000" cy="1420" r="320" fill="url(#siren-blue-glow)" opacity={bluePulse * 0.75} />
            </g>
          )}
        </g>
      ) : hasPhoto && effectivePhotoUrl ? (
        <g opacity={hasOpeningVideo && loopOut > 0.005 ? 1 - loopOut : 1}>
          <FullscreenPhotoStage
            photoSrc={effectivePhotoUrl}
            secondaryPhotoSrc={sceneVisual.secondaryPhotoUrl}
            photoFit={sceneVisual.photoFit}
            photoFocusX={sceneVisual.photoFocusX}
            photoFocusY={sceneVisual.photoFocusY}
            photoBoxW={sceneVisual.photoBoxW}
            photoBoxH={sceneVisual.photoBoxH}
            caption={sceneVisual.photoCaption}
            credit={sceneVisual.photoCredit}
            sceneIdx={currentSceneIdx}
            p={p}
            localT={localT}
            enterPop={enterPop}
            designStyle={designStyle}
            newsMode={isNewsMode}
          />
          {sceneVisual.overlayProp && (
            <g
              opacity={1 - loopOut}
              transform={`translate(${540 + panX * 0.35}, ${885 + panY * 0.35}) scale(${enterPop * 1.02})`}
            >
              <RichVectorSceneProp
                prop={sceneVisual.overlayProp}
                t={t}
                localT={localT}
                sceneSpan={sceneSpan}
                designStyle={designStyle}
                layers={layers}
              />
            </g>
          )}
          {isNewsMode && (
            <g pointerEvents="none">
              <circle cx="80" cy="360" r="320" fill="url(#siren-red-glow)" opacity={redPulse * 0.75} />
              <circle cx="1000" cy="1420" r="320" fill="url(#siren-blue-glow)" opacity={bluePulse * 0.75} />
            </g>
          )}
        </g>
      ) : (
        /* CASE B: KINETIC VECTOR ICON STAGE (for concepts/explanations without photo) */
        <g opacity={hasOpeningVideo && loopOut > 0.005 ? 1 - loopOut : 1}>
          {/* Dynamic Moving Backdrop (no static monotonous template) */}
          <g transform={`translate(${panX * 0.35}, ${panY * 0.35})`}>
            <rect x="-80" y="-80" width="1240" height="2080" fill={bgFill} />
            {isCinematic && (
              <rect x="-80" y="-80" width="1240" height="2080" fill="url(#style-cinematic-glow)" />
            )}
            {isKurz && (
              <rect x="-80" y="-80" width="1240" height="2080" fill="url(#style-kurzgesagt-glow)" />
            )}

            {/* Moving Spotlight Beam behind Icon */}
            <g transform={`translate(${sweepX}, 0) rotate(${currentSceneIdx % 2 === 0 ? -12 : 12}, 540, 960)`}>
              <polygon
                points="320,-100 760,-100 980,1980 100,1980"
                fill={isNewsMode ? '#EF4444' : isKurz ? '#38BDF8' : '#F2C344'}
                fillOpacity={0.075}
              />
            </g>

            {/* Kinetic Background Ghost Word */}
            <g transform={`translate(${540 + driftWordX}, 990) rotate(-6)`} opacity={0.055}>
              <text
                x="0"
                y="0"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="210"
                fontWeight="900"
                letterSpacing="10"
                className="stage-font-display"
              >
                {(sceneVisual.headlineBadge || activeScene.shortTitle).toUpperCase().slice(0, 12)}
              </text>
            </g>

            {isNewsMode ? (
              <g pointerEvents="none">
                <circle cx="140" cy="420" r="380" fill="url(#siren-red-glow)" opacity={redPulse} />
                <circle cx="940" cy="1280" r="380" fill="url(#siren-blue-glow)" opacity={bluePulse} />
                {/* Subtle animated radar/editorial horizon lines */}
                <g stroke="#94A3B8" strokeOpacity={0.14} strokeWidth="2">
                  {[0, 1, 2, 3, 4].map((idx) => {
                    const yPos = ((420 + idx * 240 + t * 28) % 1300) + 320;
                    return <line key={idx} x1="-60" y1={yPos} x2="1140" y2={yPos} />;
                  })}
                </g>
              </g>
            ) : (
              <>
                {!isKurz && (
                  <rect
                    x="-80"
                    y="-80"
                    width="1240"
                    height="2080"
                    fill="url(#arabesque-grid)"
                    opacity={isCinematic ? 0.28 : palette.darkBackdrop ? 0.42 : 0.85}
                  />
                )}
                {isManuscript && (
                  <rect width="1080" height="1920" fill="url(#studio-spotlight)" />
                )}
                <IslamicGeometricRosette
                  cx={540}
                  cy={940}
                  radius={420}
                  rotation={t * (currentSceneIdx % 2 === 0 ? 7 : -7)}
                  color={rosetteColor}
                  opacity={isCinematic ? 0.14 : isKurz ? 0.08 : 0.14}
                />
              </>
            )}

            {/* Pulsing Concentric Focus Rings around Icon */}
            <g transform="translate(540, 1005)" fill="none" pointerEvents="none">
              <circle
                r={260 + Math.sin(t * 2.5) * 16}
                stroke={isNewsMode ? '#F59E0B' : isKurz ? '#38BDF8' : '#F2C344'}
                strokeOpacity={0.18}
                strokeWidth="2.5"
                strokeDasharray="16 14"
              />
              <circle
                r={345 - Math.cos(t * 2.1) * 14}
                stroke={isNewsMode ? '#EF4444' : isKurz ? '#818CF8' : '#C2410C'}
                strokeOpacity={0.14}
                strokeWidth="2"
              />
            </g>
          </g>

          {/* Midground Floor ONLY for Manuscript non-news mode */}
          {isManuscript && !isNewsMode && (
            <g transform={`translate(${panX * 0.65}, ${panY * 0.65})`}>
              <StudioDeskSurface y={1345} t={t} withLamp={true} withWallTrim={!palette.darkBackdrop} />
            </g>
          )}

          {/* Hero Vector Icon & Secondary Accent */}
          <g transform={`translate(${panX}, ${panY})`}>
            <g
              transform={`translate(${
                sceneVisual.secondaryProp && sceneVisual.secondaryProp !== sceneVisual.heroProp
                  ? 485
                  : 540
              }, ${1005 + floatY}) scale(${enterPop * 1.24})`}
            >
              <RichVectorSceneProp
                prop={sceneVisual.heroProp}
                t={t}
                localT={localT}
                sceneSpan={sceneSpan}
                designStyle={designStyle}
                layers={layers}
              />
            </g>

            {sceneVisual.secondaryProp && sceneVisual.secondaryProp !== sceneVisual.heroProp && (
              <g transform={`translate(830, ${1180 - floatY * 0.5}) scale(${secondaryPop * 0.58})`}>
                <RichVectorSceneProp
                  prop={sceneVisual.secondaryProp}
                  t={t + 0.9}
                  localT={localT}
                  sceneSpan={sceneSpan}
                  designStyle={designStyle}
                  layers={layers}
                />
              </g>
            )}
          </g>
        </g>
      )}

      {/* Optional Reusable Entity Emblem / Flag Strip for Future Episodes */}
      {!useKineticLayout &&
        sceneVisual.entityBadges &&
        sceneVisual.entityBadges.length > 0 &&
        !sceneVisual.overlayProp && (
          <g
            opacity={1 - loopOut}
            transform={`translate(540, ${hasPhoto || hasVideo ? 1140 : 1245}) scale(${enterPop})`}
          >
            <EntityBadgesStrip
              badges={sceneVisual.entityBadges}
              localT={localT}
              sceneSpan={sceneSpan}
            />
          </g>
        )}

      {/* Bold Box-Free Point Headline (always preserved at top, slides & pops on cut) */}
      <g
        opacity={1 - loopOut}
        transform={`translate(540, ${(pointLayout.lines.length > 1 ? 298 : 318) + (isSceneOneOpening ? 0 : (1 - clamp01(enterPop)) * 18)}) scale(${enterPop})`}
        filter="url(#paper-shadow-deep)"
      >
        {pointLayout.lines.map((line, idx) => (
          <OutlinedStageText
            key={idx}
            text={line}
            x={0}
            y={
              pointLayout.fontSize * 0.32 -
              ((pointLayout.lines.length - 1) * pointLayout.fontSize * 1.08) / 2 +
              idx * pointLayout.fontSize * 1.08
            }
            fill={pointFill}
            outline="#06090F"
            outlineWidth={pointLayout.lines.length > 1 ? 14 : 17}
            fontSize={pointLayout.fontSize}
          />
        ))}
      </g>

      {/* Scene Short Title Sub-Headline (Clean Box-Free Typography with subtle stagger) */}
      <g
        transform={`translate(540, ${(pointLayout.lines.length > 1 ? 454 : 434) + (isSceneOneOpening ? 0 : (1 - clamp01(secondaryPop)) * 14)})`}
        opacity={0.96 * (isSceneOneOpening ? 1 : clamp01(secondaryPop)) * (1 - loopOut)}
        filter="url(#paper-shadow)"
      >
        {subLayout.lines.map((line, idx) => (
          <OutlinedStageText
            key={idx}
            text={line}
            x={0}
            y={idx * subLayout.lineHeight}
            fill="#FAF6EE"
            outline="#06090F"
            outlineWidth={9}
            fontSize={subLayout.fontSize}
          />
        ))}
      </g>

      {useKineticLayout && sceneVisual.kineticBeats ? (
        <g opacity={1 - loopOut}>
          <rect
            x="-80"
            y={isCenterFocus ? 480 : 1040}
            width="1240"
            height={isCenterFocus ? 1480 : 920}
            fill={isCenterFocus ? 'url(#kinetic-center-panel-scrim)' : 'url(#kinetic-lower-panel-scrim)'}
            pointerEvents="none"
          />
          <KineticBeatsStack
            beats={sceneVisual.kineticBeats}
            p={p}
            t={t}
            centerX={540}
            centerY={isCenterFocus ? 1040 : 1360}
            maxWidth={isCenterFocus ? 880 : 860}
            maxHeight={isCenterFocus ? 560 : 320}
            disableIcons={currentSceneIdx === 1}
            centerFocus={isCenterFocus}
          />
        </g>
      ) : (
        activeStatLayout &&
        (() => {
          const boxW = Math.min(880, Math.max(440, activeStatLayout.estimatedWidth + 84));
          const isMulti = activeStatLayout.lines.length > 1;
          const boxH = isMulti ? 104 : 76;
          const boxY = -boxH / 2;
          return (
            <g
              opacity={1 - loopOut}
              transform={`translate(540, ${isMulti ? 1425 : 1415}) scale(${secondaryPop})`}
              filter="url(#paper-shadow)"
            >
              <rect
                x={-boxW / 2}
                y={boxY}
                width={boxW}
                height={boxH}
                rx={isKurz ? Math.round(boxH / 2) : 12}
                fill={isNewsMode ? '#111827' : isCinematic ? '#0F172A' : isKurz ? '#0284C7' : '#FAF5E8'}
                stroke={isNewsMode ? '#EF4444' : isCinematic ? '#F2C344' : isKurz ? '#E0F2FE' : '#1C1917'}
                strokeWidth={isManuscript ? '5' : '3.5'}
              />
              {activeStatLayout.lines.map((line, idx) => {
                const totalTextH = (activeStatLayout.lines.length - 1) * activeStatLayout.lineHeight;
                const yPos = activeStatLayout.fontSize * 0.36 - totalTextH / 2 + idx * activeStatLayout.lineHeight;
                return (
                  <OutlinedStageText
                    key={idx}
                    text={line}
                    x={0}
                    y={yPos}
                    fill={isNewsMode ? '#FDE047' : isCinematic ? '#FDE68A' : isKurz ? '#FFFFFF' : '#1C1917'}
                    outline={isManuscript ? '#FAF5E8' : '#090D14'}
                    outlineWidth={0}
                    fontSize={activeStatLayout.fontSize}
                    mono={true}
                  />
                );
              })}
              {isManuscript && !hasPhoto && (
                <>
                  <BrassPin cx={-(boxW / 2 - 28)} cy={0} r={5.5} visible={layers.brassPins} />
                  <BrassPin cx={boxW / 2 - 28} cy={0} r={5.5} visible={layers.brassPins} />
                </>
              )}
            </g>
          );
        })()
      )}

      {/* End of camScale group for outgoing scene content */}
      </g>

      {/* Seamless Visual Loop Return Overlay (rendered at true 1.0x scale outside camScale) */}
      {loopOut > 0.005 && (
        <g opacity={loopOut}>
          {hasOpeningVideo ? (
            <g>
              <VideoScrimStage
                caption={openingSceneVisual.photoCaption}
                sceneIdx={1}
                localT={0}
                designStyle={designStyle}
                newsMode={isNewsMode}
              />
              {openingSceneVisual.overlayProp && (
                <g transform="translate(540, 885) scale(1.02)">
                  <RichVectorSceneProp
                    prop={openingSceneVisual.overlayProp}
                    t={openingSceneChapter.start}
                    localT={0}
                    sceneSpan={Math.max(1, openingSceneChapter.end - openingSceneChapter.start)}
                    designStyle={designStyle}
                    layers={layers}
                  />
                </g>
              )}
              {isNewsMode && (
                <g pointerEvents="none">
                  <circle cx="80" cy="360" r="320" fill="url(#siren-red-glow)" opacity={openingRedPulse * 0.75} />
                  <circle cx="1000" cy="1420" r="320" fill="url(#siren-blue-glow)" opacity={openingBluePulse * 0.75} />
                </g>
              )}
            </g>
          ) : hasOpeningPhoto && openingPhotoUrl ? (
            <g>
              <FullscreenPhotoStage
                photoSrc={openingPhotoUrl}
                secondaryPhotoSrc={openingSceneVisual.secondaryPhotoUrl}
                photoFit={openingSceneVisual.photoFit}
                photoFocusX={openingSceneVisual.photoFocusX}
                photoFocusY={openingSceneVisual.photoFocusY}
                photoBoxW={openingSceneVisual.photoBoxW}
                photoBoxH={openingSceneVisual.photoBoxH}
                caption={openingSceneVisual.photoCaption}
                credit={openingSceneVisual.photoCredit}
                sceneIdx={1}
                p={0}
                localT={0}
                enterPop={1}
                designStyle={designStyle}
                newsMode={isNewsMode}
              />
              {openingSceneVisual.overlayProp && (
                <g transform="translate(540, 885) scale(1.02)">
                  <RichVectorSceneProp
                    prop={openingSceneVisual.overlayProp}
                    t={openingSceneChapter.start}
                    localT={0}
                    sceneSpan={Math.max(1, openingSceneChapter.end - openingSceneChapter.start)}
                    designStyle={designStyle}
                    layers={layers}
                  />
                </g>
              )}
              {isNewsMode && (
                <g pointerEvents="none">
                  <circle cx="80" cy="360" r="320" fill="url(#siren-red-glow)" opacity={openingRedPulse * 0.75} />
                  <circle cx="1000" cy="1420" r="320" fill="url(#siren-blue-glow)" opacity={openingBluePulse * 0.75} />
                </g>
              )}
            </g>
          ) : (
            <g>
              <rect x="-80" y="-80" width="1240" height="2080" fill={bgFill} />
              <g transform="translate(540, 1005) scale(1.24)">
                <RichVectorSceneProp
                  prop={openingSceneVisual.heroProp}
                  t={openingSceneChapter.start}
                  localT={0}
                  sceneSpan={Math.max(1, openingSceneChapter.end - openingSceneChapter.start)}
                  designStyle={designStyle}
                  layers={layers}
                />
              </g>
            </g>
          )}

          {(() => {
            const useOpeningKinetic =
              isKineticEpisode &&
              Boolean(openingSceneVisual.kineticBeats && openingSceneVisual.kineticBeats.length > 0);
            return (
              <>
                {!useOpeningKinetic &&
                  openingSceneVisual.entityBadges &&
                  openingSceneVisual.entityBadges.length > 0 &&
                  !openingSceneVisual.overlayProp && (
                    <g transform={`translate(540, ${hasOpeningPhoto || hasOpeningVideo ? 1140 : 1245})`}>
                      <EntityBadgesStrip
                        badges={openingSceneVisual.entityBadges}
                        localT={0}
                        sceneSpan={Math.max(1, openingSceneChapter.end - openingSceneChapter.start)}
                      />
                    </g>
                  )}

                <g
                  transform={`translate(540, ${openingPointLayout.lines.length > 1 ? 298 : 318})`}
                  filter="url(#paper-shadow-deep)"
                >
                  {openingPointLayout.lines.map((line, idx) => (
                    <OutlinedStageText
                      key={idx}
                      text={line}
                      x={0}
                      y={
                        openingPointLayout.fontSize * 0.32 -
                        ((openingPointLayout.lines.length - 1) * openingPointLayout.fontSize * 1.08) / 2 +
                        idx * openingPointLayout.fontSize * 1.08
                      }
                      fill={openingPointFill}
                      outline="#06090F"
                      outlineWidth={openingPointLayout.lines.length > 1 ? 14 : 17}
                      fontSize={openingPointLayout.fontSize}
                    />
                  ))}
                </g>

                <g
                  transform={`translate(540, ${openingPointLayout.lines.length > 1 ? 454 : 434})`}
                  opacity={0.96}
                  filter="url(#paper-shadow)"
                >
                  {openingSubLayout.lines.map((line, idx) => (
                    <OutlinedStageText
                      key={idx}
                      text={line}
                      x={0}
                      y={idx * openingSubLayout.lineHeight}
                      fill="#FAF6EE"
                      outline="#06090F"
                      outlineWidth={9}
                      fontSize={openingSubLayout.fontSize}
                    />
                  ))}
                </g>

                {useOpeningKinetic && openingSceneVisual.kineticBeats ? (
                  <g>
                    <rect
                      x="-80"
                      y={isOpeningCenterFocus ? 480 : 1040}
                      width="1240"
                      height={isOpeningCenterFocus ? 1480 : 920}
                      fill={isOpeningCenterFocus ? 'url(#kinetic-center-panel-scrim)' : 'url(#kinetic-lower-panel-scrim)'}
                      pointerEvents="none"
                    />
                    <KineticBeatsStack
                      beats={openingSceneVisual.kineticBeats}
                      p={0}
                      t={openingSceneChapter.start}
                      centerX={540}
                      centerY={isOpeningCenterFocus ? 1040 : 1360}
                      maxWidth={isOpeningCenterFocus ? 880 : 860}
                      maxHeight={isOpeningCenterFocus ? 560 : 320}
                      disableIcons={true}
                      centerFocus={isOpeningCenterFocus}
                    />
                  </g>
                ) : (
                  openingStatLayout &&
                  (() => {
                    const boxW = Math.min(880, Math.max(440, openingStatLayout.estimatedWidth + 84));
                    const isMulti = openingStatLayout.lines.length > 1;
                    const boxH = isMulti ? 104 : 76;
                    const boxY = -boxH / 2;
                    return (
                      <g transform={`translate(540, ${isMulti ? 1425 : 1415})`} filter="url(#paper-shadow)">
                        <rect
                          x={-boxW / 2}
                          y={boxY}
                          width={boxW}
                          height={boxH}
                          rx={isKurz ? Math.round(boxH / 2) : 12}
                          fill={isNewsMode ? '#111827' : isCinematic ? '#0F172A' : isKurz ? '#0284C7' : '#FAF5E8'}
                          stroke={isNewsMode ? '#EF4444' : isCinematic ? '#F2C344' : isKurz ? '#E0F2FE' : '#1C1917'}
                          strokeWidth={isManuscript ? '5' : '3.5'}
                        />
                        {openingStatLayout.lines.map((line, idx) => {
                          const totalTextH = (openingStatLayout.lines.length - 1) * openingStatLayout.lineHeight;
                          const yPos =
                            openingStatLayout.fontSize * 0.36 - totalTextH / 2 + idx * openingStatLayout.lineHeight;
                          return (
                            <OutlinedStageText
                              key={idx}
                              text={line}
                              x={0}
                              y={yPos}
                              fill={isNewsMode ? '#FDE047' : isCinematic ? '#FDE68A' : isKurz ? '#FFFFFF' : '#1C1917'}
                              outline={isManuscript ? '#FAF5E8' : '#090D14'}
                              outlineWidth={0}
                              fontSize={openingStatLayout.fontSize}
                              mono={true}
                            />
                          );
                        })}
                      </g>
                    );
                  })()
                )}
              </>
            );
          })()}
        </g>
      )}

      {/* Fixed Top Account Masthead Ribbon: News AiStory (never zoomed by camScale) */}
      <g transform="translate(540, 142)" filter="url(#paper-shadow)">
        <rect
          x="-210"
          y="-26"
          width="420"
          height="52"
          rx="10"
          fill={isNewsMode ? '#991B1B' : '#111827'}
          stroke="#FAF6EE"
          strokeWidth="3"
        />
        <circle
          cx="-168"
          cy="0"
          r="7.5"
          fill="#FACC15"
          opacity={0.55 + 0.45 * Math.sin(effectiveClockT * 8)}
        />
        <text
          x="12"
          y="8"
          textAnchor="middle"
          fill="#FAF6EE"
          fontSize="23"
          fontWeight="800"
          letterSpacing="2.4"
          className="stage-font-mono"
        >
          NEWS AISTORY
        </text>
      </g>

      {/* Optional Footer News Source Attribution (safely above Shorts/Reels bottom caption UI) */}
      {sourceFooter && sourceFooter.trim() && (
        <g transform="translate(540, 1545)">
          <OutlinedStageText
            text={sourceFooter.trim()}
            x={0}
            y={0}
            fill="#E2E8F0"
            outline="#05080E"
            outlineWidth={4}
            fontSize={20}
            mono={true}
          />
        </g>
      )}

      {/* Foreground Floating Particles / Embers blended smoothly to Scene 1 opening state on loop */}
      {loopOut < 0.995 && (
        <g
          transform={`translate(${panX * 1.25}, ${panY * 1.25})`}
          opacity={(hasPhoto || hasVideo ? 0.35 : 0.85) * (1 - loopOut)}
        >
          <FloatingDustMotes
            t={t}
            count={hasPhoto || hasVideo ? 8 : 16}
            color={isNewsMode ? '#FCA5A5' : isCinematic ? '#F2C344' : isKurz ? '#7DD3FC' : '#FAF6EE'}
          />
        </g>
      )}
      {loopOut > 0.005 && (
        <g
          transform="translate(0, 17.5)"
          opacity={(hasOpeningPhoto || hasOpeningVideo ? 0.35 : 0.85) * loopOut}
        >
          <FloatingDustMotes
            t={openingSceneChapter.start}
            count={hasOpeningPhoto || hasOpeningVideo ? 8 : 16}
            color={isNewsMode ? '#FCA5A5' : isCinematic ? '#F2C344' : isKurz ? '#7DD3FC' : '#FAF6EE'}
          />
        </g>
      )}
    </g>
  );
}
