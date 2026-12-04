'use client';

import React from 'react';
import { progressIn, springPop } from '@/lib/timeline';

export function SvgDefs() {
  return (
    <defs>
      {/* Tactile Craft Paper Fiber Grain */}
      <filter id="paper-grain" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="4" seed="7" result="noise" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.28
                  0 0 0 0 0.21
                  0 0 0 0 0.13
                  0 0 0 0.095 0"
          in="noise"
          result="coloredNoise"
        />
      </filter>

      {/* Subtle Scissors-Cut / Torn Paper Edge Displacement */}
      <filter id="torn-paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="12" result="dispNoise" />
        <feDisplacementMap in="SourceGraphic" in2="dispNoise" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>

      <filter id="torn-paper-subtle" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5" result="dispNoise" />
        <feDisplacementMap in="SourceGraphic" in2="dispNoise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
      </filter>

      {/* Cardstock Drop Shadow */}
      <filter id="paper-shadow" x="-18%" y="-18%" width="142%" height="145%">
        <feDropShadow dx="3" dy="6" stdDeviation="2.8" floodColor="#18110A" floodOpacity="0.28" />
      </filter>

      <filter id="paper-shadow-soft" x="-20%" y="-20%" width="145%" height="145%">
        <feDropShadow dx="2" dy="4" stdDeviation="4.5" floodColor="#18110A" floodOpacity="0.18" />
      </filter>

      {/* Warm Kraft / Parchment Gradient + Studio Desk Spotlight */}
      <linearGradient id="parchment-bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E9DCBE" />
        <stop offset="50%" stopColor="#DBC7A1" />
        <stop offset="100%" stopColor="#C8B084" />
      </linearGradient>

      <radialGradient id="studio-spotlight" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stopColor="#FFF8E6" stopOpacity="0.24" />
        <stop offset="65%" stopColor="#FFF8E6" stopOpacity="0" />
        <stop offset="100%" stopColor="#2A1D0E" stopOpacity="0.16" />
      </radialGradient>

      {/* Stormy Sky */}
      <linearGradient id="storm-bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#322920" />
        <stop offset="60%" stopColor="#4A3C2E" />
        <stop offset="100%" stopColor="#5F4D3B" />
      </linearGradient>

      {/* Earth Ocean Radial */}
      <radialGradient id="earth-ocean" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#3B93DB" />
        <stop offset="70%" stopColor="#246AA8" />
        <stop offset="100%" stopColor="#164370" />
      </radialGradient>

      {/* Red Gingham Tablecloth Pattern */}
      <pattern id="gingham-red" width="44" height="44" patternUnits="userSpaceOnUse">
        <rect width="44" height="44" fill="#FAF5EA" />
        <rect x="0" y="0" width="22" height="44" fill="#CA3B32" fillOpacity="0.46" />
        <rect x="0" y="0" width="44" height="22" fill="#CA3B32" fillOpacity="0.46" />
      </pattern>

      {/* Wood Frame Gradient */}
      <linearGradient id="wood-frame" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9A663B" />
        <stop offset="50%" stopColor="#82522C" />
        <stop offset="100%" stopColor="#693F1F" />
      </linearGradient>

      {/* Wood Plank Grain Pattern */}
      <pattern id="wood-grain" width="160" height="48" patternUnits="userSpaceOnUse">
        <rect width="160" height="48" fill="#7D4C29" />
        <path d="M 0 12 Q 40 8 80 13 T 160 11" fill="none" stroke="#62381B" strokeWidth="2.2" opacity="0.55" />
        <path d="M 0 28 Q 55 33 110 26 T 160 29" fill="none" stroke="#96613A" strokeWidth="1.6" opacity="0.4" />
        <path d="M 0 41 Q 35 38 75 43 T 160 40" fill="none" stroke="#573116" strokeWidth="1.8" opacity="0.45" />
      </pattern>

      {/* Subtle Islamic Geometric Parchment Lattice */}
      <pattern id="arabesque-grid" width="120" height="120" patternUnits="userSpaceOnUse">
        <rect width="120" height="120" fill="none" />
        <polygon points="60,10 110,60 60,110 10,60" fill="none" stroke="#9B7B4B" strokeWidth="1.2" opacity="0.14" />
        <rect x="24" y="24" width="72" height="72" fill="none" stroke="#9B7B4B" strokeWidth="1.2" opacity="0.12" />
        <circle cx="60" cy="60" r="10" fill="none" stroke="#9B7B4B" strokeWidth="1.1" opacity="0.14" />
      </pattern>

      {/* Wood Frame & Desk Gradients */}
      <linearGradient id="wood-frame" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9A663B" />
        <stop offset="50%" stopColor="#82522C" />
        <stop offset="100%" stopColor="#5E371A" />
      </linearGradient>

      <linearGradient id="desk-top-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#9A6339" />
        <stop offset="35%" stopColor="#824E29" />
        <stop offset="100%" stopColor="#5C3419" />
      </linearGradient>

      {/* Metallic Gold & Brass 3D Gradients */}
      <linearGradient id="gold-3d" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stopColor="#FFF0A8" />
        <stop offset="28%" stopColor="#F2C344" />
        <stop offset="68%" stopColor="#C98A1A" />
        <stop offset="100%" stopColor="#8D5A0B" />
      </linearGradient>

      <linearGradient id="brass-metal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F7DC88" />
        <stop offset="45%" stopColor="#D4A033" />
        <stop offset="100%" stopColor="#7C5410" />
      </linearGradient>

      <linearGradient id="steel-blade" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5F7FA" />
        <stop offset="50%" stopColor="#C9D0D8" />
        <stop offset="100%" stopColor="#8A929B" />
      </linearGradient>

      {/* Stitched Leather Wallet Gradients */}
      <linearGradient id="leather-rich" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#744729" />
        <stop offset="55%" stopColor="#58341C" />
        <stop offset="100%" stopColor="#3B2110" />
      </linearGradient>

      {/* Terracotta Clay Glaze */}
      <radialGradient id="terracotta-glaze" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#E48D69" />
        <stop offset="52%" stopColor="#C4623F" />
        <stop offset="100%" stopColor="#7D321B" />
      </radialGradient>

      {/* Emerald Shield & Crimson Seal */}
      <linearGradient id="emerald-jade" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#6DB665" />
        <stop offset="55%" stopColor="#438340" />
        <stop offset="100%" stopColor="#265225" />
      </linearGradient>

      <linearGradient id="crimson-wax" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EA5B50" />
        <stop offset="55%" stopColor="#C8382E" />
        <stop offset="100%" stopColor="#861D17" />
      </linearGradient>

      {/* Andalusian Sky & Night Dome Sky */}
      <linearGradient id="sky-cordoba" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#78B4C6" />
        <stop offset="55%" stopColor="#B8DCE2" />
        <stop offset="100%" stopColor="#F2E4C8" />
      </linearGradient>

      <linearGradient id="blueprint-sky" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#14283B" />
        <stop offset="60%" stopColor="#1E3B54" />
        <stop offset="100%" stopColor="#112233" />
      </linearGradient>

      {/* Stone Tower & Chalkboard */}
      <linearGradient id="stone-masonry" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#E0C494" />
        <stop offset="50%" stopColor="#C8A570" />
        <stop offset="100%" stopColor="#9C7B4B" />
      </linearGradient>

      <linearGradient id="chalkboard-slate" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#335843" />
        <stop offset="55%" stopColor="#264533" />
        <stop offset="100%" stopColor="#193023" />
      </linearGradient>

      {/* Smartphone Glass Glare */}
      <linearGradient id="glass-glare" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
        <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.06" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>

      {/* Volumetric Lamp & Candle Glow */}
      <linearGradient id="lamp-cone" x1="0%" y1="0%" x2="100%" y2="80%">
        <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.62" />
        <stop offset="55%" stopColor="#FCE8A4" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#FCE8A4" stopOpacity="0.02" />
      </linearGradient>

      <linearGradient id="overhead-beam" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#FFF8DE" stopOpacity="0.52" />
        <stop offset="60%" stopColor="#FCE6A2" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#FCE6A2" stopOpacity="0" />
      </linearGradient>

      <radialGradient id="candle-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF2A6" stopOpacity="0.88" />
        <stop offset="40%" stopColor="#F5B335" stopOpacity="0.36" />
        <stop offset="100%" stopColor="#F5B335" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="gold-aura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF2AD" stopOpacity="0.72" />
        <stop offset="55%" stopColor="#EAB844" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#EAB844" stopOpacity="0" />
      </radialGradient>

      {/* Deep Layered Cardstock Shadow */}
      <filter id="paper-shadow-deep" x="-22%" y="-22%" width="150%" height="155%">
        <feDropShadow dx="5" dy="10" stdDeviation="5.5" floodColor="#140D07" floodOpacity="0.36" />
      </filter>

      {/* Soft Warm Glow */}
      <filter id="soft-glow" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

export function BrassPin({
  cx,
  cy,
  r = 5.5,
  visible = true,
}: {
  cx: number;
  cy: number;
  r?: number;
  visible?: boolean;
}) {
  if (!visible) return null;
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx={0.9} cy={1.4} r={r} fill="#231606" opacity={0.38} />
      <circle cx={0} cy={0} r={r} fill="#D6A438" stroke="#7E5710" strokeWidth={1} />
      <circle cx={-r * 0.24} cy={-r * 0.24} r={r * 0.36} fill="#FAE08C" opacity={0.85} />
      <line
        x1={-r * 0.56}
        y1={0}
        x2={r * 0.56}
        y2={0}
        stroke="#6E4909"
        strokeWidth={1.2}
        strokeLinecap="round"
      />
    </g>
  );
}

const CUTOUT_PALETTE = [
  { bg: '#FAF5E8', text: '#1C1815' },
  { bg: '#D1463B', text: '#FAF6EE' },
  { bg: '#2B7D88', text: '#FAF6EE' },
  { bg: '#EAB844', text: '#1C1815' },
  { bg: '#578854', text: '#FAF6EE' },
  { bg: '#37404E', text: '#FAF6EE' },
];

export function OutlinedStageText({
  text,
  x,
  y,
  fill = '#FAF6EE',
  outline = '#1A130D',
  outlineWidth = 7,
  fontSize = 28,
  textAnchor = 'middle',
  mono = false,
}: {
  text: string;
  x: number;
  y: number;
  fill?: string;
  outline?: string;
  outlineWidth?: number;
  fontSize?: number;
  textAnchor?: 'start' | 'middle' | 'end';
  mono?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={textAnchor}
      fill={fill}
      stroke={outline}
      strokeWidth={outlineWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
      paintOrder="stroke"
      fontSize={fontSize}
      fontWeight={800}
      className={mono ? 'stage-font-mono' : 'stage-font-display'}
    >
      {text}
    </text>
  );
}

export function CutoutTextWord({
  text,
  cx,
  cy,
  t,
  startTime,
  stagger = 0.055,
  letterWidth = 54,
  letterHeight = 68,
  fontSize = 44,
  gap = 6,
  seed = 1,
  boil = 0,
  highlightColors,
}: {
  text: string;
  cx: number;
  cy: number;
  t: number;
  startTime: number;
  stagger?: number;
  letterWidth?: number;
  letterHeight?: number;
  fontSize?: number;
  gap?: number;
  seed?: number;
  boil?: number;
  highlightColors?: { bg: string; text: string }[];
}) {
  const chars = text.split('');
  const totalWidth = chars.length * letterWidth + (chars.length - 1) * gap;
  const startX = cx - totalWidth / 2 + letterWidth / 2;

  return (
    <g filter="url(#paper-shadow)">
      {chars.map((char, i) => {
        if (char === ' ') return null;
        const p = progressIn(t, startTime + i * stagger, startTime + i * stagger + 0.36);
        const scale = springPop(p, 5.4, 13.5);
        if (scale <= 0.01) return null;

        const palette = highlightColors || CUTOUT_PALETTE;
        const colorPair = palette[(i + seed * 3) % palette.length];
        const baseRot = (((i * 7 + seed * 5) % 11) - 5) * 1.1;
        const boilRot = boil ? (((boil + i * 3) % 3) - 1) * 0.75 : 0;
        const x = startX + i * (letterWidth + gap);
        const yJitter = (((i * 11 + seed) % 7) - 3) * 1.25;
        const dropOffset = (1 - Math.min(1, p * 2.0)) * -34;

        return (
          <g
            key={`${char}-${i}`}
            transform={`translate(${x}, ${cy + yJitter + dropOffset}) rotate(${baseRot + boilRot}) scale(${scale})`}
          >
            <rect
              x={-letterWidth / 2}
              y={-letterHeight / 2}
              width={letterWidth}
              height={letterHeight}
              rx={2}
              fill={colorPair.bg}
              stroke="#FAF6EE"
              strokeWidth={1.6}
            />
            <polygon
              points={`${letterWidth / 2 - 9},${letterHeight / 2} ${letterWidth / 2},${letterHeight / 2 - 9} ${letterWidth / 2},${letterHeight / 2}`}
              fill="#000000"
              opacity={0.14}
            />
            <text
              x={0}
              y={fontSize * 0.35}
              textAnchor="middle"
              fill={colorPair.text}
              fontSize={fontSize}
              fontWeight={800}
              className="stage-font-display"
            >
              {char}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export function PaperChicken({
  x,
  y,
  scale = 1,
  squashX = 1,
  squashY = 1,
  flipX = false,
  headTilt = 0,
  wingAngle = 0,
  tailLag = 0,
  combWobble = 0,
  beakOpen = 0,
  bobY = 0,
  blink = false,
  showPins = true,
  showBorder = true,
  silhouetteOnly = false,
  silhouetteFill = '#1F1711',
}: {
  x: number;
  y: number;
  scale?: number;
  squashX?: number;
  squashY?: number;
  flipX?: boolean;
  headTilt?: number;
  wingAngle?: number;
  tailLag?: number;
  combWobble?: number;
  beakOpen?: number;
  bobY?: number;
  blink?: boolean;
  showPins?: boolean;
  showBorder?: boolean;
  silhouetteOnly?: boolean;
  silhouetteFill?: string;
}) {
  const sx = (flipX ? -scale : scale) * squashX;
  const sy = scale * squashY;
  const borderColor = showBorder && !silhouetteOnly ? '#F6F0E4' : 'none';
  const borderWidth = showBorder && !silhouetteOnly ? 10 : 0;

  return (
    <g
      transform={`translate(${x}, ${y + bobY}) scale(${sx}, ${sy})`}
      filter={silhouetteOnly ? undefined : 'url(#paper-shadow)'}
    >
      {/* White Torn-Paper Cutout Silhouette Backing */}
      {showBorder && !silhouetteOnly && (
        <g stroke={borderColor} strokeWidth={borderWidth} strokeLinejoin="round" fill={borderColor}>
          <path d="M -56 -18 C -60 28, -26 56, 26 51 C 62 47, 84 15, 77 -22 C 71 -56, 42 -78, 12 -74 C -10 -70, -24 -42, -56 -18 Z" />
          <g transform={`translate(-46, 2) rotate(${tailLag})`}>
            <path d="M 0 -12 L -56 -52 L -36 -14 L -64 4 L -26 14 L -50 34 L 2 18 Z" />
          </g>
          <g transform={`translate(28, -56) rotate(${headTilt})`}>
            <path d="M -20 16 C -26 -22, -16 -54, 9 -56 C 32 -58, 39 -30, 33 12 Z" />
            <path d="M -6 -54 C -10 -70, 5 -74, 9 -60 C 13 -76, 28 -71, 25 -53 C 36 -61, 42 -45, 29 -36 Z" />
            <polygon points="30,-42 56,-34 30,-24" />
          </g>
          <line x1="-10" y1="45" x2="-18" y2="92" strokeWidth={13} strokeLinecap="round" />
          <line x1="20" y1="45" x2="18" y2="92" strokeWidth={13} strokeLinecap="round" />
        </g>
      )}

      {/* Articulated Legs */}
      <g stroke={silhouetteOnly ? silhouetteFill : '#D99B26'} strokeWidth={5.5} strokeLinecap="round" fill="none">
        <line x1="-10" y1="45" x2="-18" y2="88" />
        <line x1="-18" y1="88" x2="-34" y2="92" />
        <line x1="-18" y1="88" x2="-5" y2="94" />
        <line x1="20" y1="45" x2="18" y2="88" />
        <line x1="18" y1="88" x2="4" y2="94" />
        <line x1="18" y1="88" x2="34" y2="92" />
      </g>

      {/* Secondary-Motion Tail Feathers */}
      <g transform={`translate(-46, 2) rotate(${tailLag})`}>
        <path
          d="M 0 -12 L -56 -52 L -36 -14 L -64 4 L -26 14 L -50 34 L 2 18 Z"
          fill={silhouetteOnly ? silhouetteFill : '#2C4A3B'}
        />
        {!silhouetteOnly && (
          <>
            <path d="M 0 -4 L -46 -30 L -26 -4 L -48 12 L -6 18 Z" fill="#6E2E1C" />
            <path d="M 2 2 L -30 -12 L -16 4 L -32 16 Z" fill="#9D4A27" opacity={0.85} />
          </>
        )}
      </g>

      {/* Main Body */}
      <path
        d="M -56 -18 C -60 28, -26 56, 26 51 C 62 47, 84 15, 77 -22 C 71 -56, 42 -78, 12 -74 C -10 -70, -24 -42, -56 -18 Z"
        fill={silhouetteOnly ? silhouetteFill : '#9B4227'}
      />

      {/* Warm Breast & Scalloped Plumage Highlights */}
      {!silhouetteOnly && (
        <>
          <path
            d="M 10 47 C 49 45, 73 16, 69 -18 C 53 -12, 32 9, 10 47 Z"
            fill="#BF5F36"
            opacity={0.82}
          />
          <path
            d="M -28 24 Q -14 34 0 24 Q 14 34 28 24"
            fill="none"
            stroke="#7B311B"
            strokeWidth={2.5}
            strokeLinecap="round"
            opacity={0.55}
          />
          <circle cx="48" cy="10" r="3" fill="#DCA06B" opacity={0.55} />
          <circle cx="56" cy="-4" r="2.5" fill="#DCA06B" opacity={0.55} />
          <circle cx="40" cy="24" r="2.8" fill="#DCA06B" opacity={0.55} />
        </>
      )}

      {/* Articulated Head & Neck */}
      <g transform={`translate(28, -56) rotate(${headTilt})`}>
        {/* Secondary-Motion Comb */}
        <g transform={`rotate(${combWobble} 8 -48)`}>
          <path
            d="M -6 -52 C -10 -69, 4 -73, 8 -58 C 12 -75, 27 -70, 24 -52 C 35 -60, 41 -45, 28 -36 Z"
            fill={silhouetteOnly ? silhouetteFill : '#C83B32'}
          />
        </g>

        {/* Neck + Scalloped Collar */}
        <path
          d="M -18 15 C -24 -22, -16 -52, 8 -54 C 30 -56, 38 -30, 32 10 Q 18 22 6 12 Q -6 22 -18 15 Z"
          fill={silhouetteOnly ? silhouetteFill : '#AC4D2D'}
        />

        {/* Upper & Lower Beak */}
        <polygon
          points={`29,-40 55,-${34 + beakOpen * 0.4} 29,-29`}
          fill={silhouetteOnly ? silhouetteFill : '#EAB43B'}
        />
        <polygon
          points={`29,-29 51,-${26 - beakOpen * 0.72} 28,-22`}
          fill={silhouetteOnly ? silhouetteFill : '#C78D1E'}
        />

        {/* Wattle */}
        <path
          d="M 24 -22 C 33 -18, 35 -4, 24 -3 C 16 -3, 18 -16, 24 -22 Z"
          fill={silhouetteOnly ? silhouetteFill : '#C83B32'}
        />

        {/* Expressive Blinking Eye */}
        {!silhouetteOnly && (
          <>
            <circle cx={14} cy={-37} r={6.2} fill="#F9F5EB" />
            {blink ? (
              <line x1={8} y1={-37} x2={20} y2={-37} stroke="#4D2415" strokeWidth={2.5} strokeLinecap="round" />
            ) : (
              <>
                <circle cx={15.5} cy={-37} r={3.3} fill="#1E1814" />
                <circle cx={16.7} cy={-38.3} r={1.2} fill="#FFFFFF" />
              </>
            )}
          </>
        )}
        {!silhouetteOnly && <BrassPin cx={2} cy={4} r={4.6} visible={showPins} />}
      </g>

      {/* Articulated Feathered Wing */}
      <g transform={`translate(-8, -6) rotate(${wingAngle})`}>
        <path
          d="M -14 -14 C 18 -20, 42 -2, 36 22 C 22 33, -9 31, -25 14 C -31 4, -25 -10, -14 -14 Z"
          fill={silhouetteOnly ? silhouetteFill : '#CC7640'}
        />
        {!silhouetteOnly && (
          <>
            <path d="M 10 21 L 29 25 M 4 14 L 26 16 M -2 7 L 19 8" stroke="#9B4227" strokeWidth={2.6} strokeLinecap="round" />
            <path d="M -12 -6 C 8 -10, 22 0, 20 12" fill="none" stroke="#E2955B" strokeWidth={2} strokeLinecap="round" opacity={0.7} />
          </>
        )}
        {!silhouetteOnly && <BrassPin cx={2} cy={-2} r={5} visible={showPins} />}
      </g>

      {!silhouetteOnly && <BrassPin cx={8} cy={38} r={4.6} visible={showPins} />}
    </g>
  );
}

export function PaperTRex({
  x,
  y,
  scale = 1,
  squashX = 1,
  squashY = 1,
  flipX = false,
  jawOpen = 8,
  armAngle = 0,
  tailSway = 0,
  blink = false,
  extinct = 0,
  showPins = true,
  showBorder = true,
  silhouetteOnly = false,
  silhouetteFill = '#1F1711',
}: {
  x: number;
  y: number;
  scale?: number;
  squashX?: number;
  squashY?: number;
  flipX?: boolean;
  jawOpen?: number;
  armAngle?: number;
  tailSway?: number;
  blink?: boolean;
  extinct?: number;
  showPins?: boolean;
  showBorder?: boolean;
  silhouetteOnly?: boolean;
  silhouetteFill?: string;
}) {
  const sx = (flipX ? -scale : scale) * squashX;
  const sy = scale * squashY;
  const bodyColor = silhouetteOnly ? silhouetteFill : extinct > 0.5 ? '#757068' : '#4C7C37';
  const stripeColor = silhouetteOnly ? silhouetteFill : extinct > 0.5 ? '#59554F' : '#2C4F1F';
  const bellyColor = silhouetteOnly ? silhouetteFill : extinct > 0.5 ? '#8E887E' : '#96B868';
  const borderColor = showBorder && !silhouetteOnly ? '#F6F0E4' : 'none';

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${sx}, ${sy})`}
      filter={silhouetteOnly ? undefined : 'url(#paper-shadow)'}
    >
      {/* White Cutout Backing */}
      {showBorder && !silhouetteOnly && (
        <g stroke={borderColor} strokeWidth={12} strokeLinejoin="round" fill={borderColor}>
          <path d="M -212 -45 C -140 -20, -90 -55, -20 -75 C 35 -90, 55 -115, 72 -132 L 150 -134 C 170 -134, 178 -112, 166 -96 L 95 -90 C 85 -55, 72 5, 40 35 C 12 60, -45 60, -95 35 C -145 12, -185 -15, -212 -45 Z" />
          <path d="M -40 32 L -56 110 L -25 110 L -15 45 Z" />
          <path d="M 10 30 L 8 110 L 38 110 L 36 38 Z" />
        </g>
      )}

      {/* Back leg */}
      <path d="M -45 25 L -62 110 L -32 110 L -22 42 Z" fill={stripeColor} />
      {!silhouetteOnly && <BrassPin cx={-32} cy={42} r={5} visible={showPins} />}

      {/* Articulated Tail + Torso + Head */}
      <g transform={`rotate(${tailSway * 0.25})`}>
        <path
          d="M -212 -45 C -140 -20, -90 -55, -20 -75 C 35 -90, 55 -115, 72 -132 L 150 -134 C 170 -134, 178 -112, 166 -96 L 94 -90 C 85 -45, 72 5, 40 35 C 12 60, -45 60, -95 35 C -145 12, -185 -15, -212 -45 Z"
          fill={bodyColor}
        />

        {/* Inner mouth & red tongue when jaw opens */}
        {!silhouetteOnly && jawOpen > 4 && (
          <path d="M 92 -92 L 152 -94 L 136 -74 L 90 -80 Z" fill="#8C261F" />
        )}

        {/* Belly & Dorsal Stripes */}
        {!silhouetteOnly && (
          <>
            <path
              d="M 45 28 C 68 8, 82 -35, 86 -72 L 64 -68 C 58 -25, 42 5, 18 28 Z"
              fill={bellyColor}
            />
            <path d="M -125 -32 L -115 -14 L -102 -36 Z" fill={stripeColor} />
            <path d="M -92 -48 L -82 -26 L -66 -54 Z" fill={stripeColor} />
            <path d="M -55 -62 L -44 -36 L -26 -68 Z" fill={stripeColor} />
            <path d="M -15 -74 L -4 -46 L 14 -76 Z" fill={stripeColor} />
            <circle cx="-18" cy="-16" r="6" fill={stripeColor} opacity={0.35} />
            <circle cx="-46" cy="-8" r="8" fill={stripeColor} opacity={0.35} />
            <circle cx="8" cy="-32" r="5" fill={stripeColor} opacity={0.35} />
          </>
        )}

        {/* Upper Teeth */}
        <g fill={silhouetteOnly ? silhouetteFill : '#FAF6EE'}>
          {[100, 114, 128, 142, 155].map((tx, idx) => (
            <polygon key={idx} points={`${tx},-94 ${tx + 6},-77 ${tx + 12},-95`} />
          ))}
        </g>

        {/* Hinged Lower Jaw + Tongue */}
        <g transform={`translate(90, -82) rotate(${jawOpen})`}>
          {!silhouetteOnly && (
            <path d="M 8 -2 Q 32 -14 52 -4 L 46 4 L 6 4 Z" fill="#C93B32" />
          )}
          <path d="M -8 -6 L 68 -2 C 74 10, 60 18, 45 18 L -10 14 Z" fill={bodyColor} />
          <g fill={silhouetteOnly ? silhouetteFill : '#FAF6EE'}>
            {[8, 22, 36, 50].map((tx, idx) => (
              <polygon key={idx} points={`${tx},-3 ${tx + 5},-14 ${tx + 10},-3`} />
            ))}
          </g>
          {!silhouetteOnly && <BrassPin cx={2} cy={4} r={5.5} visible={showPins} />}
        </g>

        {/* Eye */}
        {!silhouetteOnly && (
          <>
            <circle cx={98} cy={-114} r={9.5} fill="#F4D35E" />
            {blink ? (
              <line x1={89} y1={-114} x2={107} y2={-114} stroke="#2C4F1F" strokeWidth={3.5} />
            ) : (
              <ellipse cx={100} cy={-114} rx={2.6} ry={6.5} fill="#1C1917" />
            )}
          </>
        )}
      </g>

      {/* Tiny T-Rex Arm */}
      <g transform={`translate(56, -24) rotate(${armAngle})`}>
        <path d="M -4 -5 L 26 2 L 32 14 L 22 16 L 18 8 L -6 4 Z" fill={stripeColor} />
        {!silhouetteOnly && <BrassPin cx={0} cy={0} r={4.5} visible={showPins} />}
      </g>

      {/* Front Leg */}
      <path d="M 5 26 L 2 110 L 34 110 L 32 34 Z" fill={bodyColor} />
      {!silhouetteOnly && <BrassPin cx={18} cy={36} r={5.5} visible={showPins} />}
    </g>
  );
}

export function PaperTriceratops({
  x,
  y,
  scale = 1,
  headBob = 0,
  extinct = 0,
  showPins = true,
  showBorder = true,
}: {
  x: number;
  y: number;
  scale?: number;
  headBob?: number;
  extinct?: number;
  showPins?: boolean;
  showBorder?: boolean;
}) {
  const body = extinct > 0.5 ? '#7A746C' : '#BF6A34';
  const frill = extinct > 0.5 ? '#8D877E' : '#DF9155';
  const dark = extinct > 0.5 ? '#5E5952' : '#8F481E';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#paper-shadow)">
      {showBorder && (
        <g stroke="#F6F0E4" strokeWidth={10} strokeLinejoin="round" fill="#F6F0E4">
          <path d="M -112 15 C -85 -30, -15 -45, 35 -25 L 55 -55 C 75 -55, 88 -25, 78 5 L 112 18 L 106 38 L 42 36 L 34 72 L 10 72 L 12 38 L -55 38 L -62 72 L -84 72 L -82 32 L -115 24 Z" />
        </g>
      )}

      <rect x="-74" y="24" width="22" height="48" rx="4" fill={dark} />
      <rect x="2" y="24" width="22" height="48" rx="4" fill={dark} />

      <path
        d="M -118 22 C -95 16, -78 -30, -25 -34 C 15 -38, 42 -15, 48 16 C 48 36, 15 44, -45 42 C -80 40, -100 32, -118 22 Z"
        fill={body}
      />
      <circle cx="-25" cy="-12" r="5" fill={dark} opacity={0.35} />
      <circle cx="-4" cy="-6" r="7" fill={dark} opacity={0.3} />

      {/* Head & Scalloped Frill */}
      <g transform={`translate(45, 4) rotate(${headBob})`}>
        <path
          d="M -17 -22 C -10 -66, 27 -70, 31 -30 C 33 -4, 11 10, -11 6 Z"
          fill={frill}
          stroke={dark}
          strokeWidth={2.5}
        />
        <circle cx="8" cy="-46" r="3" fill="#FAF6EE" opacity={0.7} />
        <circle cx="20" cy="-34" r="3" fill="#FAF6EE" opacity={0.7} />
        <circle cx="18" cy="-18" r="3" fill="#FAF6EE" opacity={0.7} />
        <path d="M 3 -18 C 27 -22, 63 -6, 69 18 C 69 30, 41 34, 7 30 Z" fill={body} />
        <polygon points="17,-16 52,-52 27,-8" fill="#FAF6EE" />
        <polygon points="55,2 78,-14 63,10" fill="#FAF6EE" />
        <circle cx={27} cy={0} r={4.5} fill="#FAF6EE" />
        <circle cx={28} cy={0} r={2.3} fill="#1C1917" />
        <BrassPin cx={0} cy={0} r={4.5} visible={showPins} />
      </g>

      <rect x="-60" y="26" width="22" height="48" rx="4" fill={body} />
      <rect x="16" y="26" width="22" height="48" rx="4" fill={body} />
      <BrassPin cx={-49} cy={32} r={4.5} visible={showPins} />
      <BrassPin cx={27} cy={32} r={4.5} visible={showPins} />
    </g>
  );
}

export function PaperArchaeopteryx({
  x,
  y,
  scale = 1,
  wingFlap = 0,
  headNod = 0,
  tailWag = 0,
  showPins = true,
  showBorder = true,
}: {
  x: number;
  y: number;
  scale?: number;
  wingFlap?: number;
  headNod?: number;
  tailWag?: number;
  showPins?: boolean;
  showBorder?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#paper-shadow)">
      {showBorder && (
        <g stroke="#F6F0E4" strokeWidth={10} strokeLinejoin="round" fill="#F6F0E4">
          <path d="M -175 -38 L -28 -8 C 0 -22, 32 -18, 48 -8 L 62 -56 L 106 -62 L 102 -46 L 74 -44 L 58 6 L 34 28 L -10 24 L -165 -20 Z" />
          <line x1="12" y1="20" x2="4" y2="78" strokeWidth={12} />
          <line x1="30" y1="20" x2="34" y2="78" strokeWidth={12} />
        </g>
      )}

      {/* Bony Feathered Tail */}
      <g transform={`rotate(${-12 + tailWag} -22 4)`}>
        {[-155, -134, -113, -92, -71, -50].map((fx, i) => (
          <g key={i}>
            <ellipse cx={fx} cy={-16} rx={17} ry={6.5} transform={`rotate(-34 ${fx} -16)`} fill="#DED3BE" stroke="#6E523D" strokeWidth={1} />
            <ellipse cx={fx} cy={8} rx={17} ry={6.5} transform={`rotate(34 ${fx} 8)`} fill="#DED3BE" stroke="#6E523D" strokeWidth={1} />
          </g>
        ))}
        <line x1="-175" y1="-4" x2="-22" y2="-4" stroke="#4D3728" strokeWidth={8} strokeLinecap="round" />
      </g>

      {/* Legs */}
      <g stroke="#4D3728" strokeWidth={7} strokeLinecap="round" fill="none">
        <line x1="10" y1="18" x2="2" y2="75" />
        <line x1="2" y1="75" x2="-14" y2="80" />
        <line x1="2" y1="75" x2="14" y2="80" />
        <line x1="32" y1="18" x2="36" y2="75" />
        <line x1="36" y1="75" x2="22" y2="80" />
        <line x1="36" y1="75" x2="48" y2="80" />
      </g>

      {/* Body */}
      <ellipse cx="14" cy="4" rx="45" ry="25" transform="rotate(-14 14 4)" fill="#563D2B" />
      <ellipse cx="16" cy="9" rx="28" ry="12" transform="rotate(-14 16 9)" fill="#7A5A42" opacity={0.65} />

      {/* Feathered Wing with Claws */}
      <g transform={`translate(22, -2) rotate(${wingFlap})`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx={18 + i * 11}
            cy={24 + i * 3}
            rx={8.5}
            ry={27}
            transform={`rotate(${-20 + i * 7} ${18 + i * 11} ${24 + i * 3})`}
            fill={i % 2 === 0 ? '#E0D5C0' : '#CBBCA2'}
            stroke="#563D2B"
            strokeWidth={1.3}
          />
        ))}
        <path d="M 0 0 L 42 12 L 66 24" stroke="#563D2B" strokeWidth={9} strokeLinecap="round" fill="none" />
        <polygon points="62,20 80,24 64,29" fill="#FAF6EE" />
        <polygon points="54,18 72,11 58,24" fill="#FAF6EE" />
        <BrassPin cx={4} cy={2} r={4.5} visible={showPins} />
      </g>

      {/* Neck & Toothed Head */}
      <g transform={`translate(44, -14) rotate(${headNod})`}>
        <path
          d="M -12 8 C -8 -22, 4 -48, 22 -52 L 68 -48 L 64 -34 L 24 -32 C 16 -14, 14 2, 10 14 Z"
          fill="#563D2B"
        />
        <g fill="#FAF6EE">
          <polygon points="34,-35 37,-28 40,-35" />
          <polygon points="44,-35 47,-28 50,-35" />
          <polygon points="54,-35 57,-28 60,-35" />
        </g>
        <circle cx={26} cy={-43} r={5} fill="#F4D35E" />
        <circle cx={27} cy={-43} r={2.5} fill="#1C1917" />
        <BrassPin cx={2} cy={4} r={4.5} visible={showPins} />
      </g>

      <BrassPin cx={-28} cy={6} r={4.5} visible={showPins} />
      <BrassPin cx={22} cy={20} r={4.5} visible={showPins} />
    </g>
  );
}

export function FloatingDustMotes({
  t,
  color = '#FFF5D6',
  count = 14,
  yMin = 180,
  yMax = 1450,
}: {
  t: number;
  color?: string;
  count?: number;
  yMin?: number;
  yMax?: number;
}) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: count }).map((_, i) => {
        const seedX = ((i * 193 + 87) % 940) + 70;
        const speed = 14 + (i % 5) * 6;
        const span = Math.max(200, yMax - yMin);
        const y = yMax - (((i * 137 + t * speed) % span));
        const x = seedX + Math.sin(t * (0.9 + (i % 4) * 0.3) + i) * 26;
        const r = 2.4 + (i % 3) * 1.4;
        const alpha = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2.1 + i * 1.7));
        return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={alpha} />;
      })}
    </g>
  );
}

export function IslamicGeometricRosette({
  cx,
  cy,
  radius = 340,
  rotation = 0,
  color = '#8C5E2A',
  opacity = 0.14,
}: {
  cx: number;
  cy: number;
  radius?: number;
  rotation?: number;
  color?: string;
  opacity?: number;
}) {
  const half = radius * 0.71;
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation})`} opacity={opacity} pointerEvents="none">
      <rect
        x={-half}
        y={-half}
        width={half * 2}
        height={half * 2}
        fill="none"
        stroke={color}
        strokeWidth="5"
      />
      <rect
        x={-half}
        y={-half}
        width={half * 2}
        height={half * 2}
        fill="none"
        stroke={color}
        strokeWidth="5"
        transform="rotate(45)"
      />
      <circle cx="0" cy="0" r={radius * 0.44} fill="none" stroke={color} strokeWidth="3.5" />
      <circle cx="0" cy="0" r={radius * 0.98} fill="none" stroke={color} strokeWidth="2.5" strokeDasharray="14 10" />
    </g>
  );
}

export function StudioDeskSurface({
  y = 1280,
  t,
  withLamp = true,
  withWallTrim = true,
}: {
  y?: number;
  t: number;
  withLamp?: boolean;
  withWallTrim?: boolean;
}) {
  return (
    <g>
      {withWallTrim && (
        <g>
          <rect x="0" y={y - 72} width="1080" height="72" fill="#CEB992" />
          <line x1="0" y1={y - 72} x2="1080" y2={y - 72} stroke="#B39B72" strokeWidth="4" />
          <line x1="0" y1={y - 46} x2="1080" y2={y - 46} stroke="#E4D2AF" strokeWidth="2" opacity={0.65} />
        </g>
      )}
      {withLamp && (
        <polygon
          points={`540,-40 ${160 + Math.sin(t * 1.2) * 14},${y + 80} ${920 + Math.sin(t * 1.2) * 14},${y + 80}`}
          fill="url(#overhead-beam)"
          pointerEvents="none"
        />
      )}
      <rect x="0" y={y} width="1080" height={1920 - y} fill="url(#desk-top-grad)" />
      <rect x="0" y={y + 20} width="1080" height={1920 - y - 20} fill="url(#wood-grain)" opacity={0.48} />
      <rect x="0" y={y} width="1080" height="22" fill="#E3CCA4" />
      <line x1="0" y1={y + 22} x2="1080" y2={y + 22} stroke="#4C2B14" strokeWidth="4" opacity={0.65} />
      <ellipse cx="540" cy={y + 68} rx="390" ry="26" fill="#231207" opacity={0.22} />
    </g>
  );
}

export function RealisticGoldCoin({
  x = 0,
  y = 0,
  r = 46,
  label = '★',
  t = 0,
  scale = 1,
  rotation = 0,
  showRim = true,
}: {
  x?: number;
  y?: number;
  r?: number;
  label?: string;
  t?: number;
  scale?: number;
  rotation?: number;
  showRim?: boolean;
}) {
  const shimmerX = Math.sin(t * 3.2) * r * 0.45;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      {showRim && <circle cx="3" cy="6" r={r} fill="#6E4409" />}
      <circle cx="0" cy="0" r={r} fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth={Math.max(3, r * 0.11)} />
      <circle
        cx="0"
        cy="0"
        r={r * 0.78}
        fill="none"
        stroke="#8B5A0B"
        strokeWidth={Math.max(1.5, r * 0.04)}
        strokeDasharray="6 4"
        opacity={0.7}
      />
      <ellipse
        cx={shimmerX - r * 0.18}
        cy={-r * 0.25}
        rx={r * 0.34}
        ry={r * 0.14}
        transform={`rotate(-28 ${shimmerX - r * 0.18} ${-r * 0.25})`}
        fill="#FFFCE6"
        opacity={0.55}
      />
      <text
        x="0"
        y={r * 0.24}
        textAnchor="middle"
        fill="#5C3905"
        fontSize={Math.round(r * (label.length > 2 ? 0.42 : 0.65))}
        fontWeight="800"
        className="stage-font-mono"
      >
        {label}
      </text>
    </g>
  );
}

export function PaperScholarFigure({
  x,
  y,
  scale = 1,
  t = 0,
  robeColor = '#2B7D88',
  cloakColor = '#FAF6EE',
  turbanColor = '#FAF6EE',
  armLeftAngle = -18,
  armRightAngle = 20,
  headTilt = 0,
  showPins = true,
  flipX = false,
}: {
  x: number;
  y: number;
  scale?: number;
  t?: number;
  robeColor?: string;
  cloakColor?: string;
  turbanColor?: string;
  armLeftAngle?: number;
  armRightAngle?: number;
  headTilt?: number;
  showPins?: boolean;
  flipX?: boolean;
}) {
  const breathe = Math.sin(t * 3.2) * 1.8;
  const blink = (t % 3.1) > 2.95;
  const sx = flipX ? -scale : scale;

  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`} filter="url(#paper-shadow-deep)">
      {/* Die-cut white backing */}
      <g fill="#F6F0E4" stroke="#F6F0E4" strokeWidth="14" strokeLinejoin="round">
        <path d="M -55 -68 L 55 -68 L 78 135 L -78 135 Z" />
        <circle cx="0" cy="-115" r="42" />
      </g>

      {/* Flowing Cloak Tail */}
      <path
        d={`M -48 -58 Q ${-95 - Math.sin(t * 5) * 14} 30 ${-82 - Math.sin(t * 5) * 18} 125 L -20 120 Z`}
        fill={cloakColor}
        stroke="#D4C7AE"
        strokeWidth="3"
      />

      {/* Left Articulated Arm */}
      <g transform={`translate(-46, -48) rotate(${armLeftAngle})`}>
        <rect x="-14" y="0" width="28" height="86" rx="14" fill={robeColor} stroke="#FAF6EE" strokeWidth="3" />
        <circle cx="0" cy="88" r="13" fill="#D9A077" />
        <BrassPin cx={0} cy={8} r={4.5} visible={showPins} />
      </g>

      {/* Tunic / Robe Body */}
      <path d="M -50 -64 L 50 -64 L 74 134 L -74 134 Z" fill={robeColor} />
      <path d="M -18 -64 L 18 -64 L 28 134 L -28 134 Z" fill="#000000" opacity={0.12} />
      <rect x="-54" y="24" width="108" height="18" rx="4" fill="#C98A2C" />

      {/* Right Articulated Arm */}
      <g transform={`translate(46, -48) rotate(${armRightAngle})`}>
        <rect x="-14" y="0" width="28" height="86" rx="14" fill={robeColor} stroke="#FAF6EE" strokeWidth="3" />
        <circle cx="0" cy="88" r="13" fill="#D9A077" />
        <BrassPin cx={0} cy={8} r={4.5} visible={showPins} />
      </g>

      {/* Head & Layered Turban */}
      <g transform={`translate(0, ${-114 + breathe}) rotate(${headTilt})`}>
        <circle cx="0" cy="0" r="34" fill="#D9A077" />
        {/* Beard */}
        <path d="M -26 6 Q 0 42 26 6 Q 16 28 0 30 Q -16 28 -26 6 Z" fill="#2A211B" />
        {/* Eyes */}
        {blink ? (
          <>
            <line x1="-15" y1="-4" x2="-5" y2="-4" stroke="#2A211B" strokeWidth="3" strokeLinecap="round" />
            <line x1="5" y1="-4" x2="15" y2="-4" stroke="#2A211B" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="-10" cy="-4" r="4" fill="#1C1917" />
            <circle cx="10" cy="-4" r="4" fill="#1C1917" />
            <circle cx="-9" cy="-5.2" r="1.4" fill="#FFFFFF" />
            <circle cx="11" cy="-5.2" r="1.4" fill="#FFFFFF" />
          </>
        )}
        {/* Wrapped Turban */}
        <path d="M -38 -10 C -42 -48, 42 -48, 38 -10 Q 0 -20 -38 -10 Z" fill={turbanColor} stroke="#D4C7AE" strokeWidth="2.5" />
        <path d="M -32 -22 Q 0 -34 32 -22" fill="none" stroke="#C7B99D" strokeWidth="3" />
        <BrassPin cx={0} cy={38} r={4.5} visible={showPins} />
      </g>
    </g>
  );
}

