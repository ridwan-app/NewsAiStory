'use client';

import React from 'react';
import {
  BrassPin,
  OutlinedStageText,
  PaperScholarFigure,
  RealisticGoldCoin,
} from '@/components/motion/CutoutPrimitives';
import { Rupiah100kIcon } from '@/components/motion/RupiahVisuals';
import { ENTITY_EMBLEMS, EntityEmblemId } from '@/lib/emblems';
import { useStageImageDataUrl } from '@/lib/stageImageCache';
import { CustomPropType, DesignStyleId } from '@/lib/themes';
import { StageLayersConfig, clamp01, easeOutCubic, lerp, progressIn, springPop } from '@/lib/timeline';

export function RichVectorDefs() {
  return (
    <defs>
      {/* Style 1: Cinematic Dark & Gold */}
      <linearGradient id="style-cinematic-bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#090D14" />
        <stop offset="50%" stopColor="#121B26" />
        <stop offset="100%" stopColor="#0B1119" />
      </linearGradient>
      <radialGradient id="style-cinematic-glow" cx="50%" cy="46%" r="58%">
        <stop offset="0%" stopColor="#F2C344" stopOpacity="0.22" />
        <stop offset="55%" stopColor="#B45309" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
      </radialGradient>

      {/* Style 2: Kurzgesagt Modern Vector */}
      <linearGradient id="style-kurzgesagt-bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#141E46" />
        <stop offset="55%" stopColor="#1F3A68" />
        <stop offset="100%" stopColor="#176B87" />
      </linearGradient>
      <radialGradient id="style-kurzgesagt-glow" cx="50%" cy="45%" r="60%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.26" />
        <stop offset="55%" stopColor="#6366F1" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#0B132B" stopOpacity="0.25" />
      </radialGradient>

      {/* Style 3: Manuscript Classic */}
      <linearGradient id="style-manuscript-bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EFE3C8" />
        <stop offset="55%" stopColor="#DEC89E" />
        <stop offset="100%" stopColor="#C4A676" />
      </linearGradient>

      {/* Rich Multi-Tone Vector Material Gradients */}
      <linearGradient id="stone-slate" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7C8594" />
        <stop offset="55%" stopColor="#525B6B" />
        <stop offset="100%" stopColor="#313744" />
      </linearGradient>
      <linearGradient id="rain-cloud-dark" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
      <linearGradient id="ivory-tusk" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFDF7" />
        <stop offset="100%" stopColor="#D6C8AC" />
      </linearGradient>
      <linearGradient id="cyan-water" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#7DD3FC" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
      <linearGradient id="abyss-canyon" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#451A03" />
        <stop offset="45%" stopColor="#1C0B06" />
        <stop offset="100%" stopColor="#050203" />
      </linearGradient>

      {/* Newsroom / Dramatic Breaking News Gradients */}
      <linearGradient id="style-crimson-news-bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#12070A" />
        <stop offset="50%" stopColor="#260C12" />
        <stop offset="100%" stopColor="#0A0E16" />
      </linearGradient>
      <linearGradient id="style-slate-news-bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0B111C" />
        <stop offset="55%" stopColor="#182235" />
        <stop offset="100%" stopColor="#0A0F18" />
      </linearGradient>
      <radialGradient id="siren-red-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#EF4444" stopOpacity="0.65" />
        <stop offset="55%" stopColor="#B91C1C" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#B91C1C" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="siren-blue-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.6" />
        <stop offset="55%" stopColor="#1D4ED8" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function SpurGear({
  cx,
  cy,
  radius,
  teeth,
  rotation,
  fill = 'url(#brass-metal)',
  stroke = '#FAF6EE',
}: {
  cx: number;
  cy: number;
  radius: number;
  teeth: number;
  rotation: number;
  fill?: string;
  stroke?: string;
}) {
  const toothLen = Math.max(10, radius * 0.16);
  const toothW = Math.max(10, (2 * Math.PI * radius) / (teeth * 2.2));
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation})`}>
      {Array.from({ length: teeth }).map((_, i) => (
        <rect
          key={i}
          x={-toothW / 2}
          y={-(radius + toothLen)}
          width={toothW}
          height={toothLen + 8}
          rx={3}
          fill={fill}
          transform={`rotate(${(i * 360) / teeth})`}
        />
      ))}
      <circle cx="0" cy="0" r={radius} fill={fill} stroke={stroke} strokeWidth="4" />
      <circle cx="0" cy="0" r={radius * 0.68} fill="none" stroke="#3F2A0D" strokeWidth="3" opacity={0.5} />
      {[0, 60, 120].map((deg) => (
        <rect
          key={deg}
          x={-radius * 0.72}
          y={-6}
          width={radius * 1.44}
          height={12}
          rx={4}
          fill="#2B1C09"
          opacity={0.38}
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r={radius * 0.25} fill="#1C1917" stroke={stroke} strokeWidth="3" />
    </g>
  );
}

function renderCountryFlagSvg(code: string) {
  // Pure SVG flags (90x58 local box centered at 0,0 -> x:-45..45, y:-29..29)
  switch (code) {
    case 'ID':
      return (
        <g>
          <rect x="-45" y="-29" width="90" height="29" fill="#CE1126" />
          <rect x="-45" y="0" width="90" height="29" fill="#FFFFFF" />
        </g>
      );
    case 'UK':
      return (
        <g>
          <rect x="-45" y="-29" width="90" height="58" fill="#012169" />
          <path d="M -45 -29 L 45 29 M 45 -29 L -45 29" stroke="#FFFFFF" strokeWidth="11" />
          <path d="M -45 -29 L 45 29 M 45 -29 L -45 29" stroke="#C8102E" strokeWidth="5.5" />
          <rect x="-45" y="-9" width="90" height="18" fill="#FFFFFF" />
          <rect x="-9" y="-29" width="18" height="58" fill="#FFFFFF" />
          <rect x="-45" y="-5.5" width="90" height="11" fill="#C8102E" />
          <rect x="-5.5" y="-29" width="11" height="58" fill="#C8102E" />
        </g>
      );
    case 'CN':
      return (
        <g>
          <rect x="-45" y="-29" width="90" height="58" fill="#DE2910" />
          <polygon points="-29,-19 -26,-11 -18,-11 -24,-6 -22,2 -29,-3 -36,2 -34,-6 -40,-11 -32,-11" fill="#FFDE00" />
          <circle cx="-13" cy="-21" r="2.6" fill="#FFDE00" />
          <circle cx="-8" cy="-14" r="2.6" fill="#FFDE00" />
          <circle cx="-9" cy="-5" r="2.6" fill="#FFDE00" />
          <circle cx="-15" cy="1" r="2.6" fill="#FFDE00" />
        </g>
      );
    case 'CA':
      return (
        <g>
          <rect x="-45" y="-29" width="90" height="58" fill="#FFFFFF" />
          <rect x="-45" y="-29" width="23" height="58" fill="#D80621" />
          <rect x="22" y="-29" width="23" height="58" fill="#D80621" />
          <polygon
            points="0,-17 4,-7 13,-10 9,0 16,4 6,8 7,14 2,12 2,20 -2,20 -2,12 -7,14 -6,8 -16,4 -9,0 -13,-10 -4,-7"
            fill="#D80621"
          />
        </g>
      );
    case 'RU':
      return (
        <g>
          <rect x="-45" y="-29" width="90" height="20" fill="#FFFFFF" />
          <rect x="-45" y="-9.6" width="90" height="20" fill="#0039A6" />
          <rect x="-45" y="9.6" width="90" height="20" fill="#D52B1E" />
        </g>
      );
    case 'IN':
      return (
        <g>
          <rect x="-45" y="-29" width="90" height="20" fill="#FF9933" />
          <rect x="-45" y="-9.6" width="90" height="20" fill="#FFFFFF" />
          <rect x="-45" y="9.6" width="90" height="20" fill="#138808" />
          <circle cx="0" cy="0" r="7.5" fill="none" stroke="#000080" strokeWidth="2.2" />
          <circle cx="0" cy="0" r="2" fill="#000080" />
        </g>
      );
    case 'MA':
      return (
        <g>
          <rect x="-45" y="-29" width="90" height="58" fill="#C1272D" />
          <polygon
            points="0,-16 4.5,-3 18,-3 7,5 11,18 0,10 -11,18 -7,5 -18,-3 -4.5,-3"
            fill="none"
            stroke="#006233"
            strokeWidth="3.2"
          />
        </g>
      );
    case 'TH':
      return (
        <g>
          <rect x="-45" y="-29" width="90" height="10" fill="#A51931" />
          <rect x="-45" y="-19.3" width="90" height="10" fill="#F4F5F8" />
          <rect x="-45" y="-9.7" width="90" height="19.4" fill="#2D2A4A" />
          <rect x="-45" y="9.7" width="90" height="10" fill="#F4F5F8" />
          <rect x="-45" y="19.3" width="90" height="10" fill="#A51931" />
        </g>
      );
    case 'PH':
      return (
        <g>
          <rect x="-45" y="-29" width="90" height="29" fill="#0038A8" />
          <rect x="-45" y="0" width="90" height="29" fill="#CE1126" />
          <polygon points="-45,-29 3,0 -45,29" fill="#FFFFFF" />
          <circle cx="-26" cy="0" r="6.5" fill="#FCD116" />
          <circle cx="-39" cy="-17" r="2.4" fill="#FCD116" />
          <circle cx="-39" cy="17" r="2.4" fill="#FCD116" />
          <circle cx="-11" cy="0" r="2.4" fill="#FCD116" />
        </g>
      );
    case 'MY':
    default:
      return (
        <g>
          <rect x="-45" y="-29" width="90" height="58" fill="#FFFFFF" />
          {[0, 2, 4, 6, 8, 10, 12].map((i) => (
            <rect key={i} x="-45" y={-29 + i * 4.15} width="90" height="4.15" fill="#CC0001" />
          ))}
          <rect x="-45" y="-29" width="46" height="31" fill="#010066" />
          <circle cx="-24" cy="-13.5" r="8.5" fill="#FFCC00" />
          <circle cx="-21" cy="-13.5" r="7" fill="#010066" />
          <polygon points="-14,-19 -12,-15 -8,-15 -11,-12 -10,-8 -14,-11 -18,-8 -17,-12 -20,-15 -16,-15" fill="#FFCC00" />
        </g>
      );
  }
}

export function EntityEmblemWell({
  id,
  size = 86,
  rx = 12,
  showBorder = true,
}: {
  id: EntityEmblemId;
  size?: number;
  rx?: number;
  showBorder?: boolean;
}) {
  const meta = ENTITY_EMBLEMS[id];
  const resolvedImageHref = useStageImageDataUrl(meta.imageUrl);
  const pad = Math.max(4, Math.round(size * 0.08));
  const innerSize = size - pad * 2;
  const clipId = `emblem-clip-${id}-${size}`;

  if (meta.kind === 'country' && meta.flagCode) {
    const flagScale = (size * 0.94) / 90;
    const flagW = 90 * flagScale;
    const flagH = 58 * flagScale;
    return (
      <g>
        <clipPath id={clipId}>
          <rect x={-flagW / 2} y={-flagH / 2} width={flagW} height={flagH} rx={Math.max(4, rx * 0.6)} />
        </clipPath>
        <g clipPath={`url(#${clipId})`} transform={`scale(${flagScale})`}>
          {renderCountryFlagSvg(meta.flagCode)}
        </g>
        {showBorder && (
          <rect
            x={-flagW / 2}
            y={-flagH / 2}
            width={flagW}
            height={flagH}
            rx={Math.max(4, rx * 0.6)}
            fill="none"
            stroke="#FAF6EE"
            strokeOpacity={0.7}
            strokeWidth="2"
          />
        )}
      </g>
    );
  }

  const hasBacking = Boolean(meta.tileBg);
  const imgSize = hasBacking ? innerSize : size;

  return (
    <g filter={!hasBacking ? 'url(#paper-shadow)' : undefined}>
      {hasBacking && (
        <rect
          x={-size / 2}
          y={-size / 2}
          width={size}
          height={size}
          rx={rx}
          fill={meta.tileBg}
          stroke={showBorder ? meta.accentColor : 'none'}
          strokeWidth={showBorder ? Math.max(2, size * 0.03) : 0}
        />
      )}
      {resolvedImageHref ? (
        <image
          href={resolvedImageHref}
          x={-imgSize / 2}
          y={-imgSize / 2}
          width={imgSize}
          height={imgSize}
          preserveAspectRatio="xMidYMid meet"
        />
      ) : (
        <OutlinedStageText
          text={meta.label.slice(0, 6)}
          x={0}
          y={6}
          fontSize={Math.max(12, Math.round(size * 0.22))}
          fill={hasBacking ? '#0F172A' : '#FFFFFF'}
          outline={hasBacking ? '#FFFFFF' : '#06090F'}
          outlineWidth={hasBacking ? 0 : 5}
          mono={true}
        />
      )}
    </g>
  );
}

export function EntityBadgesStrip({
  badges,
  localT,
  sceneSpan,
}: {
  badges: EntityEmblemId[];
  localT: number;
  sceneSpan: number;
}) {
  if (!badges || badges.length === 0) return null;
  const shown = badges.slice(0, 5);
  const p = clamp01(localT / Math.max(1, sceneSpan));
  const stepX = shown.length <= 3 ? 168 : 138;
  const totalSpan = (shown.length - 1) * stepX;
  const wellSize = shown.length <= 3 ? 92 : 76;

  return (
    <g filter="url(#paper-shadow-deep)">
      {shown.map((id, idx) => {
        const meta = ENTITY_EMBLEMS[id];
        const cx = -totalSpan / 2 + idx * stepX;
        const pop = springPop(progressIn(p, 0.04 + idx * 0.08, 0.24 + idx * 0.08), 5.8, 13.5);
        return (
          <g key={id} transform={`translate(${cx}, 0) scale(${pop})`}>
            <g transform="translate(0, -14)">
              <EntityEmblemWell id={id} size={wellSize} rx={14} showBorder={Boolean(meta.tileBg)} />
            </g>
            <OutlinedStageText
              text={meta.label}
              x={0}
              y={54}
              fontSize={shown.length <= 3 ? 19 : 16}
              fill="#F8FAFC"
              outline="#06090F"
              outlineWidth={6}
              mono={true}
            />
          </g>
        );
      })}
    </g>
  );
}

export function RichVectorSceneProp({
  prop,
  t,
  localT,
  sceneSpan,
  designStyle,
  layers,
}: {
  prop: CustomPropType;
  t: number;
  localT: number;
  sceneSpan: number;
  designStyle: DesignStyleId;
  layers: StageLayersConfig;
}) {
  const p = clamp01(localT / Math.max(1, sceneSpan));
  const strokeEdge =
    designStyle === 'manuscript-classic' && layers.whiteCutoutBorder
      ? '#FAF6EE'
      : designStyle === 'cinematic-dark'
      ? '#F2C344'
      : '#E2E8F0';
  const showPins = designStyle === 'manuscript-classic' && layers.brassPins;

  switch (prop) {
    /* ----------------------------------------------------------------------
     * BESPOKE NEWS STORYTELLING PROPS (SYNCED TO VO NARRATION)
     * ---------------------------------------------------------------------- */
    case 'mpr_54m_punchline_cta': {
      const f1 = springPop(progressIn(p, 0.04, 0.28), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.25, 0.52), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.48, 0.76), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.0) * 0.035;

      return (
        <g filter="url(#paper-shadow-deep)">
          <Rupiah100kIcon x={0} y={-252} scale={1.12} t={t} />
          <g transform={`translate(0, -168) scale(${f1})`} opacity={f1}>
            <rect
              x="-295"
              y="-36"
              width="590"
              height="72"
              rx="14"
              fill="#7F1D1D"
              stroke="#FCA5A5"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="RP54 MILIAR − RP20 MILIAR (BATAL)"
              x={0}
              y={10}
              fontSize={23}
              fill="#FFFFFF"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -34) scale(${f2})`} opacity={f2}>
            <rect
              x="-345"
              y="-82"
              width="690"
              height="164"
              rx="24"
              fill="#090E17"
              fillOpacity={0.96}
              stroke="#FACC15"
              strokeWidth="5"
            />
            <OutlinedStageText
              text="SISA Rp34 MILIAR"
              x={0}
              y={-14}
              fontSize={56}
              fill="#FACC15"
            />
            <OutlinedStageText
              text="UNTUK SIDANG PEMILIHAN DI SENAYAN?"
              x={0}
              y={42}
              fontSize={22}
              fill="#E2E8F0"
              mono={true}
            />
          </g>

          <g transform={`translate(0, 146) scale(${f3 * pulse})`} opacity={f3}>
            <rect
              x="-335"
              y="-66"
              width="670"
              height="132"
              rx="20"
              fill="#111827"
              stroke="#38BDF8"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="WAJAR ATAU PERLU DIAUDIT BPK?"
              x={0}
              y={-12}
              fontSize={31}
              fill="#FFFFFF"
            />
            <OutlinedStageText
              text="TULIS PENILAIANMU DI KOLOM KOMENTAR 👇"
              x={0}
              y={34}
              fontSize={19}
              fill="#7DD3FC"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'amran_mpr_sikap_board': {
      const f1 = springPop(progressIn(p, 0.05, 0.30), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.28, 0.54), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.52, 0.78), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.72, 0.94), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.2) * 0.025;

      const items = [
        {
          tag: '01',
          title: 'TAK MASALAH BELUM DIDUKUNG',
          sub: 'Santai Meski Belum Ada Fraksi Nyatakan Dukungan',
          pop: f1,
          y: -92,
          accent: '#FACC15',
        },
        {
          tag: '02',
          title: 'LOYAL PADA PRESIDEN',
          sub: 'Bersyukur Dicalonkan & Fokus Ketahanan Pangan',
          pop: f2,
          y: 26,
          accent: '#38BDF8',
        },
        {
          tag: '03',
          title: 'SERAHKAN KEPUTUSAN MPR',
          sub: 'Apa Pun Putusan Paripurna Itu yang Terbaik',
          pop: f3,
          y: 144,
          accent: '#4ADE80',
        },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(0, -184) scale(${f1})`}>
            <rect
              x="-240"
              y="-28"
              width="480"
              height="56"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="3 SIKAP ANDI AMRAN SULAIMAN"
              x={0}
              y={10}
              fontSize={22}
              fill="#FEF08A"
              mono={true}
            />
          </g>

          {items.map((item) => (
            <g
              key={item.tag}
              transform={`translate(0, ${item.y}) scale(${item.pop})`}
              opacity={item.pop}
            >
              <rect
                x="-340"
                y="-48"
                width="680"
                height="96"
                rx="18"
                fill="#090E17"
                fillOpacity={0.94}
                stroke={item.accent}
                strokeWidth="4"
              />
              <circle cx="-286" cy="0" r="26" fill={item.accent} />
              <OutlinedStageText
                text={item.tag}
                x={-286}
                y={9}
                fontSize={22}
                fill="#090D14"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
              <OutlinedStageText
                text={item.title}
                x={32}
                y={-8}
                fontSize={24}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={item.sub}
                x={32}
                y={26}
                fontSize={16}
                fill="#E2E8F0"
                mono={true}
              />
            </g>
          ))}

          <g transform={`translate(0, 240) scale(${foot * pulse})`} opacity={foot}>
            <rect
              x="-285"
              y="-28"
              width="570"
              height="56"
              rx="14"
              fill="#1E293B"
              stroke="#FACC15"
              strokeWidth="3.5"
            />
            <OutlinedStageText
              text="PEMILIHAN PARIPURNA MPR · 11 DESEMBER 2026"
              x={0}
              y={9}
              fontSize={19}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'amran_mpr_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#0284C7" stroke="#BAE6FD" strokeWidth="4" />
            <polygon points="-14,-70 -4,-60 16,-80 10,-86 -4,-72 -8,-76" fill="#FFFFFF" />
            <OutlinedStageText text="MASIH BISA" x={0} y={14} fontSize={30} fill="#FFFFFF" />
            <OutlinedStageText text="KEJUTAN DI MPR" x={0} y={66} fontSize={18} fill="#7DD3FC" />
            <OutlinedStageText
              text="VOTING TERTUTUP"
              x={0}
              y={112}
              fontSize={15}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#450A0A"
              stroke="#F87171"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#DC2626" stroke="#FECACA" strokeWidth="4" />
            <rect x="-5" y="-88" width="10" height="22" rx="4" fill="#FFFFFF" />
            <circle cx="0" cy="-54" r="5.5" fill="#FFFFFF" />
            <OutlinedStageText text="TERKUNCI" x={0} y={14} fontSize={30} fill="#FFFFFF" />
            <OutlinedStageText text="BLOK FRAKSI KUAT" x={0} y={66} fontSize={18} fill="#FDE047" />
            <OutlinedStageText
              text="KALAH DUKUNGAN"
              x={0}
              y={112}
              fontSize={15}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-325"
              y="-34"
              width="650"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "MASIH BISA" ATAU "TERKUNCI" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={21}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'pigai_malang_steps_board': {
      const f1 = springPop(progressIn(p, 0.05, 0.30), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.28, 0.54), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.52, 0.78), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.72, 0.94), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.2) * 0.025;

      const items = [
        {
          tag: '01',
          title: 'KAWAL PROSES PERADILAN',
          sub: 'Pantau Sidang 4 Tersangka ABH Demi Efek Jera',
          pop: f1,
          y: -92,
          accent: '#FACC15',
        },
        {
          tag: '02',
          title: 'PERKUAT REGULASI ANAK',
          sub: 'Evaluasi UU Perlindungan Anak & RUU HAM di Setneg',
          pop: f2,
          y: 26,
          accent: '#38BDF8',
        },
        {
          tag: '03',
          title: 'PEMULIHAN PSIKOSOSIAL',
          sub: 'Pendampingan Mental Penuh Bagi Keluarga Korban',
          pop: f3,
          y: 144,
          accent: '#4ADE80',
        },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(0, -184) scale(${f1})`}>
            <rect
              x="-240"
              y="-28"
              width="480"
              height="56"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="3 KOMITMEN KEMENTERIAN HAM"
              x={0}
              y={10}
              fontSize={22}
              fill="#FEF08A"
              mono={true}
            />
          </g>

          {items.map((item) => (
            <g
              key={item.tag}
              transform={`translate(0, ${item.y}) scale(${item.pop})`}
              opacity={item.pop}
            >
              <rect
                x="-340"
                y="-48"
                width="680"
                height="96"
                rx="18"
                fill="#090E17"
                fillOpacity={0.94}
                stroke={item.accent}
                strokeWidth="4"
              />
              <circle cx="-286" cy="0" r="26" fill={item.accent} />
              <OutlinedStageText
                text={item.tag}
                x={-286}
                y={9}
                fontSize={22}
                fill="#090D14"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
              <OutlinedStageText
                text={item.title}
                x={32}
                y={-8}
                fontSize={24}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={item.sub}
                x={32}
                y={26}
                fontSize={16}
                fill="#E2E8F0"
                mono={true}
              />
            </g>
          ))}

          <g transform={`translate(0, 240) scale(${foot * pulse})`} opacity={foot}>
            <rect
              x="-285"
              y="-28"
              width="570"
              height="56"
              rx="14"
              fill="#1E293B"
              stroke="#FACC15"
              strokeWidth="3.5"
            />
            <OutlinedStageText
              text="KANWIL HAM JATIM SUDAH TURUN KE MALANG"
              x={0}
              y={9}
              fontSize={19}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'pigai_malang_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#450A0A"
              stroke="#F87171"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#DC2626" stroke="#FECACA" strokeWidth="4" />
            <rect x="-5" y="-88" width="10" height="22" rx="4" fill="#FFFFFF" />
            <circle cx="0" cy="-54" r="5.5" fill="#FFFFFF" />
            <OutlinedStageText text="EFEK JERA" x={0} y={14} fontSize={32} fill="#FFFFFF" />
            <OutlinedStageText text="VONIS MAKSIMAL" x={0} y={66} fontSize={19} fill="#FDE047" />
            <OutlinedStageText
              text="KEADILAN UNTUK SN"
              x={0}
              y={112}
              fontSize={15}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#0284C7" stroke="#BAE6FD" strokeWidth="4" />
            <polygon points="-14,-70 -4,-60 16,-80 10,-86 -4,-72 -8,-76" fill="#FFFFFF" />
            <OutlinedStageText text="REVISI UU" x={0} y={14} fontSize={32} fill="#FFFFFF" />
            <OutlinedStageText text="ATURAN DIPERKETAT" x={0} y={66} fontSize={18} fill="#7DD3FC" />
            <OutlinedStageText
              text="CEGAH KEKERASAN ANAK"
              x={0}
              y={112}
              fontSize={15}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-325"
              y="-34"
              width="650"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "EFEK JERA" ATAU "REVISI UU" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={21}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'listyo_psi_klaim_board': {
      const f1 = springPop(progressIn(p, 0.05, 0.30), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.28, 0.54), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.52, 0.78), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.72, 0.94), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.2) * 0.025;

      const items = [
        {
          tag: '01',
          title: 'PERINGATAN NETRALITAS 2023',
          sub: 'Muradi Klaim Ingatkan Polri Tidak Masuk Politik Praktis',
          pop: f1,
          y: -92,
          accent: '#FACC15',
        },
        {
          tag: '02',
          title: 'ISU ATRIBUT PSI DI WILAYAH',
          sub: 'Sorotan Dugaan Spanduk Partai di Tingkat Daerah',
          pop: f2,
          y: 26,
          accent: '#38BDF8',
        },
        {
          tag: '03',
          title: 'BANTAHAN TEGAS PIHAK PSI',
          sub: 'Menolak Tudingan Keterlibatan Aparat & Seret Jokowi',
          pop: f3,
          y: 144,
          accent: '#4ADE80',
        },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(0, -184) scale(${f1})`}>
            <rect
              x="-240"
              y="-28"
              width="480"
              height="56"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="POLEMIK KESAKSIAN & BANTAHAN"
              x={0}
              y={10}
              fontSize={22}
              fill="#FEF08A"
              mono={true}
            />
          </g>

          {items.map((item) => (
            <g
              key={item.tag}
              transform={`translate(0, ${item.y}) scale(${item.pop})`}
              opacity={item.pop}
            >
              <rect
                x="-340"
                y="-48"
                width="680"
                height="96"
                rx="18"
                fill="#090E17"
                fillOpacity={0.94}
                stroke={item.accent}
                strokeWidth="4"
              />
              <circle cx="-286" cy="0" r="26" fill={item.accent} />
              <OutlinedStageText
                text={item.tag}
                x={-286}
                y={9}
                fontSize={22}
                fill="#090D14"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
              <OutlinedStageText
                text={item.title}
                x={32}
                y={-8}
                fontSize={24}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={item.sub}
                x={32}
                y={26}
                fontSize={16}
                fill="#E2E8F0"
                mono={true}
              />
            </g>
          ))}

          <g transform={`translate(0, 240) scale(${foot * pulse})`} opacity={foot}>
            <rect
              x="-275"
              y="-28"
              width="550"
              height="56"
              rx="14"
              fill="#1E293B"
              stroke="#FACC15"
              strokeWidth="3.5"
            />
            <OutlinedStageText
              text="PERLU PEMBUKTIAN HUKUM SECARA ADIL"
              x={0}
              y={9}
              fontSize={20}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'listyo_psi_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#450A0A"
              stroke="#F87171"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#DC2626" stroke="#FECACA" strokeWidth="4" />
            <rect x="-5" y="-88" width="10" height="22" rx="4" fill="#FFFFFF" />
            <circle cx="0" cy="-54" r="5.5" fill="#FFFFFF" />
            <OutlinedStageText text="FAKTA" x={0} y={14} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="USUT KESAKSIAN" x={0} y={66} fontSize={19} fill="#FDE047" />
            <OutlinedStageText
              text="UNGKAP DATA TERBUKA"
              x={0}
              y={112}
              fontSize={15}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#0284C7" stroke="#BAE6FD" strokeWidth="4" />
            <polygon points="-14,-70 -4,-60 16,-80 10,-86 -4,-72 -8,-76" fill="#FFFFFF" />
            <OutlinedStageText text="OPINI" x={0} y={14} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="ASUMSI POLITIK" x={0} y={66} fontSize={19} fill="#7DD3FC" />
            <OutlinedStageText
              text="BUTUH BUKTI RESMI"
              x={0}
              y={112}
              fontSize={15}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "FAKTA" ATAU "OPINI" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'presiden_8_timeline_board': {
      const f1 = springPop(progressIn(p, 0.05, 0.30), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.28, 0.54), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.52, 0.78), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.72, 0.94), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.2) * 0.025;

      const items = [
        {
          tag: '01',
          title: 'ORDE LAMA & ORDE BARU',
          sub: 'Soekarno (1945–1967) · Soeharto (1967–1998)',
          pop: f1,
          y: -92,
          accent: '#FACC15',
        },
        {
          tag: '02',
          title: 'TRANSISI & REFORMASI AWAL',
          sub: 'Habibie · Gus Dur · Megawati (1998–2004)',
          pop: f2,
          y: 26,
          accent: '#38BDF8',
        },
        {
          tag: '03',
          title: 'ERA PEMILU LANGSUNG',
          sub: 'SBY (2004–2014) · Jokowi (2014–2024) · Prabowo (2024–Kini)',
          pop: f3,
          y: 144,
          accent: '#F87171',
        },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(0, -184) scale(${f1})`}>
            <rect
              x="-240"
              y="-28"
              width="480"
              height="56"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="8 PRESIDEN · 8 GAYA MEMIMPIN"
              x={0}
              y={10}
              fontSize={22}
              fill="#FEF08A"
              mono={true}
            />
          </g>

          {items.map((item) => (
            <g
              key={item.tag}
              transform={`translate(0, ${item.y}) scale(${item.pop})`}
              opacity={item.pop}
            >
              <rect
                x="-340"
                y="-48"
                width="680"
                height="96"
                rx="18"
                fill="#090E17"
                fillOpacity={0.94}
                stroke={item.accent}
                strokeWidth="4"
              />
              <circle cx="-286" cy="0" r="26" fill={item.accent} />
              <OutlinedStageText
                text={item.tag}
                x={-286}
                y={9}
                fontSize={22}
                fill="#090D14"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
              <OutlinedStageText
                text={item.title}
                x={32}
                y={-8}
                fontSize={25}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={item.sub}
                x={32}
                y={26}
                fontSize={16}
                fill="#E2E8F0"
                mono={true}
              />
            </g>
          ))}

          <g transform={`translate(0, 240) scale(${foot * pulse})`} opacity={foot}>
            <rect
              x="-270"
              y="-28"
              width="540"
              height="56"
              rx="14"
              fill="#1E293B"
              stroke="#FACC15"
              strokeWidth="3.5"
            />
            <OutlinedStageText
              text="CATATAN KARAKTER & SEJARAH BANGSA"
              x={0}
              y={9}
              fontSize={20}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'presiden_8_poll_versus': {
      const pulse = 1 + Math.sin(t * 6.5) * 0.03;
      const cards = [
        { num: '01', name: 'SOEKARNO', trait: 'KARISMATIK', x: -264, y: -96, bg: '#1E293B', stroke: '#FACC15', delay: 0.02 },
        { num: '02', name: 'SOEHARTO', trait: 'TERSTRUKTUR', x: -88, y: -96, bg: '#1E293B', stroke: '#F59E0B', delay: 0.10 },
        { num: '03', name: 'HABIBIE', trait: 'INOVATIF', x: 88, y: -96, bg: '#0F294A', stroke: '#38BDF8', delay: 0.18 },
        { num: '04', name: 'GUS DUR', trait: 'HUMANIS', x: 264, y: -96, bg: '#14532D', stroke: '#4ADE80', delay: 0.26 },
        { num: '05', name: 'MEGAWATI', trait: 'BERPENDIRIAN', x: -264, y: 54, bg: '#450A0A', stroke: '#F87171', delay: 0.34 },
        { num: '06', name: 'SBY', trait: 'DIPLOMATIS', x: -88, y: 54, bg: '#0F294A', stroke: '#60A5FA', delay: 0.42 },
        { num: '07', name: 'JOKOWI', trait: 'PRAGMATIS', x: 88, y: 54, bg: '#3F2305', stroke: '#FBBF24', delay: 0.50 },
        { num: '08', name: 'PRABOWO', trait: 'KOMANDO', x: 264, y: 54, bg: '#450A0A', stroke: '#EF4444', delay: 0.58 },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          {cards.map((c) => {
            const pop = springPop(progressIn(p, c.delay, Math.min(0.95, c.delay + 0.32)), 5.8, 13.0);
            return (
              <g
                key={c.num}
                transform={`translate(${c.x}, ${c.y}) scale(${pop})`}
                opacity={pop}
              >
                <rect
                  x="-78"
                  y="-62"
                  width="156"
                  height="124"
                  rx="16"
                  fill={c.bg}
                  fillOpacity={0.94}
                  stroke={c.stroke}
                  strokeWidth="4.5"
                />
                <circle cx="0" cy="-31" r="19" fill={c.stroke} />
                <OutlinedStageText
                  text={c.num}
                  x={0}
                  y={-24}
                  fontSize={16}
                  fill="#090D14"
                  outline="#FFFFFF"
                  outlineWidth={0}
                  mono={true}
                />
                <OutlinedStageText
                  text={c.name}
                  x={0}
                  y={14}
                  fontSize={20}
                  fill="#FFFFFF"
                />
                <OutlinedStageText
                  text={c.trait}
                  x={0}
                  y={42}
                  fontSize={13}
                  fill="#FDE047"
                  mono={true}
                />
              </g>
            );
          })}

          <g transform={`translate(0, 178) scale(${pulse})`}>
            <rect
              x="-336"
              y="-34"
              width="672"
              height="68"
              rx="16"
              fill="#090E17"
              fillOpacity={0.96}
              stroke="#FACC15"
              strokeWidth="4.5"
            />
            <OutlinedStageText
              text="TULIS NAMA PRESIDEN PILIHANMU DI KOMENTAR!"
              x={0}
              y={9}
              fontSize={20}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'pasha_penjara_sekolah_board': {
      const f1 = springPop(progressIn(p, 0.05, 0.30), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.28, 0.54), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.52, 0.78), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.72, 0.94), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.2) * 0.025;

      const items = [
        {
          tag: '01',
          title: 'SIMULASI KONSEKUENSI HUKUM',
          sub: 'Bukan Penjara Nyata, Tapi Gambaran Masa Depan Pelaku',
          pop: f1,
          y: -92,
          accent: '#FACC15',
        },
        {
          tag: '02',
          title: 'EDUKASI RUTIN SEBELUM BELAJAR',
          sub: 'Putar Video Singkat & Arahan Polisi Soal Sanksi Bully',
          pop: f2,
          y: 8,
          accent: '#38BDF8',
        },
        {
          tag: '03',
          title: 'SINERGI LINTAS KEMENTERIAN',
          sub: 'KemenPPPA, Kemendikdasmen, Kemenag & Polri',
          pop: f3,
          y: 108,
          accent: '#4ADE80',
        },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-342"
            y="-236"
            width="684"
            height="488"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.95}
            stroke="#38BDF8"
            strokeWidth="4.5"
          />

          <g transform="translate(0, -182)">
            <OutlinedStageText
              text="KOMISI VIII DPR RI · BERSAMA MENTERI PPPA"
              x={0}
              y={-12}
              fontSize={16}
              fill="#7DD3FC"
              mono={true}
            />
            <OutlinedStageText
              text='3 POIN "PENJARA SEKOLAH"'
              x={0}
              y={22}
              fontSize={30}
              fill="#FACC15"
            />
          </g>

          {items.map((item) => (
            <g key={item.tag} transform={`translate(0, ${item.y}) scale(${item.pop})`}>
              <rect
                x="-310"
                y="-40"
                width="620"
                height="80"
                rx="14"
                fill="#111C2E"
                stroke={item.accent}
                strokeWidth="3"
              />
              <rect x="-294" y="-22" width="48" height="44" rx="10" fill={item.accent} />
              <OutlinedStageText
                text={item.tag}
                x={-270}
                y={8}
                fontSize={21}
                fill="#0B111C"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
              <OutlinedStageText
                text={item.title}
                x={-230}
                y={-6}
                textAnchor="start"
                fontSize={22}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={item.sub}
                x={-230}
                y={22}
                textAnchor="start"
                fontSize={14}
                fill="#CBD5E1"
              />
            </g>
          ))}

          <g transform={`translate(0, 198) scale(${foot * pulse})`}>
            <rect
              x="-296"
              y="-28"
              width="592"
              height="56"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="3"
            />
            <OutlinedStageText
              text="CEGAH KEKERASAN & PERUNDUNGAN MAUT PELAJAR"
              x={0}
              y={8}
              fontSize={18}
              fill="#FEF08A"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'pasha_penjara_sekolah_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#0284C7" stroke="#BAE6FD" strokeWidth="4" />
            <polygon points="-14,-70 -4,-60 16,-80 10,-86 -4,-72 -8,-76" fill="#FFFFFF" />
            <OutlinedStageText text="SETUJU" x={0} y={14} fontSize={35} fill="#FFFFFF" />
            <OutlinedStageText text="EFEK JERA VISUAL" x={0} y={66} fontSize={19} fill="#7DD3FC" />
            <OutlinedStageText
              text="PAHAMI SANKSI HUKUM"
              x={0}
              y={112}
              fontSize={15}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#14532D"
              stroke="#4ADE80"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#16A34A" stroke="#BBF7D0" strokeWidth="4" />
            <rect x="-5" y="-88" width="10" height="22" rx="4" fill="#FFFFFF" />
            <circle cx="0" cy="-54" r="5.5" fill="#FFFFFF" />
            <OutlinedStageText text="BIMBING" x={0} y={14} fontSize={34} fill="#FFFFFF" />
            <OutlinedStageText text="KONSELING HANGAT" x={0} y={66} fontSize={19} fill="#FDE047" />
            <OutlinedStageText
              text="PERAN GURU & ORTU"
              x={0}
              y={112}
              fontSize={15}
              fill="#BBF7D0"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "SETUJU" ATAU "BIMBING" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'suyudi_bersih_perwira_board': {
      const f1 = springPop(progressIn(p, 0.05, 0.30), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.28, 0.54), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.52, 0.78), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.72, 0.94), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.2) * 0.025;

      const items = [
        {
          tag: '01',
          title: 'IRJEN AHRIE SONTA NASUTION',
          sub: 'Eks Kadivkum Polri · Divonis PTDH 11 November 2026',
          pop: f1,
          y: -92,
          accent: '#FACC15',
        },
        {
          tag: '02',
          title: 'IRJEN EKO HADI SANTOSO',
          sub: 'Eks Kadiv TIK Polri · Divonis PTDH 17 November 2026',
          pop: f2,
          y: 8,
          accent: '#F87171',
        },
        {
          tag: '03',
          title: 'BRIGJEN TEDJO KUSUMO',
          sub: 'Eks Dirintel Densus 88 AT · Divonis PTDH 24 Nov 2026',
          pop: f3,
          y: 108,
          accent: '#38BDF8',
        },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-342"
            y="-236"
            width="684"
            height="488"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.95}
            stroke="#EF4444"
            strokeWidth="4.5"
          />

          <g transform="translate(0, -182)">
            <OutlinedStageText
              text="PEMBERSIHAN INTERNAL POLRI · NOVEMBER 2026"
              x={0}
              y={-12}
              fontSize={16}
              fill="#FCA5A5"
              mono={true}
            />
            <OutlinedStageText
              text="PERWIRA TINGGI DISANKSI PTDH"
              x={0}
              y={22}
              fontSize={29}
              fill="#FACC15"
            />
          </g>

          {items.map((item) => (
            <g key={item.tag} transform={`translate(0, ${item.y}) scale(${item.pop})`}>
              <rect
                x="-310"
                y="-40"
                width="620"
                height="80"
                rx="14"
                fill="#111C2E"
                stroke={item.accent}
                strokeWidth="3"
              />
              <rect x="-294" y="-22" width="48" height="44" rx="10" fill={item.accent} />
              <OutlinedStageText
                text={item.tag}
                x={-270}
                y={8}
                fontSize={21}
                fill="#0B111C"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
              <OutlinedStageText
                text={item.title}
                x={-230}
                y={-6}
                textAnchor="start"
                fontSize={22}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={item.sub}
                x={-230}
                y={22}
                textAnchor="start"
                fontSize={14}
                fill="#CBD5E1"
              />
            </g>
          ))}

          <g transform={`translate(0, 198) scale(${foot * pulse})`}>
            <rect
              x="-296"
              y="-28"
              width="592"
              height="56"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="3"
            />
            <OutlinedStageText
              text="SEJUMLAH PAMEN TURUT DISANKSI · SEBAGIAN BANDING"
              x={0}
              y={8}
              fontSize={17}
              fill="#FEF08A"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'suyudi_bersih_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#7F1D1D"
              stroke="#EF4444"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#DC2626" stroke="#FCA5A5" strokeWidth="4" />
            <rect x="-5" y="-88" width="10" height="22" rx="4" fill="#FFFFFF" />
            <circle cx="0" cy="-54" r="5.5" fill="#FFFFFF" />
            <OutlinedStageText text="BERSIH" x={0} y={14} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="SAPU GERBONG LAMA" x={0} y={66} fontSize={19} fill="#FDE047" />
            <OutlinedStageText
              text="TATA ULANG MERITOKRASI"
              x={0}
              y={112}
              fontSize={14}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#0284C7" stroke="#BAE6FD" strokeWidth="4" />
            <polygon points="-14,-70 -4,-60 16,-80 10,-86 -4,-72 -8,-76" fill="#FFFFFF" />
            <OutlinedStageText text="ADIL" x={0} y={14} fontSize={38} fill="#FFFFFF" />
            <OutlinedStageText text="KAWAL HAK BANDING" x={0} y={66} fontSize={19} fill="#7DD3FC" />
            <OutlinedStageText
              text="BUKTIKAN DI PENGADILAN"
              x={0}
              y={112}
              fontSize={14}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "BERSIH" ATAU "ADIL" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'listyo_ptdh_putusan_board': {
      const f1 = springPop(progressIn(p, 0.05, 0.30), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.28, 0.54), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.52, 0.78), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.72, 0.94), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.2) * 0.025;

      const items = [
        {
          tag: '01',
          title: 'DINYATAKAN PERBUATAN TERCELA',
          sub: 'Terbukti Langgar Etik Kasus Penyadapan & Makar',
          pop: f1,
          y: -92,
          accent: '#FACC15',
        },
        {
          tag: '02',
          title: 'DIJATUHI SANKSI PTDH POLRI',
          sub: 'Diputus In Absentia Usai 2 Kali Mangkir Sidang',
          pop: f2,
          y: 8,
          accent: '#F87171',
        },
        {
          tag: '03',
          title: 'FINAL & HAK PENSIUN GUGUR',
          sub: 'Tak Bisa Ajukan Banding & Tunjangan Pensiun Dicabut',
          pop: f3,
          y: 108,
          accent: '#38BDF8',
        },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-342"
            y="-236"
            width="684"
            height="488"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.95}
            stroke="#EF4444"
            strokeWidth="4.5"
          />

          <g transform="translate(0, -182)">
            <OutlinedStageText
              text="PUTUSAN SIDANG KKEP · DIVPROPAM MABES POLRI"
              x={0}
              y={-12}
              fontSize={16}
              fill="#FCA5A5"
              mono={true}
            />
            <OutlinedStageText
              text="AMAR VONIS LISTYO SIGIT"
              x={0}
              y={22}
              fontSize={30}
              fill="#FACC15"
            />
          </g>

          {items.map((item) => (
            <g key={item.tag} transform={`translate(0, ${item.y}) scale(${item.pop})`}>
              <rect
                x="-310"
                y="-40"
                width="620"
                height="80"
                rx="14"
                fill="#111C2E"
                stroke={item.accent}
                strokeWidth="3"
              />
              <rect x="-294" y="-22" width="48" height="44" rx="10" fill={item.accent} />
              <OutlinedStageText
                text={item.tag}
                x={-270}
                y={8}
                fontSize={21}
                fill="#0B111C"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
              <OutlinedStageText
                text={item.title}
                x={-230}
                y={-6}
                textAnchor="start"
                fontSize={22}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={item.sub}
                x={-230}
                y={22}
                textAnchor="start"
                fontSize={14}
                fill="#CBD5E1"
              />
            </g>
          ))}

          <g transform={`translate(0, 198) scale(${foot * pulse})`}>
            <rect
              x="-296"
              y="-28"
              width="592"
              height="56"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="3"
            />
            <OutlinedStageText
              text="HANYA TERIMA ASABRI & PENGEMBALIAN IURAN PENSIUN"
              x={0}
              y={8}
              fontSize={17}
              fill="#FEF08A"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'listyo_ptdh_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#14532D"
              stroke="#4ADE80"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#16A34A" stroke="#BBF7D0" strokeWidth="4" />
            <polygon points="-14,-70 -4,-60 16,-80 10,-86 -4,-72 -8,-76" fill="#FFFFFF" />
            <OutlinedStageText text="TEPAT" x={0} y={14} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="TEGAKKAN ETIK" x={0} y={66} fontSize={21} fill="#FDE047" />
            <OutlinedStageText
              text="SANKSI TEGAS PTDH"
              x={0}
              y={112}
              fontSize={15}
              fill="#BBF7D0"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#7F1D1D"
              stroke="#EF4444"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#DC2626" stroke="#FCA5A5" strokeWidth="4" />
            <rect x="-5" y="-88" width="10" height="22" rx="4" fill="#FFFFFF" />
            <circle cx="0" cy="-54" r="5.5" fill="#FFFFFF" />
            <OutlinedStageText text="PIDANA" x={0} y={14} fontSize={34} fill="#FFFFFF" />
            <OutlinedStageText text="KAWAL PENGADILAN" x={0} y={66} fontSize={19} fill="#FDE047" />
            <OutlinedStageText
              text="USUT LIMS & MAKAR"
              x={0}
              y={112}
              fontSize={15}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "TEPAT" ATAU "PIDANA" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'dasad_doa_pejabat_board': {
      const f1 = springPop(progressIn(p, 0.05, 0.30), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.28, 0.54), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.52, 0.78), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.72, 0.94), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.2) * 0.025;

      const items = [
        {
          tag: '01',
          title: 'LEMBUTKAN HATI PEJABAT',
          sub: 'Jauhkan dari Sifat Sombong & Serakah Saat Berkuasa',
          pop: f1,
          y: -92,
          accent: '#FACC15',
        },
        {
          tag: '02',
          title: 'JAGA INTEGRITAS KEBENARAN',
          sub: 'Jangan Korbankan Kebenaran Demi Kepentingan Politik',
          pop: f2,
          y: 8,
          accent: '#38BDF8',
        },
        {
          tag: '03',
          title: 'TOLAK KORUPSI & KHIANAT',
          sub: 'Jauhkan Pengkhianatan Negara & Pembenaran Salah',
          pop: f3,
          y: 108,
          accent: '#F87171',
        },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-342"
            y="-236"
            width="684"
            height="488"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.95}
            stroke="#FACC15"
            strokeWidth="4.5"
          />

          <g transform="translate(0, -182)">
            <OutlinedStageText
              text="DOA USTADZ DAS'AD LATIF · HUT KE-62 GOLKAR"
              x={0}
              y={-12}
              fontSize={16}
              fill="#FDE68A"
              mono={true}
            />
            <OutlinedStageText
              text="3 PESAN MORAL UNTUK PEJABAT"
              x={0}
              y={22}
              fontSize={29}
              fill="#FACC15"
            />
          </g>

          {items.map((item) => (
            <g key={item.tag} transform={`translate(0, ${item.y}) scale(${item.pop})`}>
              <rect
                x="-310"
                y="-40"
                width="620"
                height="80"
                rx="14"
                fill="#111C2E"
                stroke={item.accent}
                strokeWidth="3"
              />
              <rect x="-294" y="-22" width="48" height="44" rx="10" fill={item.accent} />
              <OutlinedStageText
                text={item.tag}
                x={-270}
                y={8}
                fontSize={21}
                fill="#0B111C"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
              <OutlinedStageText
                text={item.title}
                x={-230}
                y={-6}
                textAnchor="start"
                fontSize={22}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={item.sub}
                x={-230}
                y={22}
                textAnchor="start"
                fontSize={14}
                fill="#CBD5E1"
              />
            </g>
          ))}

          <g transform={`translate(0, 198) scale(${foot * pulse})`}>
            <rect
              x="-296"
              y="-28"
              width="592"
              height="56"
              rx="14"
              fill="#14532D"
              stroke="#4ADE80"
              strokeWidth="3"
            />
            <OutlinedStageText
              text="USAI DOA, PRABOWO LANGSUNG MEMELUK HANGAT"
              x={0}
              y={8}
              fontSize={18}
              fill="#DCFCE7"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'dasad_doa_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#7F1D1D"
              stroke="#EF4444"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#DC2626" stroke="#FCA5A5" strokeWidth="4" />
            <rect x="-5" y="-88" width="10" height="22" rx="4" fill="#FFFFFF" />
            <circle cx="0" cy="-54" r="5.5" fill="#FFFFFF" />
            <OutlinedStageText text="TEPAT" x={0} y={14} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="SENTILAN KERAS" x={0} y={66} fontSize={21} fill="#FDE047" />
            <OutlinedStageText
              text="TEGUR PEJABAT SOMBONG"
              x={0}
              y={112}
              fontSize={15}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#14532D"
              stroke="#4ADE80"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#16A34A" stroke="#BBF7D0" strokeWidth="4" />
            <polygon points="-14,-70 -4,-60 16,-80 10,-86 -4,-72 -8,-76" fill="#FFFFFF" />
            <OutlinedStageText text="PENGINGAT" x={0} y={14} fontSize={31} fill="#FFFFFF" />
            <OutlinedStageText text="MUHASABAH BERSAMA" x={0} y={66} fontSize={19} fill="#FDE047" />
            <OutlinedStageText
              text="JAUHI KHIANAT & KORUPSI"
              x={0}
              y={112}
              fontSize={15}
              fill="#BBF7D0"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "TEPAT" ATAU "PENGINGAT" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={21}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'bahlil_goda_cawapres_board': {
      const f1 = springPop(progressIn(p, 0.05, 0.30), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.28, 0.54), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.52, 0.78), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.72, 0.94), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.2) * 0.025;

      const items = [
        {
          tag: '01',
          title: 'GODAI SUGIONO DI KURSI VIP',
          sub: '"Cocok Juga Barang Ini... Suara 102 di Golkar"',
          pop: f1,
          y: -92,
          accent: '#FACC15',
        },
        {
          tag: '02',
          title: 'AJAK AMRAN SULAIMAN GABUNG',
          sub: 'Sebut Sahabat Paten & "Ayam Jantan dari Timur"',
          pop: f2,
          y: 8,
          accent: '#4ADE80',
        },
        {
          tag: '03',
          title: 'ANALOGI MAKMUM YANG BAIK',
          sub: 'Golkar Tegak Lurus Ikuti Pilihan Imam Prabowo',
          pop: f3,
          y: 108,
          accent: '#38BDF8',
        },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-342"
            y="-236"
            width="684"
            height="488"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.95}
            stroke="#FACC15"
            strokeWidth="4.5"
          />

          <g transform="translate(0, -176)">
            <g transform="translate(-260, 0)">
              <EntityEmblemWell id="GOLKAR" size={78} rx={12} showBorder={false} />
            </g>
            <OutlinedStageText
              text="HUT KE-62 PARTAI GOLKAR · SICC"
              x={-204}
              y={-12}
              textAnchor="start"
              fontSize={16}
              fill="#FDE68A"
              mono={true}
            />
            <OutlinedStageText
              text="KELAKAR BAHLIL KE CAWAPRES"
              x={-204}
              y={22}
              textAnchor="start"
              fontSize={28}
              fill="#FACC15"
            />
          </g>

          {items.map((item) => (
            <g key={item.tag} transform={`translate(0, ${item.y}) scale(${item.pop})`}>
              <rect
                x="-310"
                y="-40"
                width="620"
                height="80"
                rx="14"
                fill="#111C2E"
                stroke={item.accent}
                strokeWidth="3"
              />
              <rect x="-294" y="-22" width="48" height="44" rx="10" fill={item.accent} />
              <OutlinedStageText
                text={item.tag}
                x={-270}
                y={8}
                fontSize={21}
                fill="#0B111C"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
              <OutlinedStageText
                text={item.title}
                x={-230}
                y={-6}
                textAnchor="start"
                fontSize={22}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={item.sub}
                x={-230}
                y={22}
                textAnchor="start"
                fontSize={14}
                fill="#CBD5E1"
              />
            </g>
          ))}

          <g transform={`translate(0, 198) scale(${foot * pulse})`}>
            <rect
              x="-296"
              y="-28"
              width="592"
              height="56"
              rx="14"
              fill="#713F12"
              stroke="#FACC15"
              strokeWidth="3"
            />
            <OutlinedStageText
              text="102 KURSI GOLKAR SIAP KAWAL KEPUTUSAN PRESIDEN"
              x={0}
              y={8}
              fontSize={18}
              fill="#FEF08A"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'bahlil_cawapres_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="36" fill="#0284C7" stroke="#BAE6FD" strokeWidth="4" />
            <OutlinedStageText
              text="01"
              x={0}
              y={-60}
              fontSize={26}
              fill="#FFFFFF"
              outline="#000000"
              outlineWidth={0}
              mono={true}
            />
            <OutlinedStageText text="SUGIONO" x={0} y={14} fontSize={34} fill="#FFFFFF" />
            <OutlinedStageText text="TEMAN DISKUSI" x={0} y={66} fontSize={21} fill="#7DD3FC" />
            <OutlinedStageText
              text="MENKO PMK · GERINDRA"
              x={0}
              y={112}
              fontSize={15}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#14532D"
              stroke="#4ADE80"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="36" fill="#16A34A" stroke="#BBF7D0" strokeWidth="4" />
            <OutlinedStageText
              text="02"
              x={0}
              y={-60}
              fontSize={26}
              fill="#FFFFFF"
              outline="#000000"
              outlineWidth={0}
              mono={true}
            />
            <OutlinedStageText text="AMRAN" x={0} y={14} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="AYAM JANTAN" x={0} y={66} fontSize={21} fill="#FDE047" />
            <OutlinedStageText
              text="MENTAN · DARI TIMUR"
              x={0}
              y={112}
              fontSize={15}
              fill="#BBF7D0"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "SUGIONO" ATAU "AMRAN" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'prabowo_ancaman_fakta_board': {
      const f1 = springPop(progressIn(p, 0.05, 0.30), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.28, 0.54), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.52, 0.78), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.72, 0.94), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.2) * 0.025;

      const items = [
        {
          tag: '01',
          title: 'PERTEMUAN 3 OKTOBER 2024',
          sub: 'Disebut Terjadi Sebelum Pelantikan Presiden 20 Oktober',
          pop: f1,
          y: -92,
          accent: '#FACC15',
        },
        {
          tag: '02',
          title: 'DUGAAN PENYADAPAN & MAKAR',
          sub: 'Listyo Sigit Berstatus Tersangka Kasus LIMS Bareskrim',
          pop: f2,
          y: 8,
          accent: '#F87171',
        },
        {
          tag: '03',
          title: 'PEMBERANTASAN PRAKTIK ILEGAL',
          sub: 'Singgung Tambang Ilegal, Penyelundupan & Judi Online',
          pop: f3,
          y: 108,
          accent: '#38BDF8',
        },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-342"
            y="-236"
            width="684"
            height="488"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.95}
            stroke="#EF4444"
            strokeWidth="4.5"
          />

          <g transform="translate(0, -182)">
            <OutlinedStageText
              text="POIN PIDATO HUT KE-62 GOLKAR · SICC"
              x={0}
              y={-12}
              fontSize={16}
              fill="#FCA5A5"
              mono={true}
            />
            <OutlinedStageText
              text="KRONOLOGI PENGUNGKAPAN"
              x={0}
              y={22}
              fontSize={30}
              fill="#FACC15"
            />
          </g>

          {items.map((item) => (
            <g key={item.tag} transform={`translate(0, ${item.y}) scale(${item.pop})`}>
              <rect
                x="-310"
                y="-40"
                width="620"
                height="80"
                rx="14"
                fill="#111C2E"
                stroke={item.accent}
                strokeWidth="3"
              />
              <rect x="-294" y="-22" width="48" height="44" rx="10" fill={item.accent} />
              <OutlinedStageText
                text={item.tag}
                x={-270}
                y={8}
                fontSize={21}
                fill="#0B111C"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
              <OutlinedStageText
                text={item.title}
                x={-230}
                y={-6}
                textAnchor="start"
                fontSize={22}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={item.sub}
                x={-230}
                y={22}
                textAnchor="start"
                fontSize={14}
                fill="#CBD5E1"
              />
            </g>
          ))}

          <g transform={`translate(0, 198) scale(${foot * pulse})`}>
            <rect
              x="-296"
              y="-28"
              width="592"
              height="56"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="3"
            />
            <OutlinedStageText
              text="PRABOWO: SIAP MATI UNTUK BANGSA & NEGARA"
              x={0}
              y={8}
              fontSize={19}
              fill="#FEF08A"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'prabowo_ancaman_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#7F1D1D"
              stroke="#EF4444"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#DC2626" stroke="#FCA5A5" strokeWidth="4" />
            <rect x="-5" y="-88" width="10" height="22" rx="4" fill="#FFFFFF" />
            <circle cx="0" cy="-54" r="5.5" fill="#FFFFFF" />
            <OutlinedStageText text="BONGKAR" x={0} y={14} fontSize={34} fill="#FFFFFF" />
            <OutlinedStageText text="SIDANG TERBUKA" x={0} y={66} fontSize={21} fill="#FDE047" />
            <OutlinedStageText
              text="BUKA FAKTA KE PUBLIK"
              x={0}
              y={112}
              fontSize={15}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-146"
              width="280"
              height="292"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-70" r="34" fill="#0284C7" stroke="#BAE6FD" strokeWidth="4" />
            <polygon points="-14,-70 -4,-60 16,-80 10,-86 -4,-72 -8,-76" fill="#FFFFFF" />
            <OutlinedStageText text="KAWAL" x={0} y={14} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="PROSES HUKUM" x={0} y={66} fontSize={21} fill="#7DD3FC" />
            <OutlinedStageText
              text="TUNGGU BERKAS RESMI"
              x={0}
              y={112}
              fontSize={15}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "BONGKAR" ATAU "KAWAL" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'sugiono_menang_factors_board': {
      const f1 = springPop(progressIn(p, 0.04, 0.26), 5.6, 13.0);
      const f2 = springPop(progressIn(p, 0.20, 0.44), 5.6, 13.0);
      const f3 = springPop(progressIn(p, 0.38, 0.62), 5.6, 13.0);
      const f4 = springPop(progressIn(p, 0.56, 0.80), 5.6, 13.0);

      const factors = [
        { num: '1', title: 'PREFERENSI PRESIDEN', sub: 'Koalisi Baca & Ikuti Arah Dukungan Prabowo', pop: f1, y: -74 },
        { num: '2', title: 'STABILITAS KOALISI', sub: 'Hindari Gesekan Jika Gerindra Solid ke Sugiono', pop: f2, y: 12 },
        { num: '3', title: 'AMAN ELEKTORAL 2029', sub: 'Tak Ancam Ambisi Elite Partai Koalisi Lain', pop: f3, y: 98 },
        { num: '4', title: 'KETERUKURAN POLITIK', sub: 'Sikap Lebih Mudah Diprediksi di Gerindra', pop: f4, y: 184 },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-340"
            y="-236"
            width="680"
            height="488"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.95}
            stroke="#38BDF8"
            strokeWidth="4.5"
          />

          <g transform="translate(0, -172)">
            <g transform="translate(-262, 0)">
              <EntityEmblemWell id="GERINDRA" size={76} rx={12} showBorder={false} />
            </g>
            <OutlinedStageText
              text="ANALISIS POLTRACKING INDONESIA"
              x={-204}
              y={-12}
              textAnchor="start"
              fontSize={16}
              fill="#7DD3FC"
              mono={true}
            />
            <OutlinedStageText
              text="4 PERTIMBANGAN KOALISI"
              x={-204}
              y={22}
              textAnchor="start"
              fontSize={29}
              fill="#FACC15"
            />
          </g>

          {factors.map((ft) => (
            <g key={ft.num} transform={`translate(0, ${ft.y}) scale(${ft.pop})`}>
              <rect
                x="-310"
                y="-34"
                width="620"
                height="68"
                rx="13"
                fill="#0F294A"
                stroke="#38BDF8"
                strokeWidth="2.8"
              />
              <circle cx="-268" cy="0" r="21" fill="#FACC15" />
              <OutlinedStageText
                text={ft.num}
                x={-268}
                y={8}
                fontSize={22}
                fill="#0F172A"
                outline="#FFFFFF"
                outlineWidth={0}
              />
              <OutlinedStageText
                text={ft.title}
                x={-230}
                y={-5}
                textAnchor="start"
                fontSize={21}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={ft.sub}
                x={-230}
                y={21}
                textAnchor="start"
                fontSize={14}
                fill="#BAE6FD"
              />
            </g>
          ))}
        </g>
      );
    }

    case 'sugiono_menang_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <g transform="translate(0, -68)">
              <EntityEmblemWell id="GERINDRA" size={88} rx={14} showBorder={false} />
            </g>
            <OutlinedStageText text="SUGIONO" x={0} y={24} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="STABIL & TERUKUR" x={0} y={76} fontSize={21} fill="#7DD3FC" />
            <OutlinedStageText
              text="AMAN RIVALITAS 2029"
              x={0}
              y={120}
              fontSize={15}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#14532D"
              stroke="#4ADE80"
              strokeWidth="7"
            />
            <g transform="translate(0, -68)">
              <EntityEmblemWell id="DPD" size={92} rx={14} showBorder={false} />
            </g>
            <OutlinedStageText text="AMRAN" x={0} y={24} fontSize={38} fill="#FFFFFF" />
            <OutlinedStageText text="TEKNOKRAT PANGAN" x={0} y={76} fontSize={21} fill="#FDE047" />
            <OutlinedStageText
              text="JEJARING INDEPENDEN"
              x={0}
              y={120}
              fontSize={15}
              fill="#BBF7D0"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "SUGIONO" ATAU "AMRAN" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'isam_klarifikasi_board': {
      const n1 = springPop(progressIn(p, 0.04, 0.30), 5.6, 13.0);
      const n2 = springPop(progressIn(p, 0.24, 0.50), 5.6, 13.0);
      const n3 = springPop(progressIn(p, 0.44, 0.70), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.64, 0.90), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.5) * 0.025;

      const points = [
        { num: '1', title: 'DIKENAL SETELAH SUKSES', sub: 'Hubungan Kekerabatan, Baru Kenal Saat Sudah Kaya', pop: n1, y: -62 },
        { num: '2', title: 'SAWIT & BATU BARA SWASTA', sub: 'Bisnis Sudah Jalan Jauh Sebelum Amran Jadi Mentan', pop: n2, y: 28 },
        { num: '3', title: 'BUKAN DARI UANG APBN', sub: 'Tegas Membantah Proyek Negara & Bantuan Pertanian', pop: n3, y: 118 },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-340"
            y="-228"
            width="680"
            height="472"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.95}
            stroke="#FACC15"
            strokeWidth="4.5"
          />

          <OutlinedStageText
            text="KLARIFIKASI TERBUKA MENTAN AMRAN"
            x={0}
            y={-174}
            fontSize={17}
            fill="#7DD3FC"
            mono={true}
          />
          <OutlinedStageText
            text="FAKTA SOAL HAJI ISAM & APBN"
            x={0}
            y={-136}
            fontSize={29}
            fill="#FACC15"
          />

          {points.map((pt) => (
            <g key={pt.num} transform={`translate(0, ${pt.y}) scale(${pt.pop})`}>
              <rect
                x="-310"
                y="-38"
                width="620"
                height="76"
                rx="14"
                fill="#0F294A"
                stroke="#38BDF8"
                strokeWidth="3"
              />
              <circle cx="-266" cy="0" r="24" fill="#FACC15" />
              <OutlinedStageText
                text={pt.num}
                x={-266}
                y={9}
                fontSize={24}
                fill="#0F172A"
                outline="#FFFFFF"
                outlineWidth={0}
              />
              <OutlinedStageText
                text={pt.title}
                x={-224}
                y={-5}
                textAnchor="start"
                fontSize={23}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={pt.sub}
                x={-224}
                y={23}
                textAnchor="start"
                fontSize={15}
                fill="#BAE6FD"
              />
            </g>
          ))}

          {foot > 0.02 && (
            <g transform={`translate(0, 198) scale(${foot * pulse})`}>
              <rect x="-310" y="-28" width="620" height="56" rx="12" fill="#7F1D1D" stroke="#F87171" strokeWidth="3.5" />
              <OutlinedStageText
                text="HERAN: MENGAPA HANYA SATU PENGUSAHA YANG DISOROT?"
                x={0}
                y={8}
                fontSize={17}
                fill="#FEF08A"
                mono={true}
              />
            </g>
          )}
        </g>
      );
    }

    case 'isam_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#14532D"
              stroke="#4ADE80"
              strokeWidth="7"
            />
            <circle cx="0" cy="-68" r="42" fill="#FEF9C3" />
            <OutlinedStageText
              text="NOL"
              x={0}
              y={-58}
              fontSize={28}
              fill="#14532D"
              outline="#FFFFFF"
              outlineWidth={0}
            />
            <OutlinedStageText text="WAJAR" x={0} y={24} fontSize={38} fill="#FFFFFF" />
            <OutlinedStageText text="BISNIS SWASTA" x={0} y={76} fontSize={21} fill="#86EFAC" />
            <OutlinedStageText
              text="BUKAN DANA APBN"
              x={0}
              y={120}
              fontSize={16}
              fill="#BBF7D0"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#7F1D1D"
              stroke="#F87171"
              strokeWidth="7"
            />
            <circle cx="0" cy="-68" r="42" fill="#FEF9C3" />
            <OutlinedStageText
              text="CEK"
              x={0}
              y={-58}
              fontSize={28}
              fill="#991B1B"
              outline="#FFFFFF"
              outlineWidth={0}
            />
            <OutlinedStageText text="AWASI" x={0} y={24} fontSize={38} fill="#FFFFFF" />
            <OutlinedStageText text="CEGAH KONFLIK" x={0} y={76} fontSize={21} fill="#FDE047" />
            <OutlinedStageText
              text="TRANSPARANSI PUBLIK"
              x={0}
              y={120}
              fontSize={15}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "WAJAR" ATAU "AWASI" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'mekanisme_pasal8_overlay': {
      const headerPop = springPop(progressIn(p, 0.02, 0.30), 5.8, 13.5);
      const card1 = springPop(progressIn(p, 0.24, 0.52), 5.8, 13.5);
      const card2 = springPop(progressIn(p, 0.46, 0.76), 5.8, 13.5);

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-345"
            y="-208"
            width="690"
            height="416"
            rx="24"
            fill="#090F1A"
            fillOpacity={0.88}
            stroke="#FACC15"
            strokeOpacity={0.75}
            strokeWidth="3.5"
          />

          {/* Top Header with MPR Logo */}
          <g transform={`translate(0, -130) scale(${headerPop})`}>
            <rect
              x="-316"
              y="-50"
              width="632"
              height="100"
              rx="16"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="3"
            />
            <g transform="translate(-248, 0)">
              <EntityEmblemWell id="MPR" size={82} rx={12} />
            </g>
            <OutlinedStageText
              text="KONSTITUSI · TANPA PEMILU TPS"
              x={-186}
              y={-14}
              textAnchor="start"
              fontSize={16}
              fill="#FDE047"
              mono={true}
            />
            <OutlinedStageText
              text="PASAL 8 AYAT (2) UUD 1945"
              x={-186}
              y={20}
              textAnchor="start"
              fontSize={29}
              fill="#FFFFFF"
            />
          </g>

          {/* Row 1: Tidak Ada Pemilu Ulang */}
          <g transform={`translate(0, -4) scale(${card1})`}>
            <rect
              x="-316"
              y="-48"
              width="632"
              height="96"
              rx="14"
              fill="#7F1D1D"
              fillOpacity={0.95}
              stroke="#F87171"
              strokeWidth="3.5"
            />
            <OutlinedStageText
              text="TIDAK ADA PEMILU ULANG RAKYAT"
              x={0}
              y={-6}
              fontSize={24}
              fill="#FFFFFF"
            />
            <OutlinedStageText
              text="Mandat Pengisian Diserahkan ke Sidang MPR RI"
              x={0}
              y={26}
              fontSize={17}
              fill="#FECACA"
              mono={true}
            />
          </g>

          {/* Row 2: Presiden Usulkan 2 Nama */}
          <g transform={`translate(0, 118) scale(${card2})`}>
            <rect
              x="-316"
              y="-52"
              width="632"
              height="104"
              rx="14"
              fill="#1E3A8A"
              fillOpacity={0.95}
              stroke="#38BDF8"
              strokeWidth="3.5"
            />
            <OutlinedStageText
              text="HAK USUL PRESIDEN PRABOWO:"
              x={0}
              y={-14}
              fontSize={16}
              fill="#BAE6FD"
              mono={true}
            />
            <OutlinedStageText
              text="AJUKAN 2 NAMA KANDIDAT KE MPR"
              x={0}
              y={20}
              fontSize={25}
              fill="#FDE047"
            />
          </g>
        </g>
      );
    }

    case 'mekanisme_alur_board': {
      const n1 = springPop(progressIn(p, 0.04, 0.30), 5.6, 13.0);
      const n2 = springPop(progressIn(p, 0.24, 0.50), 5.6, 13.0);
      const n3 = springPop(progressIn(p, 0.44, 0.70), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.64, 0.90), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.5) * 0.025;

      const steps = [
        { num: '1', title: 'PRESIDEN USULKAN 2 NAMA', sub: 'Wajib Diserahkan Min. 14 Hari Sebelum Sidang', pop: n1, y: -62 },
        { num: '2', title: 'VERIFIKASI PERSYARATAN MPR', sub: 'Panitia Ad Hoc Cek Berkas & Kesediaan Calon', pop: n2, y: 28 },
        { num: '3', title: 'VOTING PARIPURNA MPR RI', sub: 'Selambatnya 60 Hari · Suara Terbanyak Menang', pop: n3, y: 118 },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-340"
            y="-228"
            width="680"
            height="472"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.95}
            stroke="#FACC15"
            strokeWidth="4.5"
          />

          <g transform="translate(0, -158)">
            <g transform="translate(-262, 0)">
              <EntityEmblemWell id="MPR" size={82} rx={12} />
            </g>
            <OutlinedStageText
              text="UU MD3 & TATA TERTIB MPR RI"
              x={-196}
              y={-14}
              textAnchor="start"
              fontSize={17}
              fill="#7DD3FC"
              mono={true}
            />
            <OutlinedStageText
              text="3 TAHAP PILIH WAPRES BARU"
              x={-196}
              y={22}
              textAnchor="start"
              fontSize={29}
              fill="#FACC15"
            />
          </g>

          {steps.map((st) => (
            <g key={st.num} transform={`translate(0, ${st.y}) scale(${st.pop})`}>
              <rect
                x="-310"
                y="-38"
                width="620"
                height="76"
                rx="14"
                fill="#0F294A"
                stroke="#38BDF8"
                strokeWidth="3"
              />
              <circle cx="-266" cy="0" r="24" fill="#FACC15" />
              <OutlinedStageText
                text={st.num}
                x={-266}
                y={9}
                fontSize={24}
                fill="#0F172A"
                outline="#FFFFFF"
                outlineWidth={0}
              />
              <OutlinedStageText
                text={st.title}
                x={-224}
                y={-5}
                textAnchor="start"
                fontSize={23}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={st.sub}
                x={-224}
                y={23}
                textAnchor="start"
                fontSize={15}
                fill="#BAE6FD"
              />
            </g>
          ))}

          {foot > 0.02 && (
            <g transform={`translate(0, 198) scale(${foot * pulse})`}>
              <rect x="-310" y="-28" width="620" height="56" rx="12" fill="#14532D" stroke="#4ADE80" strokeWidth="3.5" />
              <OutlinedStageText
                text="DILANTIK UNTUK SISA MASA JABATAN 2024–2029!"
                x={0}
                y={8}
                fontSize={19}
                fill="#FEF08A"
                mono={true}
              />
            </g>
          )}
        </g>
      );
    }

    case 'mekanisme_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <g transform="translate(0, -68)">
              <EntityEmblemWell id="MPR" size={92} rx={14} />
            </g>
            <OutlinedStageText text="MPR" x={0} y={24} fontSize={40} fill="#FFFFFF" />
            <OutlinedStageText text="SESUAI UUD 1945" x={0} y={76} fontSize={21} fill="#7DD3FC" />
            <OutlinedStageText
              text="CEPAT & HEMAT BIAYA"
              x={0}
              y={120}
              fontSize={16}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#7F1D1D"
              stroke="#F87171"
              strokeWidth="7"
            />
            <g transform="translate(0, -68)">
              <EntityEmblemWell id="ID" size={92} rx={14} />
            </g>
            <OutlinedStageText text="PEMILU" x={0} y={24} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="PILIHAN RAKYAT" x={0} y={76} fontSize={21} fill="#FDE047" />
            <OutlinedStageText
              text="SUARA LANGSUNG TPS"
              x={0}
              y={120}
              fontSize={16}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "MPR" ATAU "PEMILU" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'demokrat_somasi_channels': {
      const headerPop = springPop(progressIn(p, 0.02, 0.28), 5.8, 13.5);
      const c1 = springPop(progressIn(p, 0.22, 0.46), 5.8, 13.5);
      const c2 = springPop(progressIn(p, 0.36, 0.60), 5.8, 13.5);
      const c3 = springPop(progressIn(p, 0.50, 0.74), 5.8, 13.5);
      const warnPop = springPop(progressIn(p, 0.66, 0.90), 5.6, 13.0);

      const channels = [
        { num: '01', name: 'DANGKAL POLITIK', note: 'Tuding SBY Temui Jokowi Bahas 2029', pop: c1, y: -50 },
        { num: '02', name: 'BERITA SEMAMPIR', note: 'Hoaks Kunjungan SBY ke Solo', pop: c2, y: 38 },
        { num: '03', name: 'TINTA KAHIYANG', note: 'Isu AHY–Jokowi, Seret Gibran & Kaesang', pop: c3, y: 126 },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-345"
            y="-228"
            width="690"
            height="482"
            rx="24"
            fill="#090F1A"
            fillOpacity={0.90}
            stroke="#38BDF8"
            strokeOpacity={0.75}
            strokeWidth="3.5"
          />

          {/* Top Header with Official Demokrat Logo */}
          <g transform={`translate(0, -156) scale(${headerPop})`}>
            <rect
              x="-316"
              y="-52"
              width="632"
              height="104"
              rx="16"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="3"
            />
            <g transform="translate(-248, 0)">
              <EntityEmblemWell id="DEMOKRAT" size={84} rx={12} />
            </g>
            <OutlinedStageText
              text="SOMASI RESMI · 27 NOV 2026"
              x={-186}
              y={-16}
              textAnchor="start"
              fontSize={16}
              fill="#7DD3FC"
              mono={true}
            />
            <OutlinedStageText
              text="3 KANAL YOUTUBE DILAPORKAN"
              x={-186}
              y={18}
              textAnchor="start"
              fontSize={26}
              fill="#FFFFFF"
            />
          </g>

          {/* 3 Somasi Targets */}
          {channels.map((ch) => (
            <g key={ch.num} transform={`translate(0, ${ch.y}) scale(${ch.pop})`}>
              <rect
                x="-316"
                y="-38"
                width="632"
                height="76"
                rx="14"
                fill="#450A0A"
                fillOpacity={0.94}
                stroke="#F87171"
                strokeWidth="3"
              />
              <rect x="-296" y="-22" width="52" height="44" rx="10" fill="#DC2626" />
              <OutlinedStageText
                text={ch.num}
                x={-270}
                y={8}
                fontSize={22}
                fill="#FFFFFF"
                mono={true}
              />
              <OutlinedStageText
                text={`@${ch.name}`}
                x={-226}
                y={-6}
                textAnchor="start"
                fontSize={22}
                fill="#FDE047"
              />
              <OutlinedStageText
                text={ch.note}
                x={-226}
                y={22}
                textAnchor="start"
                fontSize={16}
                fill="#FECACA"
              />
              <rect x="210" y="-18" width="90" height="36" rx="8" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="2" />
              <OutlinedStageText text="HOAKS!" x={255} y={7} fontSize={15} fill="#FFFFFF" mono={true} />
            </g>
          ))}

          {warnPop > 0.02 && (
            <g transform={`translate(0, 204) scale(${warnPop})`}>
              <rect x="-316" y="-26" width="632" height="52" rx="12" fill="#991B1B" stroke="#FACC15" strokeWidth="3" />
              <OutlinedStageText
                text="DIBANTAH KERAS: FITNAH TIDAK BERDASAR!"
                x={0}
                y={7}
                fontSize={19}
                fill="#FEF08A"
                mono={true}
              />
            </g>
          )}
        </g>
      );
    }

    case 'demokrat_tuntutan_board': {
      const n1 = springPop(progressIn(p, 0.04, 0.30), 5.6, 13.0);
      const n2 = springPop(progressIn(p, 0.24, 0.50), 5.6, 13.0);
      const n3 = springPop(progressIn(p, 0.44, 0.70), 5.6, 13.0);
      const foot = springPop(progressIn(p, 0.64, 0.90), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.5) * 0.025;

      const items = [
        { num: '1', title: 'MINTA MAAF TERBUKA', sub: 'Di Kanal YouTube & Media Nasional', pop: n1, y: -62 },
        { num: '2', title: 'HAPUS KONTEN FITNAH', sub: 'Takedown Permanen Video Hoaks Solo', pop: n2, y: 28 },
        { num: '3', title: 'HENTIKAN NARASI BOHONG', sub: 'Stop Sebar Isu Koalisi SBY–Jokowi', pop: n3, y: 118 },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-340"
            y="-228"
            width="680"
            height="472"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.95}
            stroke="#FACC15"
            strokeWidth="4.5"
          />

          {/* Top Demokrat Badge Header */}
          <g transform="translate(0, -158)">
            <g transform="translate(-262, 0)">
              <EntityEmblemWell id="DEMOKRAT" size={82} rx={12} />
            </g>
            <OutlinedStageText
              text="ULTIMATUM HUKUM DEMOKRAT"
              x={-196}
              y={-14}
              textAnchor="start"
              fontSize={17}
              fill="#7DD3FC"
              mono={true}
            />
            <OutlinedStageText
              text="TENGGAT 3×24 JAM!"
              x={-196}
              y={22}
              textAnchor="start"
              fontSize={32}
              fill="#FACC15"
            />
          </g>

          {items.map((it) => (
            <g key={it.num} transform={`translate(0, ${it.y}) scale(${it.pop})`}>
              <rect
                x="-310"
                y="-38"
                width="620"
                height="76"
                rx="14"
                fill="#0F294A"
                stroke="#38BDF8"
                strokeWidth="3"
              />
              <circle cx="-266" cy="0" r="24" fill="#FACC15" />
              <OutlinedStageText
                text={it.num}
                x={-266}
                y={9}
                fontSize={24}
                fill="#0F172A"
                outline="#FFFFFF"
                outlineWidth={0}
              />
              <OutlinedStageText
                text={it.title}
                x={-224}
                y={-5}
                textAnchor="start"
                fontSize={23}
                fill="#FFFFFF"
              />
              <OutlinedStageText
                text={it.sub}
                x={-224}
                y={23}
                textAnchor="start"
                fontSize={16}
                fill="#BAE6FD"
              />
            </g>
          ))}

          {foot > 0.02 && (
            <g transform={`translate(0, 198) scale(${foot * pulse})`}>
              <rect x="-310" y="-28" width="620" height="56" rx="12" fill="#991B1B" stroke="#F87171" strokeWidth="3.5" />
              <OutlinedStageText
                text="ABAIKAN SOMASI = PIDANA UU ITE & KUHP!"
                x={0}
                y={8}
                fontSize={20}
                fill="#FDE047"
                mono={true}
              />
            </g>
          )}
        </g>
      );
    }

    case 'demokrat_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <g transform="translate(0, -68)">
              <EntityEmblemWell id="DEMOKRAT" size={92} rx={14} />
            </g>
            <OutlinedStageText text="PROSES" x={0} y={24} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="PIDANA UU ITE" x={0} y={76} fontSize={23} fill="#7DD3FC" />
            <OutlinedStageText
              text="EFEK JERA HOAKS"
              x={0}
              y={120}
              fontSize={16}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#7F1D1D"
              stroke="#F87171"
              strokeWidth="7"
            />
            <g transform="translate(0, -68)">
              <rect x="-46" y="-46" width="92" height="92" rx="14" fill="#FEF9C3" stroke="#FACC15" strokeWidth="3" />
              <OutlinedStageText
                text="3×24"
                x={0}
                y={-2}
                fontSize={30}
                fill="#991B1B"
                outline="#FFFFFF"
                outlineWidth={0}
              />
              <OutlinedStageText
                text="JAM"
                x={0}
                y={26}
                fontSize={18}
                fill="#B91C1C"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
            </g>
            <OutlinedStageText text="MAAF" x={0} y={24} fontSize={38} fill="#FFFFFF" />
            <OutlinedStageText text="HAPUS VIDEO" x={0} y={76} fontSize={22} fill="#FDE047" />
            <OutlinedStageText
              text="KLARIFIKASI TERBUKA"
              x={0}
              y={120}
              fontSize={16}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "PROSES" ATAU "MAAF" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'wapres_blok_sugiono_logos': {
      const heroPop = springPop(progressIn(p, 0.02, 0.34), 5.8, 13.5);
      const c1 = springPop(progressIn(p, 0.34, 0.58), 5.8, 13.5);
      const c2 = springPop(progressIn(p, 0.46, 0.70), 5.8, 13.5);
      const c3 = springPop(progressIn(p, 0.58, 0.82), 5.8, 13.5);
      const allies: Array<{ id: EntityEmblemId; pop: number; cx: number }> = [
        { id: 'NASDEM', pop: c1, cx: -214 },
        { id: 'GOLKAR', pop: c2, cx: 0 },
        { id: 'PAN', pop: c3, cx: 214 },
      ];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-345"
            y="-218"
            width="690"
            height="436"
            rx="24"
            fill="#090F1A"
            fillOpacity={0.86}
            stroke="#38BDF8"
            strokeOpacity={0.55}
            strokeWidth="3.5"
          />
          <OutlinedStageText
            text="BLOK SUGIONO · KONSOLIDASI KOALISI"
            x={0}
            y={-174}
            fontSize={20}
            fill="#7DD3FC"
            mono={true}
          />

          {/* Featured Hero Card: Gerindra All Out */}
          <g transform={`translate(0, -76) scale(${heroPop})`}>
            <rect
              x="-310"
              y="-66"
              width="620"
              height="132"
              rx="18"
              fill="#7F1D1D"
              fillOpacity={0.94}
              stroke="#FACC15"
              strokeWidth="4"
            />
            <g transform="translate(-228, 0)">
              <EntityEmblemWell id="GERINDRA" size={102} rx={14} />
            </g>
            <OutlinedStageText
              text="UTAMA · ALL OUT"
              x={-152}
              y={-22}
              textAnchor="start"
              fontSize={16}
              fill="#FDE047"
              mono={true}
            />
            <OutlinedStageText
              text="PARTAI GERINDRA"
              x={-152}
              y={14}
              textAnchor="start"
              fontSize={32}
              fill="#FFFFFF"
            />
            <OutlinedStageText
              text="Amankan Suara Sekjen Sugiono"
              x={-152}
              y={44}
              textAnchor="start"
              fontSize={18}
              fill="#FECACA"
            />
          </g>

          {/* Staggered 3 Coalition Signals: NasDem, Golkar, PAN */}
          {allies.map((ally) => {
            const meta = ENTITY_EMBLEMS[ally.id];
            return (
              <g key={ally.id} transform={`translate(${ally.cx}, 102) scale(${ally.pop})`}>
                <rect
                  x="-96"
                  y="-92"
                  width="192"
                  height="184"
                  rx="18"
                  fill="#0F1C33"
                  fillOpacity={0.95}
                  stroke={meta.accentColor}
                  strokeWidth="3.5"
                />
                <g transform="translate(0, -24)">
                  <EntityEmblemWell id={ally.id} size={94} rx={14} />
                </g>
                <OutlinedStageText
                  text={meta.label}
                  x={0}
                  y={52}
                  fontSize={22}
                  fill="#FFFFFF"
                />
                <OutlinedStageText
                  text="SINYAL KUAT"
                  x={0}
                  y={76}
                  fontSize={14}
                  fill={meta.accentColor}
                  mono={true}
                />
              </g>
            );
          })}
        </g>
      );
    }

    case 'wapres_peta_dukungan_board': {
      const n1 = springPop(progressIn(p, 0.02, 0.34), 5.6, 13.0);
      const n2 = springPop(progressIn(p, 0.24, 0.56), 5.6, 13.0);
      const n3 = springPop(progressIn(p, 0.46, 0.78), 5.6, 13.0);
      const blokSugionoLogos: EntityEmblemId[] = ['GERINDRA', 'NASDEM', 'GOLKAR', 'PAN'];
      const penentuLogos: EntityEmblemId[] = ['PDIP', 'DEMOKRAT', 'PKB', 'PKS'];

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-340"
            y="-214"
            width="680"
            height="428"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.94}
            stroke="#FACC15"
            strokeWidth="4.5"
          />
          <OutlinedStageText
            text="PETA KOALISI MPR RI · MENUJU 11 DESEMBER 2026"
            x={0}
            y={-166}
            fontSize={18}
            fill="#FDE047"
            mono={true}
          />

          {/* Row 1: Blok Sugiono + 4 Logos */}
          <g transform={`translate(0, -90) scale(${n1})`}>
            <rect x="-314" y="-46" width="628" height="92" rx="14" fill="#0F294A" stroke="#38BDF8" strokeWidth="3" />
            <OutlinedStageText
              text="BLOK SUGIONO (MENKO PMK):"
              x={-294}
              y={-12}
              textAnchor="start"
              fontSize={16}
              fill="#7DD3FC"
              mono={true}
            />
            <OutlinedStageText
              text="Gerindra + NasDem, Golkar & PAN"
              x={-294}
              y={20}
              textAnchor="start"
              fontSize={19}
              fill="#FFFFFF"
            />
            {blokSugionoLogos.map((id, idx) => (
              <g key={id} transform={`translate(${96 + idx * 62}, 0)`}>
                <EntityEmblemWell id={id} size={54} rx={10} />
              </g>
            ))}
          </g>

          {/* Row 2: Blok Amran + DPD RI Emblem */}
          <g transform={`translate(0, 14) scale(${n2})`}>
            <rect x="-314" y="-46" width="628" height="92" rx="14" fill="#14532D" stroke="#4ADE80" strokeWidth="3" />
            <OutlinedStageText
              text="BLOK AMRAN SULAIMAN (MENTAN):"
              x={-294}
              y={-12}
              textAnchor="start"
              fontSize={16}
              fill="#86EFAC"
              mono={true}
            />
            <OutlinedStageText
              text="Dilirik Tokoh DPD RI · Kuat Pangan & Timur"
              x={-294}
              y={20}
              textAnchor="start"
              fontSize={19}
              fill="#FFFFFF"
            />
            <g transform="translate(268, 0)">
              <EntityEmblemWell id="DPD" size={68} rx={12} />
            </g>
          </g>

          {/* Row 3: 4 Partai Penentu + 4 Logos */}
          <g transform={`translate(0, 120) scale(${n3})`}>
            <rect x="-314" y="-48" width="628" height="96" rx="14" fill="#78350F" stroke="#F59E0B" strokeWidth="3.5" />
            <OutlinedStageText
              text="MASIH MENIMBANG SIKAP FINAL:"
              x={-294}
              y={-12}
              textAnchor="start"
              fontSize={16}
              fill="#FDE68A"
              mono={true}
            />
            <OutlinedStageText
              text="PDIP · Demokrat · PKB · PKS"
              x={-294}
              y={20}
              textAnchor="start"
              fontSize={20}
              fill="#FDE047"
            />
            {penentuLogos.map((id, idx) => (
              <g key={id} transform={`translate(${96 + idx * 62}, 0)`}>
                <EntityEmblemWell id={id} size={54} rx={10} />
              </g>
            ))}
          </g>
        </g>
      );
    }

    case 'wapres_empat_partai_logos': {
      const cards: Array<{ id: EntityEmblemId; sub: string; cx: number; cy: number; tStart: number }> = [
        { id: 'PDIP', sub: 'ARAHAN MEGAWATI', cx: -158, cy: -82, tStart: 0.04 },
        { id: 'DEMOKRAT', sub: 'SIKAP AHY', cx: 158, cy: -82, tStart: 0.16 },
        { id: 'PKB', sub: 'CAK IMIN & KIAI', cx: -158, cy: 62, tStart: 0.28 },
        { id: 'PKS', sub: 'MAJELIS SYURO', cx: 158, cy: 62, tStart: 0.40 },
      ];
      const condPop = springPop(progressIn(p, 0.54, 0.86), 5.6, 13.0);
      const shiftUp = lerp(0, -48, easeOutCubic(progressIn(p, 0.48, 0.72)));

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(0, ${shiftUp})`}>
            <rect
              x="-340"
              y="-204"
              width="680"
              height="354"
              rx="24"
              fill="#090F1A"
              fillOpacity={0.87}
              stroke="#F59E0B"
              strokeOpacity={0.65}
              strokeWidth="3.5"
            />
            <OutlinedStageText
              text="4 PARTAI PENENTU · MASIH MENIMBANG"
              x={0}
              y={-166}
              fontSize={21}
              fill="#FDE047"
              mono={true}
            />
            {cards.map((c) => {
              const meta = ENTITY_EMBLEMS[c.id];
              const pop = springPop(progressIn(p, c.tStart, c.tStart + 0.22), 5.8, 13.5);
              return (
                <g key={c.id} transform={`translate(${c.cx}, ${c.cy}) scale(${pop})`}>
                  <rect
                    x="-144"
                    y="-60"
                    width="288"
                    height="120"
                    rx="16"
                    fill="#111C2D"
                    fillOpacity={0.96}
                    stroke={meta.accentColor}
                    strokeWidth="3.5"
                  />
                  <g transform="translate(-84, 0)">
                    <EntityEmblemWell id={c.id} size={88} rx={12} />
                  </g>
                  <OutlinedStageText
                    text={meta.label}
                    x={-22}
                    y={-6}
                    textAnchor="start"
                    fontSize={26}
                    fill="#FFFFFF"
                  />
                  <OutlinedStageText
                    text={c.sub}
                    x={-22}
                    y={24}
                    textAnchor="start"
                    fontSize={14}
                    fill="#FDE68A"
                    mono={true}
                  />
                </g>
              );
            })}
          </g>

          {condPop > 0.02 && (
            <g transform={`translate(0, 174) scale(${condPop})`}>
              <rect
                x="-340"
                y="-44"
                width="680"
                height="88"
                rx="16"
                fill="#78350F"
                fillOpacity={0.95}
                stroke="#FACC15"
                strokeWidth="4"
              />
              <OutlinedStageText
                text="PENENTU AKLAMASI ATAU VOTING:"
                x={0}
                y={-8}
                fontSize={18}
                fill="#FDE68A"
                mono={true}
              />
              <OutlinedStageText
                text="KETUK PALU PARIPURNA 11 DESEMBER 2026"
                x={0}
                y={24}
                fontSize={22}
                fill="#FFFFFF"
              />
            </g>
          )}
        </g>
      );
    }

    case 'wapres_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <g transform="translate(0, -68)">
              <EntityEmblemWell id="GERINDRA" size={92} rx={14} />
            </g>
            <OutlinedStageText text="SUGIONO" x={0} y={24} fontSize={36} fill="#FFFFFF" />
            <OutlinedStageText text="SEKJEN GERINDRA" x={0} y={76} fontSize={23} fill="#7DD3FC" />
            <OutlinedStageText
              text="VISI & KOALISI KUAT"
              x={0}
              y={120}
              fontSize={16}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#14532D"
              stroke="#4ADE80"
              strokeWidth="7"
            />
            <g transform="translate(0, -68)">
              <EntityEmblemWell id="DPD" size={92} rx={14} />
            </g>
            <OutlinedStageText text="AMRAN" x={0} y={24} fontSize={38} fill="#FFFFFF" />
            <OutlinedStageText text="TEKNOKRAT PANGAN" x={0} y={76} fontSize={22} fill="#FDE047" />
            <OutlinedStageText
              text="DUKUNGAN DPD & TIMUR"
              x={0}
              y={120}
              fontSize={16}
              fill="#BBF7D0"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "SUGIONO" ATAU "AMRAN" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'andi_transparansi_board': {
      const n1 = springPop(progressIn(p, 0.02, 0.36), 5.6, 13.0);
      const n2 = springPop(progressIn(p, 0.28, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.5) * 0.025;

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-330"
            y="-182"
            width="660"
            height="364"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.92}
            stroke="#FACC15"
            strokeWidth="4.5"
          />
          <OutlinedStageText
            text="KLARIFIKASI ANDI AZWAN · SOLO 26 NOV 2026"
            x={0}
            y={-136}
            fontSize={18}
            fill="#FDE047"
            mono={true}
          />

          <g transform={`translate(0, -56) scale(${n1})`}>
            <rect
              x="-302"
              y="-46"
              width="604"
              height="92"
              rx="14"
              fill="#7F1D1D"
              stroke="#F87171"
              strokeWidth="3"
            />
            <OutlinedStageText
              text="TEGAS BANTAH SPEKULASI LIAR:"
              x={-278}
              y={-10}
              textAnchor="start"
              fontSize={18}
              fill="#FECACA"
              mono={true}
            />
            <OutlinedStageText
              text='Isu "Kurir Boyolali" Bukan Keterangan Resmi'
              x={-278}
              y={24}
              textAnchor="start"
              fontSize={20}
              fill="#FFFFFF"
            />
          </g>

          <g transform={`translate(0, 74) scale(${n2 * pulse})`}>
            <rect
              x="-302"
              y="-54"
              width="604"
              height="108"
              rx="14"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="DESAKAN TRANSPARANSI HUKUM:"
              x={-278}
              y={-14}
              textAnchor="start"
              fontSize={18}
              fill="#BAE6FD"
              mono={true}
            />
            <OutlinedStageText
              text="BUKA HASIL SADAPAN KE PUBLIK!"
              x={-278}
              y={26}
              textAnchor="start"
              fontSize={24}
              fill="#FDE047"
            />
          </g>
        </g>
      );
    }

    case 'andi_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-64" r="42" fill="#0284C7" stroke="#E0F2FE" strokeWidth="4" />
            <OutlinedStageText text="!" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="BUKA" x={0} y={24} fontSize={40} fill="#FFFFFF" />
            <OutlinedStageText text="TRANSPARAN" x={0} y={76} fontSize={30} fill="#7DD3FC" />
            <OutlinedStageText
              text="REDAKAN SPEKULASI"
              x={0}
              y={120}
              fontSize={17}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#7F1D1D"
              stroke="#F87171"
              strokeWidth="7"
            />
            <circle cx="0" cy="-64" r="42" fill="#DC2626" stroke="#FEF2F2" strokeWidth="4" />
            <OutlinedStageText text="?" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="RAHASIA" x={0} y={24} fontSize={38} fill="#FFFFFF" />
            <OutlinedStageText text="TERTUTUP" x={0} y={76} fontSize={30} fill="#FDE047" />
            <OutlinedStageText
              text="DEMI PENYIDIKAN"
              x={0}
              y={120}
              fontSize={17}
              fill="#FECACA"
              mono={true}
            />
          </g>

          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "BUKA" ATAU "RAHASIA" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'david_rel_hukum_board': {
      const n1 = springPop(progressIn(p, 0.02, 0.36), 5.6, 13.0);
      const n2 = springPop(progressIn(p, 0.28, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.5) * 0.025;

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-330"
            y="-182"
            width="660"
            height="364"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.92}
            stroke="#38BDF8"
            strokeWidth="4.5"
          />
          <OutlinedStageText
            text="SIKAP DAVID PAJUNG · CIPAYUNG NUSANTARA"
            x={0}
            y={-136}
            fontSize={18}
            fill="#7DD3FC"
            mono={true}
          />

          {/* Step 1: Pidana Dulu */}
          <g transform={`translate(0, -56) scale(${n1})`}>
            <rect
              x="-302"
              y="-46"
              width="604"
              height="92"
              rx="14"
              fill="#1E293B"
              stroke="#94A3B8"
              strokeWidth="3"
            />
            <OutlinedStageText
              text="POSISI PERKARA · BUKTI PIDANA DULU"
              x={-278}
              y={-10}
              textAnchor="start"
              fontSize={18}
              fill="#FDE047"
              mono={true}
            />
            <OutlinedStageText
              text="Jangan Prematur Melabeli Makar Sebelum Terbukti"
              x={-278}
              y={24}
              textAnchor="start"
              fontSize={20}
              fill="#FAF6EE"
            />
          </g>

          {/* Step 2: Rel Hukum */}
          <g transform={`translate(0, 74) scale(${n2 * pulse})`}>
            <rect
              x="-302"
              y="-54"
              width="604"
              height="108"
              rx="14"
              fill="#0F294A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="PRINSIP NEGARA HUKUM:"
              x={-278}
              y={-14}
              textAnchor="start"
              fontSize={18}
              fill="#BAE6FD"
              mono={true}
            />
            <OutlinedStageText
              text="TETAP DI REL HUKUM, BUKAN POLITIK!"
              x={-278}
              y={26}
              textAnchor="start"
              fontSize={24}
              fill="#FDE047"
            />
          </g>
        </g>
      );
    }

    case 'david_noise_warning': {
      const cardPop = springPop(progressIn(p, 0.08, 0.48), 5.6, 13.0);
      const stampPop = springPop(progressIn(p, 0.44, 0.8), 5.8, 13.5);
      const blink = 0.82 + 0.18 * Math.sin(t * 9);

      return (
        <g transform={`scale(${cardPop})`} filter="url(#paper-shadow-deep)">
          <rect
            x="-335"
            y="-144"
            width="670"
            height="288"
            rx="22"
            fill="#0A101D"
            fillOpacity={0.92}
            stroke="#F59E0B"
            strokeWidth="4.5"
          />
          <OutlinedStageText
            text="JAGA PENYIDIKAN · HINDARI KEGADUHAN"
            x={0}
            y={-100}
            fontSize={19}
            fill="#FDE047"
            mono={true}
          />

          <rect x="-305" y="-72" width="610" height="58" rx="10" fill="#7F1D1D" stroke="#EF4444" strokeWidth="2" />
          <OutlinedStageText
            text="HINDARI:"
            x={-282}
            y={-36}
            textAnchor="start"
            fontSize={19}
            fill="#FECACA"
            mono={true}
          />
          <OutlinedStageText
            text='ISU "KURIR BOYOLALI" (NOISE)'
            x={282}
            y={-34}
            textAnchor="end"
            fontSize={22}
            fill="#FFFFFF"
          />

          <rect
            x="-305"
            y="2"
            width="610"
            height="58"
            rx="10"
            fill="#0F294A"
            stroke="#38BDF8"
            strokeWidth="2.5"
          />
          <OutlinedStageText
            text="LANDASAN:"
            x={-282}
            y={38}
            textAnchor="start"
            fontSize={19}
            fill="#BAE6FD"
            mono={true}
          />
          <OutlinedStageText
            text="NEGARA HUKUM (RECHTSSTAAT)"
            x={282}
            y={40}
            textAnchor="end"
            fontSize={22}
            fill="#FDE047"
          />

          {stampPop > 0.02 && (
            <g transform={`translate(0, 108) scale(${stampPop}) rotate(-1.5)`} opacity={blink}>
              <rect
                x="-305"
                y="-26"
                width="610"
                height="52"
                rx="10"
                fill="#0284C7"
                stroke="#FDE047"
                strokeWidth="3.5"
              />
              <OutlinedStageText
                text="STOP SPEKULASI LIAR · KAWAL BUKTI SAH!"
                x={0}
                y={9}
                fontSize={19}
                fill="#FFFFFF"
                mono={true}
              />
            </g>
          )}
        </g>
      );
    }

    case 'david_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Left Card: Murni Rel Hukum */}
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-64" r="42" fill="#0284C7" stroke="#E0F2FE" strokeWidth="4" />
            <OutlinedStageText text="!" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="HUKUM" x={0} y={24} fontSize={40} fill="#FFFFFF" />
            <OutlinedStageText text="MURNI PROSES" x={0} y={76} fontSize={30} fill="#7DD3FC" />
            <OutlinedStageText
              text="BERBASIS BUKTI SAH"
              x={0}
              y={120}
              fontSize={17}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          {/* Right Card: Tarikan Politik */}
          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#7F1D1D"
              stroke="#F87171"
              strokeWidth="7"
            />
            <circle cx="0" cy="-64" r="42" fill="#DC2626" stroke="#FEF2F2" strokeWidth="4" />
            <OutlinedStageText text="?" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="POLITIK" x={0} y={24} fontSize={38} fill="#FFFFFF" />
            <OutlinedStageText text="TARIKAN OPINI" x={0} y={76} fontSize={30} fill="#FDE047" />
            <OutlinedStageText
              text="RAWAN KEPENTINGAN"
              x={0}
              y={120}
              fontSize={17}
              fill="#FECACA"
              mono={true}
            />
          </g>

          {/* Center VS */}
          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          {/* Bottom Comment Callout */}
          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "HUKUM" ATAU "POLITIK" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'malang_case_timeline': {
      const n1 = springPop(progressIn(p, 0.02, 0.36), 5.6, 13.0);
      const n2 = springPop(progressIn(p, 0.28, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.5) * 0.025;

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-330"
            y="-182"
            width="660"
            height="364"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.92}
            stroke="#EF4444"
            strokeWidth="4.5"
          />
          <OutlinedStageText
            text="KRONOLOGI TRAGEDI MALANG · 25–28 NOV 2026"
            x={0}
            y={-136}
            fontSize={19}
            fill="#FCA5A5"
            mono={true}
          />

          {/* Step 1: Pengeroyokan Maut */}
          <g transform={`translate(0, -56) scale(${n1})`}>
            <rect
              x="-302"
              y="-46"
              width="604"
              height="92"
              rx="14"
              fill="#1E293B"
              stroke="#94A3B8"
              strokeWidth="3"
            />
            <OutlinedStageText
              text="RABU 25 NOV · POLRESTA MALANG KOTA"
              x={-278}
              y={-10}
              textAnchor="start"
              fontSize={19}
              fill="#FDE047"
              mono={true}
            />
            <OutlinedStageText
              text="Siswi SMA (17) Tewas Dikeroyok · 4 ABH Tersangka"
              x={-278}
              y={24}
              textAnchor="start"
              fontSize={20}
              fill="#FAF6EE"
            />
          </g>

          {/* Step 2: Massa Kepung Rumah */}
          <g transform={`translate(0, 74) scale(${n2 * pulse})`}>
            <rect
              x="-302"
              y="-54"
              width="604"
              height="108"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="JUMAT MALAM 27 NOV · EMERALD GARDEN PAKIS"
              x={-278}
              y={-14}
              textAnchor="start"
              fontSize={18}
              fill="#FECACA"
              mono={true}
            />
            <OutlinedStageText
              text="MASSA KEPUNG RUMAH KELUARGA PELAKU!"
              x={-278}
              y={26}
              textAnchor="start"
              fontSize={23}
              fill="#FDE047"
            />
          </g>
        </g>
      );
    }

    case 'malang_ricuh_alert': {
      const cardPop = springPop(progressIn(p, 0.08, 0.48), 5.6, 13.0);
      const stampPop = springPop(progressIn(p, 0.44, 0.8), 5.8, 13.5);
      const blink = 0.82 + 0.18 * Math.sin(t * 9);

      return (
        <g transform={`scale(${cardPop})`} filter="url(#paper-shadow-deep)">
          <rect
            x="-335"
            y="-144"
            width="670"
            height="288"
            rx="22"
            fill="#0A101D"
            fillOpacity={0.92}
            stroke="#EF4444"
            strokeWidth="4.5"
          />
          <OutlinedStageText
            text="BENTROKAN & PERUSAKAN · POLRES MALANG"
            x={0}
            y={-100}
            fontSize={20}
            fill="#FDE047"
            mono={true}
          />

          <rect x="-305" y="-72" width="610" height="58" rx="10" fill="#1E293B" />
          <OutlinedStageText
            text="KERUSAKAN:"
            x={-282}
            y={-36}
            textAnchor="start"
            fontSize={19}
            fill="#93C5FD"
            mono={true}
          />
          <OutlinedStageText
            text="2 MOBIL PATROLI DIBAKAR"
            x={282}
            y={-34}
            textAnchor="end"
            fontSize={23}
            fill="#FFFFFF"
          />

          <rect
            x="-305"
            y="2"
            width="610"
            height="58"
            rx="10"
            fill="#7F1D1D"
            stroke="#EF4444"
            strokeWidth="2.5"
          />
          <OutlinedStageText
            text="KORBAN APARAT:"
            x={-282}
            y={38}
            textAnchor="start"
            fontSize={19}
            fill="#FECACA"
            mono={true}
          />
          <OutlinedStageText
            text="KAPOLSEK PAKIS TERLUKA"
            x={282}
            y={40}
            textAnchor="end"
            fontSize={23}
            fill="#FDE047"
          />

          {stampPop > 0.02 && (
            <g transform={`translate(0, 108) scale(${stampPop}) rotate(-1.5)`} opacity={blink}>
              <rect
                x="-305"
                y="-26"
                width="610"
                height="52"
                rx="10"
                fill="#DC2626"
                stroke="#FDE047"
                strokeWidth="3.5"
              />
              <OutlinedStageText
                text="PULUHAN PEMUDA DIAMANKAN · TKP DIJAGA!"
                x={0}
                y={9}
                fontSize={20}
                fill="#FFFFFF"
                mono={true}
              />
            </g>
          )}
        </g>
      );
    }

    case 'malang_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Left Card: Maklum Emosi Warga */}
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#7F1D1D"
              stroke="#F87171"
              strokeWidth="7"
            />
            <circle cx="0" cy="-64" r="42" fill="#DC2626" stroke="#FEF2F2" strokeWidth="4" />
            <OutlinedStageText text="!" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="MAKLUM" x={0} y={24} fontSize={38} fill="#FFFFFF" />
            <OutlinedStageText text="EMOSI WARGA" x={0} y={76} fontSize={30} fill="#FDE047" />
            <OutlinedStageText
              text="KECEWA KASUS MAUT"
              x={0}
              y={120}
              fontSize={17}
              fill="#FECACA"
              mono={true}
            />
          </g>

          {/* Right Card: Salah Jika Anarkis */}
          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-64" r="42" fill="#0284C7" stroke="#E0F2FE" strokeWidth="4" />
            <OutlinedStageText text="?" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="SALAH" x={0} y={24} fontSize={40} fill="#FFFFFF" />
            <OutlinedStageText text="JIKA ANARKIS" x={0} y={76} fontSize={30} fill="#7DD3FC" />
            <OutlinedStageText
              text="SERAHKAN KE POLISI"
              x={0}
              y={120}
              fontSize={17}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          {/* Center VS */}
          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          {/* Bottom Comment Callout */}
          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "MAKLUM" ATAU "SALAH" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'listyo_etik_timeline': {
      const n1 = springPop(progressIn(p, 0.02, 0.36), 5.6, 13.0);
      const n2 = springPop(progressIn(p, 0.28, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7.5) * 0.025;

      return (
        <g filter="url(#paper-shadow-deep)">
          <rect
            x="-330"
            y="-182"
            width="660"
            height="364"
            rx="24"
            fill="#0A101D"
            fillOpacity={0.92}
            stroke="#EF4444"
            strokeWidth="4.5"
          />
          <OutlinedStageText
            text="KRONOLOGI SIDANG ETIK KKEP · DIVPROPAM POLRI"
            x={0}
            y={-136}
            fontSize={19}
            fill="#FCA5A5"
            mono={true}
          />

          {/* Step 1: Tolak Hadir */}
          <g transform={`translate(0, -56) scale(${n1})`}>
            <rect
              x="-302"
              y="-46"
              width="604"
              height="92"
              rx="14"
              fill="#1E293B"
              stroke="#94A3B8"
              strokeWidth="3"
            />
            <OutlinedStageText
              text="KAMIS 26 NOV 2026 · MANGKIR SIDANG PERDANA"
              x={-278}
              y={-10}
              textAnchor="start"
              fontSize={20}
              fill="#FDE047"
              mono={true}
            />
            <OutlinedStageText
              text="Teken Berita Acara Tolak Hadir Tanpa Alasan Jelas"
              x={-278}
              y={24}
              textAnchor="start"
              fontSize={21}
              fill="#FAF6EE"
            />
          </g>

          {/* Step 2: Kompolnas Assessment */}
          <g transform={`translate(0, 74) scale(${n2 * pulse})`}>
            <rect
              x="-302"
              y="-54"
              width="604"
              height="108"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="KOMPOLNAS (ARIEF WICAKSONO):"
              x={-278}
              y={-14}
              textAnchor="start"
              fontSize={19}
              fill="#FECACA"
              mono={true}
            />
            <OutlinedStageText
              text='"BENTUK PERLAWANAN HUKUM!"'
              x={-278}
              y={26}
              textAnchor="start"
              fontSize={28}
              fill="#FDE047"
            />
          </g>
        </g>
      );
    }

    case 'listyo_in_absentia_alert': {
      const cardPop = springPop(progressIn(p, 0.08, 0.48), 5.6, 13.0);
      const stampPop = springPop(progressIn(p, 0.44, 0.8), 5.8, 13.5);
      const blink = 0.8 + 0.2 * Math.sin(t * 9);

      return (
        <g transform={`scale(${cardPop})`} filter="url(#paper-shadow-deep)">
          <rect
            x="-335"
            y="-144"
            width="670"
            height="288"
            rx="22"
            fill="#0A101D"
            fillOpacity={0.92}
            stroke="#EF4444"
            strokeWidth="4.5"
          />
          <OutlinedStageText
            text="PANGGILAN II · SENIN 30 NOV 2026 (09.00 WIB)"
            x={0}
            y={-100}
            fontSize={20}
            fill="#FDE047"
            mono={true}
          />

          <rect x="-305" y="-72" width="610" height="58" rx="10" fill="#1E293B" />
          <OutlinedStageText
            text="ATURAN:"
            x={-282}
            y={-36}
            textAnchor="start"
            fontSize={20}
            fill="#93C5FD"
            mono={true}
          />
          <OutlinedStageText
            text="PERPOL NO. 4 TAHUN 2026"
            x={282}
            y={-34}
            textAnchor="end"
            fontSize={24}
            fill="#FFFFFF"
          />

          <rect
            x="-305"
            y="2"
            width="610"
            height="58"
            rx="10"
            fill="#7F1D1D"
            stroke="#EF4444"
            strokeWidth="2.5"
          />
          <OutlinedStageText
            text="JIKA ABSEN:"
            x={-282}
            y={38}
            textAnchor="start"
            fontSize={20}
            fill="#FECACA"
            mono={true}
          />
          <OutlinedStageText
            text="SIDANG IN ABSENTIA (FINAL)"
            x={282}
            y={40}
            textAnchor="end"
            fontSize={24}
            fill="#FDE047"
          />

          {stampPop > 0.02 && (
            <g transform={`translate(0, 108) scale(${stampPop}) rotate(-1.5)`} opacity={blink}>
              <rect
                x="-305"
                y="-26"
                width="610"
                height="52"
                rx="10"
                fill="#DC2626"
                stroke="#FDE047"
                strokeWidth="3.5"
              />
              <OutlinedStageText
                text="HILANG HAK PEMBELAAN & HAK BANDING!"
                x={0}
                y={9}
                fontSize={21}
                fill="#FFFFFF"
                mono={true}
              />
            </g>
          )}
        </g>
      );
    }

    case 'listyo_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Left Card: Lawan Hukum */}
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#7F1D1D"
              stroke="#F87171"
              strokeWidth="7"
            />
            <circle cx="0" cy="-64" r="42" fill="#DC2626" stroke="#FEF2F2" strokeWidth="4" />
            <OutlinedStageText text="!" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="LAWAN" x={0} y={24} fontSize={40} fill="#FFFFFF" />
            <OutlinedStageText text="HUKUM" x={0} y={76} fontSize={40} fill="#FDE047" />
            <OutlinedStageText
              text="TOLAK PROSES ETIK"
              x={0}
              y={120}
              fontSize={18}
              fill="#FECACA"
              mono={true}
            />
          </g>

          {/* Right Card: Strategi Hukum */}
          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#0F294A"
              stroke="#38BDF8"
              strokeWidth="7"
            />
            <circle cx="0" cy="-64" r="42" fill="#0284C7" stroke="#E0F2FE" strokeWidth="4" />
            <OutlinedStageText text="?" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="STRATEGI" x={0} y={24} fontSize={38} fill="#FFFFFF" />
            <OutlinedStageText text="PEMBELAAN" x={0} y={76} fontSize={36} fill="#7DD3FC" />
            <OutlinedStageText
              text="SIKAP PROTES TERADU"
              x={0}
              y={120}
              fontSize={18}
              fill="#BAE6FD"
              mono={true}
            />
          </g>

          {/* Center VS */}
          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          {/* Bottom Comment Callout */}
          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "LAWAN" ATAU "STRATEGI" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'kdm_applause_meter': {
      const cardPop = springPop(progressIn(p, 0, 0.35), 5.6, 13.0);
      const bar1 = easeOutCubic(progressIn(p, 0.12, 0.5));
      const bar2 = easeOutCubic(progressIn(p, 0.24, 0.62));
      const bar3 = easeOutCubic(progressIn(p, 0.38, 0.8));
      const wavePulse = 1 + Math.sin(t * 10) * 0.04;

      return (
        <g transform={`scale(${cardPop})`} filter="url(#paper-shadow-deep)">
          <rect
            x="-330"
            y="-205"
            width="660"
            height="410"
            rx="24"
            fill="#0A101D"
            stroke={strokeEdge}
            strokeWidth="6"
          />
          <rect
            x="-304"
            y="-182"
            width="608"
            height="62"
            rx="12"
            fill="#1E293B"
            stroke="#F59E0B"
            strokeWidth="2.5"
          />
          <OutlinedStageText
            text="INTENSITAS TEPUK TANGAN GURU · HGN 2026"
            x={0}
            y={-143}
            fontSize={20}
            fill="#FDE047"
            mono={true}
          />

          {/* Row 1: Sugiono */}
          <g transform="translate(0, -78)">
            <OutlinedStageText
              text="MENKO PMK SUGIONO"
              x={-290}
              y={-18}
              textAnchor="start"
              fontSize={21}
              fill="#CBD5E1"
              mono={true}
            />
            <rect x="-290" y="-4" width="580" height="28" rx="8" fill="#172033" />
            <rect
              x="-290"
              y="-4"
              width={410 * bar1}
              height="28"
              rx="8"
              fill="#38BDF8"
            />
            <OutlinedStageText
              text="MERIAH"
              x={290}
              y={-18}
              textAnchor="end"
              fontSize={19}
              fill="#7DD3FC"
              mono={true}
            />
          </g>

          {/* Row 2: Kapolri & Teddy */}
          <g transform="translate(0, 12)">
            <OutlinedStageText
              text="KAPOLRI SUYUDI & SESKAB TEDDY"
              x={-290}
              y={-18}
              textAnchor="start"
              fontSize={21}
              fill="#CBD5E1"
              mono={true}
            />
            <rect x="-290" y="-4" width="580" height="28" rx="8" fill="#172033" />
            <rect
              x="-290"
              y="-4"
              width={455 * bar2}
              height="28"
              rx="8"
              fill="#10B981"
            />
            <OutlinedStageText
              text="RIUH"
              x={290}
              y={-18}
              textAnchor="end"
              fontSize={19}
              fill="#6EE7B7"
              mono={true}
            />
          </g>

          {/* Row 3: KDM (Peak Applause) */}
          <g transform="translate(0, 118)">
            <rect
              x="-304"
              y="-44"
              width="608"
              height="108"
              rx="14"
              fill="#7F1D1D"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text="DEDI MULYADI (KDM) · GUBERNUR JABAR"
              x={-282}
              y={-10}
              textAnchor="start"
              fontSize={21}
              fill="#FFFFFF"
              mono={true}
            />
            <rect x="-282" y="8" width="564" height="34" rx="10" fill="#450A0A" />
            <rect
              x="-282"
              y="8"
              width={564 * bar3}
              height="34"
              rx="10"
              fill="#FACC15"
            />
            <g transform={`translate(195, 25) scale(${wavePulse})`}>
              <OutlinedStageText
                text="PECAH!"
                x={0}
                y={7}
                fontSize={19}
                fill="#7F1D1D"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
            </g>
          </g>
        </g>
      );
    }

    case 'prabowo_saingan_quote': {
      const cardPop = springPop(progressIn(p, 0.08, 0.5), 5.6, 13.0);
      const badgePop = springPop(progressIn(p, 0.44, 0.8), 5.8, 13.5);
      const shimmer = 0.85 + 0.15 * Math.sin(t * 7);

      return (
        <g transform={`scale(${cardPop})`} filter="url(#paper-shadow-deep)">
          <rect
            x="-335"
            y="-138"
            width="670"
            height="276"
            rx="22"
            fill="#0A101D"
            fillOpacity={0.91}
            stroke="#FACC15"
            strokeWidth="4.5"
          />
          <rect x="-310" y="-114" width="620" height="44" rx="10" fill="#991B1B" />
          <OutlinedStageText
            text="KELAKAR PRABOWO DI LUAR TEKS PIDATO:"
            x={0}
            y={-85}
            fontSize={20}
            fill="#FEF08A"
            mono={true}
          />
          <OutlinedStageText
            text='"KALAU SAYA ULANGI, YANG PALING'
            x={0}
            y={-22}
            fontSize={29}
            fill="#FAF6EE"
          />
          <OutlinedStageText
            text='BANYAK TEPUK TANGAN BUKAN SAYA..."'
            x={0}
            y={18}
            fontSize={29}
            fill="#FAF6EE"
          />

          {badgePop > 0.02 && (
            <g transform={`translate(0, 86) scale(${badgePop}) rotate(-1)`} opacity={shimmer}>
              <rect
                x="-290"
                y="-30"
                width="580"
                height="60"
                rx="12"
                fill="#FACC15"
                stroke="#0B111C"
                strokeWidth="4"
              />
              <OutlinedStageText
                text='"SUDAH MULAI BANYAK SAINGAN INI!"'
                x={0}
                y={10}
                fontSize={24}
                fill="#111827"
                outline="#FFFFFF"
                outlineWidth={0}
                mono={true}
              />
            </g>
          )}
        </g>
      );
    }

    case 'kdm_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Left Card: Cuma Bercanda */}
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#064E3B"
              stroke="#34D399"
              strokeWidth="7"
            />
            <circle cx="0" cy="-64" r="42" fill="#10B981" stroke="#ECFDF5" strokeWidth="4" />
            <path
              d="M -18 -64 L -4 -48 L 22 -78"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <OutlinedStageText text="CUMA" x={0} y={24} fontSize={40} fill="#FFFFFF" />
            <OutlinedStageText text="BERCANDA" x={0} y={76} fontSize={40} fill="#6EE7B7" />
            <OutlinedStageText
              text="CAIRKAN SUASANA HGN"
              x={0}
              y={120}
              fontSize={18}
              fill="#A7F3D0"
              mono={true}
            />
          </g>

          {/* Right Card: Sinyal Serius */}
          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect
              x="-140"
              y="-150"
              width="280"
              height="300"
              rx="24"
              fill="#7F1D1D"
              stroke="#F87171"
              strokeWidth="7"
            />
            <circle cx="0" cy="-64" r="42" fill="#DC2626" stroke="#FEF2F2" strokeWidth="4" />
            <OutlinedStageText text="!" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="SINYAL" x={0} y={24} fontSize={40} fill="#FFFFFF" />
            <OutlinedStageText text="SERIUS?" x={0} y={76} fontSize={40} fill="#FDE047" />
            <OutlinedStageText
              text="PETA SAINGAN POLITIK"
              x={0}
              y={120}
              fontSize={18}
              fill="#FECACA"
              mono={true}
            />
          </g>

          {/* Center VS */}
          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText
              text="VS"
              x={0}
              y={12}
              fontSize={32}
              fill="#111827"
              outline="#FFFFFF"
              outlineWidth={0}
            />
          </g>

          {/* Bottom Comment Callout */}
          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect
              x="-315"
              y="-34"
              width="630"
              height="68"
              rx="16"
              fill="#0F172A"
              stroke="#FACC15"
              strokeWidth="4"
            />
            <OutlinedStageText
              text={'TULIS "BERCANDA" ATAU "SERIUS" DI BAWAH!'}
              x={0}
              y={10}
              fontSize={22}
              fill="#FDE047"
              mono={true}
            />
          </g>
        </g>
      );
    }

    case 'diklat_9_countries': {
      const countries = [
        { code: 'UK', label: 'INGGRIS' },
        { code: 'CN', label: 'TIONGKOK' },
        { code: 'CA', label: 'KANADA' },
        { code: 'RU', label: 'RUSIA' },
        { code: 'IN', label: 'INDIA' },
        { code: 'MA', label: 'MAROKO' },
        { code: 'TH', label: 'THAILAND' },
        { code: 'PH', label: 'FILIPINA' },
        { code: 'MY', label: 'MALAYSIA' },
      ];
      const condPop = springPop(progressIn(p, 0.5, 0.86), 5.6, 13.0);
      const shiftUp = lerp(0, -108, easeOutCubic(progressIn(p, 0.45, 0.72)));

      return (
        <g filter="url(#paper-shadow-deep)">
          <g transform={`translate(0, ${shiftUp})`}>
            {/* Translucent backdrop panel behind 9 flags */}
            <rect
              x="-345"
              y="-220"
              width="690"
              height="408"
              rx="22"
              fill="#090F1A"
              fillOpacity={0.86}
              stroke="#38BDF8"
              strokeOpacity={0.45}
              strokeWidth="3"
            />
            <OutlinedStageText
              text="9 NEGARA TUJUAN DIKLAT GURU 2027"
              x={0}
              y={-182}
              fontSize={24}
              fill="#7DD3FC"
              mono={true}
            />
            {countries.map((c, idx) => {
              const col = idx % 3;
              const row = Math.floor(idx / 3);
              const cx = (col - 1) * 212;
              const cy = -114 + row * 112;
              const pop = springPop(progressIn(p, idx * 0.045, idx * 0.045 + 0.24), 5.8, 13.5);
              return (
                <g key={c.code} transform={`translate(${cx}, ${cy}) scale(${pop})`}>
                  <rect
                    x="-74"
                    y="-38"
                    width="148"
                    height="94"
                    rx="12"
                    fill="#111C2D"
                    stroke="#E2E8F0"
                    strokeOpacity={0.28}
                    strokeWidth="2"
                  />
                  <g transform="translate(0, -3) scale(1.06)">
                    <clipPath id={`flag-clip-${c.code}`}>
                      <rect x="-45" y="-29" width="90" height="58" rx="6" />
                    </clipPath>
                    <g clipPath={`url(#flag-clip-${c.code})`}>{renderCountryFlagSvg(c.code)}</g>
                    <rect
                      x="-45"
                      y="-29"
                      width="90"
                      height="58"
                      rx="6"
                      fill="none"
                      stroke="#FAF6EE"
                      strokeOpacity={0.55}
                      strokeWidth="2"
                    />
                  </g>
                  <text
                    x="0"
                    y="45"
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="16"
                    fontWeight="800"
                    letterSpacing="1.2"
                    className="stage-font-mono"
                  >
                    {c.label}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Second beat of Scene 4 VO: Condition for Salary Raise */}
          {condPop > 0.02 && (
            <g transform={`translate(0, 178) scale(${condPop})`}>
              <rect
                x="-345"
                y="-64"
                width="690"
                height="136"
                rx="18"
                fill="#7F1D1D"
                fillOpacity={0.94}
                stroke="#FACC15"
                strokeWidth="4.5"
              />
              <OutlinedStageText
                text="SYARAT GAJI NAIK:"
                x={0}
                y={-22}
                fontSize={24}
                fill="#FDE047"
                mono={true}
              />
              <OutlinedStageText
                text="KAS KUAT & BERANTAS KORUPTOR!"
                x={0}
                y={30}
                fontSize={36}
                fill="#FFFFFF"
              />
            </g>
          )}
        </g>
      );
    }

    case 'guru_allowance_stats': {
      const barAsn = easeOutCubic(progressIn(p, 0.12, 0.65));
      const barNonAsn = easeOutCubic(progressIn(p, 0.25, 0.78));
      const cardPop = springPop(progressIn(p, 0, 0.45), 5.6, 13.0);
      const coinFloat = Math.sin(t * 4) * 10;

      return (
        <g transform={`scale(${cardPop})`} filter="url(#paper-shadow-deep)">
          <rect
            x="-320"
            y="-200"
            width="640"
            height="410"
            rx="24"
            fill="#0D1524"
            stroke={strokeEdge}
            strokeWidth="6"
          />
          <rect x="-295" y="-175" width="590" height="86" rx="14" fill="#1E293B" stroke="#F59E0B" strokeWidth="3" />
          <OutlinedStageText text="TOTAL TUNJANGAN GURU 2026" x={0} y={-140} fontSize={22} fill="#93C5FD" mono={true} />
          <OutlinedStageText text="RP 90,85 TRILIUN" x={0} y={-102} fontSize={44} fill="#FDE047" />

          {/* Bar 1: Guru ASN */}
          <g transform="translate(-145, 135)">
            <rect x="-78" y="-195" width="156" height="195" rx="12" fill="#172033" />
            <rect
              x="-78"
              y={-188 * barAsn}
              width="156"
              height={188 * barAsn}
              rx="12"
              fill="#10B981"
              stroke="#A7F3D0"
              strokeWidth="3"
            />
            <OutlinedStageText text="RP 70,64 T" x={0} y={-188 * barAsn - 18} fontSize={30} fill="#6EE7B7" />
            <OutlinedStageText text="GURU ASN" x={0} y={36} fontSize={23} fill="#FAF6EE" mono={true} />
          </g>

          {/* Bar 2: Guru Non-ASN */}
          <g transform="translate(145, 135)">
            <rect x="-78" y="-195" width="156" height="195" rx="12" fill="#172033" />
            <rect
              x="-78"
              y={-96 * barNonAsn}
              width="156"
              height={96 * barNonAsn}
              rx="12"
              fill="#F59E0B"
              stroke="#FEF08A"
              strokeWidth="3"
            />
            <OutlinedStageText text="RP 20,21 T" x={0} y={-96 * barNonAsn - 18} fontSize={30} fill="#FDE047" />
            <OutlinedStageText text="916 RB NON-ASN" x={0} y={36} fontSize={21} fill="#FAF6EE" mono={true} />
          </g>

          <g transform={`translate(245, ${-140 + coinFloat})`}>
            <RealisticGoldCoin x={0} y={0} r={42} label="Rp" t={t} />
          </g>
        </g>
      );
    }

    case 'guru_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Left Choice: Kado Realistis */}
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect x="-140" y="-150" width="280" height="300" rx="24" fill="#064E3B" stroke="#34D399" strokeWidth="7" />
            <circle cx="0" cy="-64" r="42" fill="#10B981" stroke="#ECFDF5" strokeWidth="4" />
            <path d="M -18 -64 L -4 -48 L 22 -78" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <OutlinedStageText text="KADO" x={0} y={24} fontSize={42} fill="#FFFFFF" />
            <OutlinedStageText text="REALISTIS" x={0} y={76} fontSize={42} fill="#6EE7B7" />
            <OutlinedStageText text="TUNJANGAN & PPPK" x={0} y={120} fontSize={19} fill="#A7F3D0" mono={true} />
          </g>

          {/* Right Choice: Janji Manis */}
          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect x="-140" y="-150" width="280" height="300" rx="24" fill="#7F1D1D" stroke="#F87171" strokeWidth="7" />
            <circle cx="0" cy="-64" r="42" fill="#DC2626" stroke="#FEF2F2" strokeWidth="4" />
            <OutlinedStageText text="?" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="JANJI" x={0} y={24} fontSize={42} fill="#FFFFFF" />
            <OutlinedStageText text="MANIS?" x={0} y={76} fontSize={42} fill="#FDE047" />
            <OutlinedStageText text="MASIH TUNGGU NANTI" x={0} y={120} fontSize={19} fill="#FECACA" mono={true} />
          </g>

          {/* Center VS */}
          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText text="VS" x={0} y={12} fontSize={32} fill="#111827" outline="#FFFFFF" outlineWidth={0} />
          </g>

          {/* Bottom Comment Callout */}
          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect x="-280" y="-34" width="560" height="68" rx="16" fill="#0F172A" stroke="#FACC15" strokeWidth="4" />
            <OutlinedStageText text="GURU WAJIB JAWAB DI KOMENTAR!" x={0} y={10} fontSize={25} fill="#FDE047" mono={true} />
          </g>
        </g>
      );
    }

    case 'ijazah_triple_timeline': {
      const c1 = springPop(progressIn(p, 0.02, 0.34), 5.6, 13.0);
      const c2 = springPop(progressIn(p, 0.24, 0.56), 5.6, 13.0);
      const c3 = springPop(progressIn(p, 0.46, 0.8), 5.8, 13.5);
      const alertPulse = 1 + Math.sin(t * 8) * 0.025;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Vertical connecting spine */}
          <line x1="-228" y1="-150" x2="-228" y2="150" stroke="#F59E0B" strokeWidth="6" strokeDasharray="10 8" />

          {/* Node 1: Jokowi */}
          <g transform={`translate(0, -148) scale(${c1})`}>
            <circle cx="-228" cy="0" r="18" fill="#F59E0B" stroke="#0B111C" strokeWidth="5" />
            <rect x="-185" y="-48" width="540" height="96" rx="16" fill="#1E293B" stroke="#94A3B8" strokeWidth="4" />
            <OutlinedStageText text="1. KASUS IJAZAH JOKOWI" x={-155} y={-8} textAnchor="start" fontSize={27} fill="#FDE047" />
            <OutlinedStageText text="BERPROSES DI PERSIDANGAN" x={-155} y={28} textAnchor="start" fontSize={20} fill="#CBD5E1" mono={true} />
          </g>

          {/* Node 2: Gibran */}
          <g transform={`translate(0, -10) scale(${c2})`}>
            <circle cx="-228" cy="0" r="18" fill="#F97316" stroke="#0B111C" strokeWidth="5" />
            <rect x="-185" y="-48" width="540" height="96" rx="16" fill="#1E293B" stroke="#FB923C" strokeWidth="4" />
            <OutlinedStageText text="2. GIBRAN RAKABUMING MUNDUR" x={-155} y={-8} textAnchor="start" fontSize={27} fill="#FB923C" />
            <OutlinedStageText text="USAI SOROTAN SUKET PENYETARAAN" x={-155} y={28} textAnchor="start" fontSize={20} fill="#CBD5E1" mono={true} />
          </g>

          {/* Node 3: Amran (Highlighted) */}
          <g transform={`translate(0, 140) scale(${c3 * alertPulse})`}>
            <circle cx="-228" cy="0" r="22" fill="#EF4444" stroke="#FAF6EE" strokeWidth="5" />
            <rect x="-185" y="-58" width="540" height="116" rx="18" fill="#7F1D1D" stroke="#FACC15" strokeWidth="5.5" />
            <OutlinedStageText text="3. KINI: IJAZAH AMRAN SULAIMAN" x={-155} y={-12} textAnchor="start" fontSize={27} fill="#FFFFFF" />
            <OutlinedStageText text="MPR TEMUKAN 2 DATA BEDA · SMAN 5 BONE" x={-155} y={28} textAnchor="start" fontSize={19} fill="#FDE047" mono={true} />
          </g>
        </g>
      );
    }

    case 'ijazah_diff_overlay': {
      const cardPop = springPop(progressIn(p, 0.08, 0.48), 5.6, 13.0);
      const stampPop = springPop(progressIn(p, 0.45, 0.82), 6.0, 14.0);

      return (
        <g transform={`scale(${cardPop})`} filter="url(#paper-shadow-deep)">
          <rect
            x="-335"
            y="-140"
            width="670"
            height="280"
            rx="20"
            fill="#0A101D"
            fillOpacity={0.9}
            stroke="#F59E0B"
            strokeWidth="4"
          />
          <OutlinedStageText text="TEMUAN POKJA VERIFIKASI MPR:" x={0} y={-96} fontSize={21} fill="#94A3B8" mono={true} />

          {/* Line 1: Berkas */}
          <rect x="-305" y="-70" width="610" height="58" rx="10" fill="#1E293B" />
          <OutlinedStageText text="BERKAS:" x={-282} y={-34} textAnchor="start" fontSize={21} fill="#7DD3FC" mono={true} />
          <OutlinedStageText text="ANDI AMRAN SULAIMAN" x={282} y={-32} textAnchor="end" fontSize={26} fill="#FFFFFF" />

          {/* Line 2: Ijazah */}
          <rect x="-305" y="4" width="610" height="58" rx="10" fill="#7F1D1D" stroke="#EF4444" strokeWidth="2.5" />
          <OutlinedStageText text="IJAZAH:" x={-282} y={40} textAnchor="start" fontSize={21} fill="#FECACA" mono={true} />
          <OutlinedStageText text={'"AMRAN" + VARIASI TAHUN'} x={282} y={42} textAnchor="end" fontSize={26} fill="#FDE047" />

          {/* Stamp: PN Makassar 2022 */}
          {stampPop > 0.02 && (
            <g transform={`translate(0, 108) scale(${stampPop}) rotate(-1.5)`}>
              <rect x="-305" y="-26" width="610" height="52" rx="10" fill="#B45309" stroke="#FDE047" strokeWidth="3.5" />
              <OutlinedStageText text="PENETAPAN PN MAKASSAR BARU TERBIT 2022!" x={0} y={9} fontSize={20} fill="#FFFFFF" mono={true} />
            </g>
          )}
        </g>
      );
    }

    case 'ijazah_sah_stamp': {
      const sealPop = springPop(progressIn(p, 0.14, 0.56), 5.8, 13.5);
      return (
        <g transform={`scale(${sealPop}) rotate(-3)`} filter="url(#paper-shadow-deep)">
          <rect
            x="-280"
            y="-85"
            width="560"
            height="170"
            rx="22"
            fill="#064E3B"
            fillOpacity={0.93}
            stroke="#34D399"
            strokeWidth="6"
          />
          <rect
            x="-264"
            y="-69"
            width="528"
            height="138"
            rx="14"
            fill="none"
            stroke="#A7F3D0"
            strokeOpacity={0.5}
            strokeWidth="2.5"
            strokeDasharray="10 8"
          />
          <circle cx="-192" cy="0" r="42" fill="#10B981" stroke="#FAF6EE" strokeWidth="4" />
          <path d="M -210 0 L -196 15 L -170 -14" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <OutlinedStageText text="SAH SECARA HUKUM" x={45} y={-2} fontSize={36} fill="#FFFFFF" />
          <OutlinedStageText text="AHMAD BASARAH · VERIFIKASI MPR RI" x={45} y={42} fontSize={19} fill="#A7F3D0" mono={true} />
        </g>
      );
    }

    case 'ijazah_poll_versus': {
      const leftPop = springPop(progressIn(p, 0.04, 0.45), 5.6, 13.0);
      const rightPop = springPop(progressIn(p, 0.22, 0.64), 5.6, 13.0);
      const pulse = 1 + Math.sin(t * 7) * 0.05;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Left Card: SAH */}
          <g transform={`translate(-162, -16) scale(${leftPop}) rotate(-2)`}>
            <rect x="-140" y="-150" width="280" height="300" rx="24" fill="#064E3B" stroke="#34D399" strokeWidth="7" />
            <circle cx="0" cy="-64" r="42" fill="#10B981" stroke="#ECFDF5" strokeWidth="4" />
            <path d="M -18 -64 L -4 -48 L 22 -78" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <OutlinedStageText text="SAH" x={0} y={46} fontSize={62} fill="#FFFFFF" />
            <OutlinedStageText text="ADA PENETAPAN PN 2022" x={0} y={114} fontSize={18} fill="#A7F3D0" mono={true} />
          </g>

          {/* Right Card: JANGGAL */}
          <g transform={`translate(162, -16) scale(${rightPop}) rotate(2)`}>
            <rect x="-140" y="-150" width="280" height="300" rx="24" fill="#7F1D1D" stroke="#F87171" strokeWidth="7" />
            <circle cx="0" cy="-64" r="42" fill="#DC2626" stroke="#FEF2F2" strokeWidth="4" />
            <OutlinedStageText text="!" x={0} y={-44} fontSize={54} fill="#FFFFFF" />
            <OutlinedStageText text="JANGGAL" x={0} y={46} fontSize={46} fill="#FDE047" />
            <OutlinedStageText text="2 DATA IJAZAH BERBEDA" x={0} y={114} fontSize={18} fill="#FECACA" mono={true} />
          </g>

          {/* Center ATAU */}
          <g transform={`translate(0, -16) scale(${pulse})`}>
            <circle cx="0" cy="0" r="42" fill="#FACC15" stroke="#0B111C" strokeWidth="6" />
            <OutlinedStageText text="VS" x={0} y={12} fontSize={32} fill="#111827" outline="#FFFFFF" outlineWidth={0} />
          </g>

          {/* Bottom Comment Callout */}
          <g transform={`translate(0, 190) scale(${pulse})`}>
            <rect x="-305" y="-34" width="610" height="68" rx="16" fill="#0F172A" stroke="#FACC15" strokeWidth="4" />
            <OutlinedStageText text={'TULIS "SAH" ATAU "JANGGAL" DI BAWAH!'} x={0} y={10} fontSize={23} fill="#FDE047" mono={true} />
          </g>
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * NEWS & CURRENT EVENTS ANIMATED VECTOR PROPS
     * ---------------------------------------------------------------------- */
    case 'police_siren': {
      const flashRed = 0.45 + 0.55 * Math.max(0, Math.sin(t * 14));
      const flashBlue = 0.45 + 0.55 * Math.max(0, -Math.sin(t * 14));
      const pulse = 1 + Math.sin(t * 12) * 0.035;
      return (
        <g transform={`scale(${pulse})`} filter="url(#paper-shadow-deep)">
          <circle cx="-75" cy="-42" r={130 * (0.7 + flashRed * 0.4)} fill="url(#siren-red-glow)" opacity={flashRed} />
          <circle cx="75" cy="-42" r={130 * (0.7 + flashBlue * 0.4)} fill="url(#siren-blue-glow)" opacity={flashBlue} />
          {/* Mounting bar */}
          <rect x="-155" y="42" width="310" height="44" rx="14" fill="#1E293B" stroke={strokeEdge} strokeWidth="6" />
          {/* Left Red Beacon */}
          <path d="M -132 42 L -116 -48 Q -76 -78 -36 -48 L -20 42 Z" fill="#DC2626" stroke={strokeEdge} strokeWidth="5" />
          <ellipse cx="-76" cy="-12" rx="26" ry="34" fill="#FCA5A5" opacity={0.35 + flashRed * 0.55} />
          {/* Center White Speaker */}
          <rect x="-20" y="-26" width="40" height="68" rx="8" fill="#E2E8F0" stroke="#0F172A" strokeWidth="4" />
          <line x1="-10" y1="-8" x2="10" y2="-8" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <line x1="-10" y1="8" x2="10" y2="8" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <line x1="-10" y1="24" x2="10" y2="24" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          {/* Right Blue Beacon */}
          <path d="M 20 42 L 36 -48 Q 76 -78 116 -48 L 132 42 Z" fill="#2563EB" stroke={strokeEdge} strokeWidth="5" />
          <ellipse cx="76" cy="-12" rx="26" ry="34" fill="#93C5FD" opacity={0.35 + flashBlue * 0.55} />
          <BrassPin cx={-130} cy={64} r={5} visible={showPins} />
          <BrassPin cx={130} cy={64} r={5} visible={showPins} />
        </g>
      );
    }

    case 'crime_map': {
      const scanR = ((t * 95) % 135) + 18;
      const scanOp = Math.max(0, 1 - scanR / 155);
      const pinBob = Math.sin(t * 5) * 7;
      return (
        <g filter="url(#paper-shadow-deep)">
          <rect x="-155" y="-125" width="310" height="250" rx="20" fill="#111C2D" stroke={strokeEdge} strokeWidth="7" />
          {/* Street grid lines */}
          <g stroke="#334155" strokeWidth="4" opacity={0.85}>
            <line x1="-150" y1="-45" x2="150" y2="-45" />
            <line x1="-150" y1="45" x2="150" y2="45" />
            <line x1="-55" y1="-120" x2="-55" y2="120" />
            <line x1="55" y1="-120" x2="55" y2="120" />
          </g>
          {/* Highlighted route / pursuit path */}
          <path
            d="M -120 75 L -55 45 L 55 45 L 55 -35 L 18 -35"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="7"
            strokeDasharray="14 9"
            strokeDashoffset={-t * 55}
            strokeLinecap="round"
          />
          {/* Target radar */}
          <circle cx="15" cy="-35" r={scanR} fill="none" stroke="#EF4444" strokeWidth="4" opacity={scanOp} />
          <circle cx="15" cy="-35" r="28" fill="#EF4444" fillOpacity={0.25} stroke="#EF4444" strokeWidth="3" />
          {/* Location Pin */}
          <g transform={`translate(15, ${-42 + pinBob})`}>
            <path d="M 0 0 C -26 -30 -34 -56 0 -78 C 34 -56 26 -30 0 0 Z" fill="#DC2626" stroke="#FAF6EE" strokeWidth="4" />
            <circle cx="0" cy="-46" r="10" fill="#FAF6EE" />
          </g>
        </g>
      );
    }

    case 'news_headline': {
      const tilt = Math.sin(t * 2.4) * 3;
      return (
        <g transform={`rotate(${tilt})`} filter="url(#paper-shadow-deep)">
          <rect x="-155" y="-175" width="310" height="350" rx="14" fill="#F6F1E6" stroke={strokeEdge} strokeWidth="7" />
          {/* Red Masthead */}
          <rect x="-135" y="-152" width="270" height="54" rx="8" fill="#B91C1C" />
          <rect x="-112" y="-134" width="160" height="18" rx="4" fill="#FAF6EE" />
          <circle cx="105" cy="-125" r="10" fill="#FDE047" />
          {/* Hero newspaper photo block */}
          <rect x="-135" y="-82" width="270" height="122" rx="8" fill="#1E293B" />
          <polygon points="-135,40 -42,-44 35,14 95,-26 135,40" fill="#475569" />
          <circle cx="84" cy="-48" r="16" fill="#F59E0B" />
          {/* Highlighted lines */}
          <rect x="-135" y="58" width="270" height="22" rx="4" fill="#FDE047" />
          <rect x="-135" y="94" width="230" height="14" rx="4" fill="#78716C" />
          <rect x="-135" y="120" width="185" height="14" rx="4" fill="#78716C" />
          <BrassPin cx={0} cy={-162} r={7} visible={showPins} />
        </g>
      );
    }

    case 'gavel_law': {
      const strike = Math.pow(Math.max(0, Math.sin(t * 3.8)), 6);
      const gavelAngle = lerp(-28, 6, strike);
      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Sound block */}
          <ellipse cx="30" cy="118" rx="125" ry="28" fill="url(#leather-rich)" stroke={strokeEdge} strokeWidth="6" />
          <rect x="-65" y="84" width="190" height="30" rx="10" fill="url(#brass-metal)" stroke={strokeEdge} strokeWidth="5" />
          {/* Shockwave ring on impact */}
          {strike > 0.6 && (
            <ellipse
              cx="30"
              cy="84"
              rx={lerp(40, 145, strike)}
              ry={lerp(12, 34, strike)}
              fill="none"
              stroke="#F2C344"
              strokeWidth="4"
              opacity={1 - strike * 0.6}
            />
          )}
          {/* Gavel Arm */}
          <g transform={`translate(-105, 40) rotate(${gavelAngle})`}>
            <rect x="0" y="-12" width="185" height="24" rx="9" fill="url(#leather-rich)" stroke={strokeEdge} strokeWidth="5" />
            <g transform="translate(155, 0) rotate(-18)">
              <rect x="-34" y="-68" width="68" height="136" rx="14" fill="url(#wood-frame)" stroke={strokeEdge} strokeWidth="6" />
              <rect x="-40" y="-58" width="80" height="20" rx="6" fill="url(#gold-3d)" />
              <rect x="-40" y="38" width="80" height="20" rx="6" fill="url(#gold-3d)" />
            </g>
          </g>
        </g>
      );
    }

    case 'timeline_clock': {
      const secAngle = t * 65;
      const minAngle = t * 12;
      return (
        <g filter="url(#paper-shadow-deep)">
          <circle cx="0" cy="0" r="158" fill="#111827" stroke={strokeEdge} strokeWidth="9" />
          <circle cx="0" cy="0" r="134" fill="#F8FAFC" stroke="#DC2626" strokeWidth="6" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <rect
              key={deg}
              x="-4"
              y="-122"
              width="8"
              height={deg % 90 === 0 ? 22 : 12}
              rx="3"
              fill={deg % 90 === 0 ? '#DC2626' : '#334155'}
              transform={`rotate(${deg})`}
            />
          ))}
          <rect x="-6" y="-80" width="12" height="84" rx="6" fill="#0F172A" transform={`rotate(${minAngle})`} />
          <rect x="-3.5" y="-108" width="7" height="118" rx="3.5" fill="#DC2626" transform={`rotate(${secAngle})`} />
          <circle cx="0" cy="0" r="14" fill="#DC2626" stroke="#FAF6EE" strokeWidth="4" />
        </g>
      );
    }

    case 'breaking_mic': {
      const wave = 1 + Math.sin(t * 9) * 0.08;
      return (
        <g filter="url(#paper-shadow-deep)">
          <circle cx="0" cy="-68" r={105 * wave} fill="none" stroke="#EF4444" strokeWidth="4" opacity={0.45} />
          <circle cx="0" cy="-68" r={138 * wave} fill="none" stroke="#F59E0B" strokeWidth="3" opacity={0.25} />
          {/* Handle */}
          <polygon points="-24,0 24,0 16,158 -16,158" fill="#1E293B" stroke={strokeEdge} strokeWidth="6" />
          {/* Press Cube Flag */}
          <rect x="-54" y="-6" width="108" height="62" rx="10" fill="#DC2626" stroke={strokeEdge} strokeWidth="5" />
          <rect x="-32" y="14" width="64" height="12" rx="4" fill="#FAF6EE" />
          <rect x="-22" y="34" width="44" height="8" rx="3" fill="#FDE047" />
          {/* Mic Foam Head */}
          <ellipse cx="0" cy="-76" rx="54" ry="64" fill="#334155" stroke={strokeEdge} strokeWidth="6" />
          <ellipse cx="-14" cy="-94" rx="16" ry="22" fill="#64748B" opacity={0.45} />
        </g>
      );
    }

    case 'chart_pulse': {
      const drawP = easeOutCubic(progressIn(p, 0.08, 0.85));
      return (
        <g filter="url(#paper-shadow-deep)">
          <rect x="-162" y="-128" width="324" height="256" rx="20" fill="#0F172A" stroke={strokeEdge} strokeWidth="7" />
          {[-60, 0, 60].map((gy) => (
            <line key={gy} x1="-132" y1={gy} x2="132" y2={gy} stroke="#1E293B" strokeWidth="3" />
          ))}
          <polyline
            points="-126,64 -62,22 -14,52 48,-42 122,-82"
            fill="none"
            stroke="#EF4444"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="420"
            strokeDashoffset={420 * (1 - drawP)}
          />
          {drawP > 0.85 && <circle cx="122" cy="-82" r="14" fill="#FDE047" stroke="#DC2626" strokeWidth="5" />}
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 0A. ANGER FRACTURING A LOVED HEART (Embers, Shockwaves & Crack)
     * ---------------------------------------------------------------------- */
    case 'anger_heart_fracture': {
      const heatPulse = Math.sin(t * 9) * 4;
      const crackOpen = easeOutCubic(progressIn(p, 0.18, 0.82));
      const shakeX = p > 0.2 && p < 0.7 ? Math.sin(t * 38) * 5 : 0;

      return (
        <g transform={`translate(${shakeX}, 0)`} filter="url(#paper-shadow-deep)">
          {/* Fiery Anger Aura Rings */}
          <circle cx="0" cy="-10" r={195 + heatPulse * 3} fill="#EF4444" opacity={0.14} />
          <circle
            cx="0"
            cy="-10"
            r={165 + ((t * 48) % 70)}
            fill="none"
            stroke="#F97316"
            strokeWidth="3.5"
            opacity={1 - ((t * 48) % 70) / 70}
          />

          {/* Rising Heat Sparks */}
          {Array.from({ length: 14 }).map((_, i) => {
            const cycle = (t * 0.9 + i * 0.14) % 1;
            const sx = -150 + ((i * 59) % 300) + Math.sin(t * 4 + i) * 14;
            const sy = 140 - cycle * 340;
            return (
              <circle
                key={i}
                cx={sx}
                cy={sy}
                r={3.5 + (i % 3) * 2}
                fill={i % 2 === 0 ? '#FB923C' : '#FDE047'}
                opacity={(1 - cycle) * 0.85}
              />
            );
          })}

          {/* Left Half & Right Half of Heart Separating Slightly as Anger Strikes */}
          <g transform={`translate(${-crackOpen * 12}, 0) rotate(${-crackOpen * 4})`}>
            <path
              d="M 0 155 C -145 62, -184 -54, -118 -124 C -64 -176, 0 -122, 0 -66 L -14 -8 L 12 48 L -8 102 Z"
              fill="url(#crimson-wax)"
              stroke={strokeEdge}
              strokeWidth="8"
            />
          </g>
          <g transform={`translate(${crackOpen * 12}, 0) rotate(${crackOpen * 4})`}>
            <path
              d="M 0 155 L -8 102 L 12 48 L -14 -8 L 0 -66 C 0 -122, 64 -176, 118 -124 C 184 -54, 145 62, 0 155 Z"
              fill="#B91C1C"
              stroke={strokeEdge}
              strokeWidth="8"
            />
          </g>

          {/* Jagged Lightning Fracture Glow Down Center */}
          <polyline
            points="0,-66 -14,-8 12,48 -8,102 0,152"
            fill="none"
            stroke="#FEF08A"
            strokeWidth={4 + crackOpen * 4}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.45 + crackOpen * 0.55}
          />
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 0B. SILENCE & TA'AWUDZ ACOUSTIC SHIELD (Dissolving Fiery Words)
     * ---------------------------------------------------------------------- */
    case 'calm_silence_shield': {
      const shieldPulse = 1 + Math.sin(t * 3.2) * 0.03;
      const deflect = easeOutCubic(progressIn(p, 0.25, 0.85));

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Soft Emerald Peace Aura */}
          <circle cx="0" cy="0" r="225" fill="url(#gold-aura)" opacity={0.45} />

          {/* Incoming Fiery Speech Bolts Blocked on Left */}
          {[-72, 0, 72].map((wy, idx) => {
            const travel = (t * 0.9 + idx * 0.33) % 1;
            const bx = lerp(-285, -135, travel);
            return (
              <g key={idx} transform={`translate(${bx}, ${wy})`} opacity={1 - travel * 0.85}>
                <polygon points="-28,-8 18,0 -28,8" fill="#F97316" />
                <circle cx="18" cy="0" r={6 + deflect * 4} fill="#FDE047" opacity={travel > 0.7 ? 0.9 : 0} />
              </g>
            );
          })}

          {/* Luminous Emerald-Gold Shield */}
          <g transform={`scale(${shieldPulse})`}>
            <path
              d="M 0 -210 L 195 -125 V 35 C 195 162, 102 246, 0 296 C -102 246, -195 162, -195 35 V -125 Z"
              fill="url(#emerald-jade)"
              stroke="url(#gold-3d)"
              strokeWidth="10"
            />
            <path
              d="M 0 -175 L 162 -102 V 30 C 162 135, 84 208, 0 252 C -84 208, -162 135, -162 30 V -102 Z"
              fill="none"
              stroke="#A7F3D0"
              strokeWidth="3.5"
              strokeDasharray="10 7"
              opacity={0.75}
            />

            {/* Calm Silent Lips / Lock + Ta'awudz Badge */}
            <circle cx="0" cy="-22" r="58" fill="#064E3B" stroke="#F2C344" strokeWidth="4" />
            <rect x="-26" y="-22" width="52" height="36" rx="8" fill="url(#gold-3d)" />
            <path d="M -16 -22 V -38 C -16 -52, 16 -52, 16 -38 V -22" fill="none" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
            <circle cx="0" cy="-4" r="5" fill="#064E3B" />

            <OutlinedStageText text="DIAM · TA'AWUDZ" x={0} y={94} fontSize={26} fill="#ECFDF5" mono={true} />
          </g>
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 0C. POSTURE STEP-DOWN CALMING (Berdiri → Duduk → Berbaring)
     * ---------------------------------------------------------------------- */
    case 'posture_step_calm': {
      // Highlights stage 1, 2, 3 progressively over scene progress
      const stage = p < 0.36 ? 1 : p < 0.7 ? 2 : 3;
      const heatLevel = lerp(0.95, 0.22, easeOutCubic(p));

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Descending Thermometer / Emotion Pressure Bar on Right */}
          <g transform="translate(215, 0)">
            <rect x="-22" y="-175" width="44" height="335" rx="22" fill="#0F172A" stroke={strokeEdge} strokeWidth="4" />
            <rect
              x="-13"
              y={150 - heatLevel * 305}
              width="26"
              height={heatLevel * 305}
              rx="13"
              fill={stage === 1 ? '#EF4444' : stage === 2 ? '#F59E0B' : '#38BDF8'}
            />
            <circle
              cx="0"
              cy="156"
              r="28"
              fill={stage === 1 ? '#EF4444' : stage === 2 ? '#F59E0B' : '#38BDF8'}
              stroke="#FAF6EE"
              strokeWidth="4"
            />
          </g>

          {/* Stepped Platform Stages: Stand -> Sit -> Lie Down */}
          {/* Step 1: Standing */}
          <g transform="translate(-175, -18)" opacity={stage === 1 ? 1 : 0.42}>
            <rect x="-58" y="130" width="116" height="18" rx="6" fill="#475569" />
            <circle cx="0" cy="-82" r="24" fill={stage === 1 ? '#FCA5A5' : '#CBD5E1'} />
            <rect x="-18" y="-52" width="36" height="92" rx="14" fill={stage === 1 ? '#EF4444' : '#64748B'} />
            <line x1="-8" y1="40" x2="-14" y2="128" stroke={stage === 1 ? '#EF4444' : '#64748B'} strokeWidth="14" strokeLinecap="round" />
            <line x1="8" y1="40" x2="14" y2="128" stroke={stage === 1 ? '#EF4444' : '#64748B'} strokeWidth="14" strokeLinecap="round" />
            <OutlinedStageText text="BERDIRI" x={0} y={182} fontSize={22} fill="#FAF6EE" mono={true} />
          </g>

          {/* Arrow 1 -> 2 */}
          <path d="M -110 25 L -65 50" stroke="#F2C344" strokeWidth="5" strokeDasharray="7 5" markerEnd="none" />

          {/* Step 2: Sitting */}
          <g transform="translate(-25, 42)" opacity={stage === 2 ? 1 : stage > 2 ? 0.55 : 0.35}>
            <rect x="-58" y="70" width="116" height="18" rx="6" fill="#475569" />
            <circle cx="0" cy="-64" r="24" fill={stage === 2 ? '#FDE68A' : '#CBD5E1'} />
            <path d="M -18 -34 L 18 -34 L 24 38 L 48 68 L 16 68 L 0 38 L -22 38 Z" fill={stage === 2 ? '#F59E0B' : '#64748B'} />
            <OutlinedStageText text="DUDUK" x={0} y={122} fontSize={22} fill="#FAF6EE" mono={true} />
          </g>

          {/* Arrow 2 -> 3 */}
          <path d="M 38 78 L 80 105" stroke="#38BDF8" strokeWidth="5" strokeDasharray="7 5" />

          {/* Step 3: Lying Down Calm */}
          <g transform="translate(80, 138)" opacity={stage === 3 ? 1 : 0.35}>
            <rect x="-78" y="28" width="156" height="18" rx="8" fill="#0F766E" />
            <circle cx="-48" cy="4" r="21" fill={stage === 3 ? '#BAE6FD' : '#CBD5E1'} />
            <rect x="-22" y="-6" width="92" height="28" rx="14" fill={stage === 3 ? '#38BDF8' : '#64748B'} />
            <OutlinedStageText text="REBAH" x={0} y={76} fontSize={22} fill="#BAE6FD" mono={true} />
          </g>
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 0D. WUDHU WATER COOLING ANGER FLAME (Api Padam Oleh Air)
     * ---------------------------------------------------------------------- */
    case 'wudhu_water_cool': {
      const coolP = easeOutCubic(progressIn(p, 0.25, 0.9));
      const flameScale = lerp(1.15, 0.12, coolP);
      const rippleP = (t * 1.1) % 1;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Cool Cyan Halo Growing */}
          <circle cx="0" cy="10" r={120 + coolP * 115} fill="#0284C7" opacity={0.12 + coolP * 0.18} />

          {/* Cupped Hands / Water Basin */}
          <path
            d="M -205 145 Q -105 218 0 185 Q 105 218 205 145 Q 155 110 0 132 Q -155 110 -205 145 Z"
            fill="url(#cyan-water)"
            stroke={strokeEdge}
            strokeWidth="6"
          />

          {/* Anger Flame Shrinking Under Water */}
          {flameScale > 0.14 && (
            <g transform={`translate(0, 128) scale(${flameScale})`} opacity={1 - coolP * 0.85}>
              <path
                d="M 0 -215 C 62 -140, 110 -75, 86 0 C 66 55, -66 55, -86 0 C -110 -75, -62 -140, 0 -215 Z"
                fill="#EF4444"
                stroke="#FDE047"
                strokeWidth="5"
              />
              <path
                d="M 0 -132 C 34 -85, 56 -40, 42 5 C 28 36, -28 36, -42 5 C -56 -40, -34 -85, 0 -132 Z"
                fill="#FDE047"
              />
            </g>
          )}

          {/* Falling Pure Wudhu Water Drops */}
          {Array.from({ length: 12 }).map((_, i) => {
            const cycle = (t * 1.65 + i * 0.18) % 1;
            const dx = -125 + ((i * 47) % 250);
            const dy = -225 + cycle * 355;
            return (
              <g key={i} transform={`translate(${dx}, ${dy})`} opacity={0.9}>
                <path d="M 0 -14 C 10 2, 10 14, 0 14 C -10 14, -10 2, 0 -14 Z" fill="#7DD3FC" stroke="#E0F2FE" strokeWidth="2" />
              </g>
            );
          })}

          {/* Expanding Peaceful Water Ripples */}
          <ellipse
            cx="0"
            cy="148"
            rx={45 + rippleP * 145}
            ry={10 + rippleP * 28}
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="4"
            opacity={1 - rippleP}
          />

          {/* Rising Peaceful Mist Bubbles once cooled */}
          {coolP > 0.4 &&
            [-65, -15, 45, 95].map((mx, idx) => {
              const rise = ((t * 0.8 + idx * 0.25) % 1) * 145;
              return (
                <circle
                  key={idx}
                  cx={mx + Math.sin(t * 3 + idx) * 12}
                  cy={65 - rise}
                  r={8 + (idx % 3) * 4}
                  fill="#E0F2FE"
                  opacity={(1 - rise / 145) * 0.7 * coolP}
                />
              );
            })}
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 1. DUST ON SMOOTH STONE WASHED BY HEAVY RAIN (QS Al-Baqarah 264)
     * ---------------------------------------------------------------------- */
    case 'dust_stone_rain': {
      // Phase 1 (0..0.4): dust particles float & settle onto polished stone
      // Phase 2 (0.35..1.0): dark rain clouds roll in & heavy diagonal rain washes dust away
      const rainIntensity = progressIn(p, 0.28, 0.65);
      const dustRemaining = 1 - easeOutCubic(progressIn(p, 0.45, 0.92));
      const cloudSlide = lerp(-120, 0, easeOutCubic(progressIn(p, 0.15, 0.55)));
      const stoneWetShine = progressIn(p, 0.55, 0.95);

      return (
        <g>
          {/* Ambient ground glow & stone pedestal */}
          <ellipse cx="0" cy="215" rx="340" ry="42" fill="#000000" opacity={0.32} />

          {/* Smooth Multi-Faceted Slick Stone */}
          <g filter="url(#paper-shadow-deep)">
            <path
              d="M -230 195 C -245 95, -165 -25, -35 -48 C 115 -72, 225 45, 235 195 Z"
              fill="url(#stone-slate)"
              stroke={strokeEdge}
              strokeWidth={designStyle === 'cinematic-dark' ? 3 : 6}
            />
            <path
              d="M -185 170 C -170 70, -85 -12, 15 -22 C 65 40, 120 110, 175 175 Z"
              fill="#64748B"
              opacity={0.45}
            />
            {/* Slick Wet Reflection Streak */}
            <path
              d="M -115 28 Q -35 -18 55 8 Q 10 38 -85 52 Z"
              fill="#E0F2FE"
              opacity={0.18 + stoneWetShine * 0.48}
            />
          </g>

          {/* Thin Layer of Golden Charity Dust Resting on Stone (washes away!) */}
          {dustRemaining > 0.02 && (
            <g opacity={dustRemaining}>
              <path
                d="M -135 16 Q -30 -32 85 -10 Q 55 18 -60 22 Z"
                fill="#EAB844"
                opacity={0.55}
              />
              {Array.from({ length: 24 }).map((_, i) => {
                const baseX = -120 + ((i * 37) % 240);
                const baseY = -12 + ((i * 19) % 45) + (1 - dustRemaining) * 185;
                const driftX = (1 - dustRemaining) * ((i % 2 === 0 ? -1 : 1) * 90);
                return (
                  <circle
                    key={i}
                    cx={baseX + driftX}
                    cy={baseY}
                    r={3 + (i % 4) * 1.6}
                    fill={i % 3 === 0 ? '#FFF0A8' : '#EAB844'}
                    opacity={0.85 * dustRemaining}
                  />
                );
              })}
            </g>
          )}

          {/* Rolling Storm Cloud */}
          <g transform={`translate(${cloudSlide}, -265)`} opacity={0.2 + rainIntensity * 0.8}>
            <path
              d="M -230 30 C -265 30, -275 -35, -215 -45 C -200 -105, -105 -125, -55 -85 C -15 -135, 95 -125, 120 -65 C 195 -65, 240 -5, 200 35 Z"
              fill="url(#rain-cloud-dark)"
              stroke="#94A3B8"
              strokeWidth="3"
            />
            {/* Lightning Flicker at Cloud Base */}
            {rainIntensity > 0.4 && Math.sin(t * 17) > 0.82 && (
              <polygon points="-15,30 15,30 -12,88 18,88 -24,160 -2,96 -28,96" fill="#FDE047" />
            )}
          </g>

          {/* Heavy Animated Rain Streaks Washing the Stone */}
          {rainIntensity > 0.05 && (
            <g opacity={rainIntensity * 0.85}>
              {Array.from({ length: 22 }).map((_, i) => {
                const rx = -240 + ((i * 53) % 480);
                const cycle = ((t * 2.6 + i * 0.19) % 1);
                const ry = -210 + cycle * 430;
                return (
                  <line
                    key={i}
                    x1={rx}
                    y1={ry}
                    x2={rx - 18}
                    y2={ry + 46}
                    stroke="#BAE6FD"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                );
              })}
              {/* Splash Ripples on Ground */}
              {[-140, -35, 75, 165].map((sx, idx) => {
                const sp = ((t * 2.2 + idx * 0.25) % 1);
                return (
                  <ellipse
                    key={idx}
                    cx={sx}
                    cy={205}
                    rx={10 + sp * 34}
                    ry={3 + sp * 9}
                    fill="none"
                    stroke="#7DD3FC"
                    strokeWidth="2.5"
                    opacity={1 - sp}
                  />
                );
              })}
            </g>
          )}
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 2. AL-JAZARI ELEPHANT WATER CLOCK & ROBOT SERVANT (1206 M)
     * ---------------------------------------------------------------------- */
    case 'al_jazari_elephant': {
      const pendulum = Math.sin(t * 3.4) * 14;
      const wheelRot = t * 55;
      const waterDropY = ((t * 1.8) % 1) * 78;

      return (
        <g transform="translate(0, 20)" filter="url(#paper-shadow-deep)">
          {/* Pedestal Water Basin */}
          <rect x="-255" y="195" width="510" height="44" rx="12" fill="url(#brass-metal)" stroke={strokeEdge} strokeWidth="4" />
          <rect x="-220" y="176" width="440" height="22" rx="8" fill="url(#cyan-water)" opacity={0.85} />

          {/* Ornate Indian Elephant Base */}
          <g>
            {/* Legs */}
            <rect x="-155" y="88" width="52" height="108" rx="14" fill="#334155" stroke={strokeEdge} strokeWidth="4" />
            <rect x="-72" y="96" width="48" height="100" rx="14" fill="#1E293B" stroke={strokeEdge} strokeWidth="4" />
            <rect x="28" y="96" width="48" height="100" rx="14" fill="#1E293B" stroke={strokeEdge} strokeWidth="4" />
            <rect x="92" y="88" width="52" height="108" rx="14" fill="#334155" stroke={strokeEdge} strokeWidth="4" />

            {/* Elephant Torso */}
            <ellipse cx="-12" cy="48" rx="176" ry="96" fill="#475569" stroke={strokeEdge} strokeWidth="5" />
            {/* Decorative Red & Gold Saddle Cloth */}
            <path d="M -115 -34 L 95 -34 L 118 82 L -132 82 Z" fill="url(#crimson-wax)" stroke="#F2C344" strokeWidth="4" />
            <path d="M -95 45 Q 0 78 95 45" fill="none" stroke="#F2C344" strokeWidth="5" strokeDasharray="10 8" />

            {/* Elephant Head & Swaying Trunk */}
            <circle cx="152" cy="18" r="64" fill="#475569" stroke={strokeEdge} strokeWidth="4" />
            <path
              d={`M 192 22 Q ${238 + pendulum * 0.4} 88 ${205 + pendulum * 0.7} 148`}
              fill="none"
              stroke="#475569"
              strokeWidth="26"
              strokeLinecap="round"
            />
            {/* Ivory Tusk */}
            <path d="M 168 48 Q 214 58 228 30" fill="none" stroke="url(#ivory-tusk)" strokeWidth="12" strokeLinecap="round" />
            <ellipse cx="122" cy="12" rx="30" ry="44" fill="#334155" />
            <circle cx="172" cy="-2" r="7" fill="#FAF6EE" />
            <circle cx="174" cy="-2" r="3.5" fill="#1C1917" />
          </g>

          {/* Howdah Pavilion Tower on Elephant's Back */}
          <g transform="translate(-12, -130)">
            <rect x="-12" y="-128" width="24" height="104" fill="url(#brass-metal)" />
            <rect x="-92" y="-128" width="18" height="104" fill="url(#brass-metal)" />
            <rect x="74" y="-128" width="18" height="104" fill="url(#brass-metal)" />
            <rect x="-108" y="-32" width="216" height="28" rx="6" fill="url(#gold-3d)" stroke={strokeEdge} strokeWidth="3" />

            {/* Mechanical Scribe & Rotating Zodiac Gear Dial */}
            <SpurGear cx={0} cy={-86} radius={44} teeth={10} rotation={wheelRot} />
            <g transform={`translate(-48, -68) rotate(${pendulum * 0.6})`}>
              <rect x="-12" y="-26" width="24" height="38" rx="8" fill="#0F766E" stroke="#F2C344" strokeWidth="2.5" />
              <circle cx="0" cy="-38" r="14" fill="#E2A87E" />
              <path d="M -16 -42 Q 0 -62 16 -42 Z" fill="#FAF6EE" />
            </g>

            {/* Dome & Rotating Phoenix Finial */}
            <path
              d="M -105 -128 Q 0 -225 105 -128 Z"
              fill="url(#emerald-jade)"
              stroke="#F2C344"
              strokeWidth="5"
            />
            <g transform={`translate(0, -206) rotate(${pendulum})`}>
              <polygon points="-24,0 24,-10 8,14 -18,12" fill="url(#gold-3d)" />
              <circle cx="16" cy="-8" r="7" fill="#FDE047" />
            </g>
          </g>

          {/* Animated Wudhu Water Pouring Mechanism */}
          <g transform="translate(215, -35)">
            <circle cx="0" cy="0" r="16" fill="url(#gold-3d)" />
            <circle cx="0" cy={26 + waterDropY} r="9" fill="#38BDF8" opacity={0.9} />
            <circle cx="-10" cy={46 + waterDropY * 0.7} r="6" fill="#BAE6FD" opacity={0.75} />
          </g>
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 3. INTERLOCKING GEARS & CRANKSHAFT / PISTON LINKAGE (Al-Jazari Tech)
     * ---------------------------------------------------------------------- */
    case 'gear_crankshaft': {
      const theta = t * 2.4;
      const deg1 = (theta * 180) / Math.PI;
      const deg2 = -deg1 * (12 / 8) + 15;
      const crankR = 66;
      const pinX = -65 + Math.cos(theta) * crankR;
      const pinY = 40 + Math.sin(theta) * crankR;
      const sliderX = 165 + Math.cos(theta) * 42;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Blueprint Technical Grid Circle */}
          <circle cx="0" cy="0" r="245" fill="#0F172A" fillOpacity={0.6} stroke="#38BDF8" strokeWidth="2" strokeDasharray="10 8" />
          <line x1="-245" y1="40" x2="255" y2="40" stroke="#38BDF8" strokeWidth="2" opacity={0.35} />

          {/* Interlocking Spur Gears */}
          <SpurGear cx={-65} cy={40} radius={95} teeth={12} rotation={deg1} fill="url(#gold-3d)" stroke={strokeEdge} />
          <SpurGear cx={92} cy={-85} radius={62} teeth={8} rotation={deg2} fill="url(#steel-blade)" stroke={strokeEdge} />

          {/* Crankshaft Connecting Rod & Sliding Piston */}
          <rect x="115" y="-5" width="155" height="90" rx="14" fill="#1E293B" stroke="#94A3B8" strokeWidth="4" />
          <rect x={sliderX - 38} y="8" width="76" height="64" rx="10" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="3" />
          <line x1={pinX} y1={pinY} x2={sliderX} y2="40" stroke="#FAF6EE" strokeWidth="14" strokeLinecap="round" />
          <line x1={pinX} y1={pinY} x2={sliderX} y2="40" stroke="#C2410C" strokeWidth="7" strokeLinecap="round" />
          <circle cx={pinX} cy={pinY} r="14" fill="#F2C344" stroke="#1C1917" strokeWidth="3" />
          <circle cx={sliderX} cy="40" r="11" fill="#F2C344" stroke="#1C1917" strokeWidth="3" />
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 4. TAHAJUD NIGHT SANCTUARY & EGO CONTRAST (Jebakan Ujub)
     * ---------------------------------------------------------------------- */
    case 'tahajud_sanctuary': {
      const sway = Math.sin(t * 2.5) * 6;
      const starPulse = 0.65 + 0.35 * Math.sin(t * 3.8);
      const egoPulse = 1 + Math.sin(t * 4.5) * 0.06;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Moorish Arch Window Framing Night Sky */}
          <path
            d="M -215 190 L -215 -35 C -215 -180, -90 -245, 0 -275 C 90 -245, 215 -180, 215 -35 L 215 190 Z"
            fill="#0B132B"
            stroke="url(#gold-3d)"
            strokeWidth="8"
          />
          {/* Crescent Moon & Twinkling Stars */}
          <circle cx="-95" cy="-145" r="34" fill="#FDE68A" />
          <circle cx="-80" cy="-152" r="30" fill="#0B132B" />
          {[
            [-20, -185],
            [68, -162],
            [125, -105],
            [-135, -75],
            [25, -95],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={4 + (i % 2) * 2} fill="#FEF08A" opacity={starPulse} />
          ))}

          {/* Hanging Brass Mosque Lantern */}
          <g transform={`translate(0, -230) rotate(${sway})`}>
            <line x1="0" y1="0" x2="0" y2="54" stroke="#F2C344" strokeWidth="4" />
            <circle cx="0" cy="88" r="52" fill="url(#candle-glow)" />
            <polygon points="-22,54 22,54 28,108 -28,108" fill="#F2C344" stroke="#FAF6EE" strokeWidth="3" />
            <polygon points="-14,64 14,64 17,98 -17,98" fill="#FFFBEB" />
          </g>

          {/* Ornate Prayer Mat (Sajadah) */}
          <polygon points="-195,195 195,195 145,112 -145,112" fill="url(#crimson-wax)" stroke="#F2C344" strokeWidth="4" />
          <polygon points="-150,180 150,180 116,125 -116,125" fill="none" stroke="#FDE68A" strokeWidth="2.5" strokeDasharray="8 6" />

          {/* Praying Silhouette vs Subtle Pride Warning Ring */}
          <g transform={`translate(0, 72) scale(${egoPulse})`}>
            <circle cx="0" cy="-42" r="32" fill="#E2C091" />
            <path d="M -38 -42 Q 0 -86 38 -42 Z" fill="#FAF6EE" />
            <path d="M -52 65 L -32 -8 L 32 -8 L 52 65 Z" fill="#0F766E" stroke="#FAF6EE" strokeWidth="3" />
            {/* Radiant Heart vs Warning Halo */}
            <circle cx="0" cy="20" r="14" fill="#FDE047" opacity={0.85} />
          </g>
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 5. ONE WORD PLUNGING INTO EAST–WEST ABYSS (HR Bukhari & Muslim)
     * ---------------------------------------------------------------------- */
    case 'one_word_abyss': {
      const fallCycle = progressIn(p, 0.2, 0.92);
      const dropY = lerp(-175, 165, easeOutCubic(fallCycle));
      const bubbleScale = springPop(progressIn(p, 0.0, 0.35), 5.2, 12);

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Deep Canyon / Horizon Background */}
          <path d="M -270 -65 L -105 45 L -65 215 L -270 215 Z" fill="#3F2212" stroke="#78350F" strokeWidth="3" />
          <path d="M 270 -65 L 105 45 L 65 215 L 270 215 Z" fill="#3F2212" stroke="#78350F" strokeWidth="3" />
          <polygon points="-105,45 105,45 65,215 -65,215" fill="url(#abyss-canyon)" />

          {/* East <-> West Horizon Compass Line */}
          <line x1="-245" y1="-95" x2="245" y2="-95" stroke="#F2C344" strokeWidth="4" strokeDasharray="10 8" />
          <OutlinedStageText text="TIMUR" x={-195} y={-112} fontSize={26} fill="#FDE68A" mono={true} />
          <OutlinedStageText text="BARAT" x={195} y={-112} fontSize={26} fill="#FDE68A" mono={true} />

          {/* Falling Heavy Word-Meteor */}
          <g transform={`translate(0, ${dropY}) scale(${bubbleScale})`}>
            {/* Motion Trail */}
            {fallCycle > 0.1 && (
              <polygon points="-36,0 36,0 0,-115" fill="#EF4444" opacity={0.48} />
            )}
            <rect x="-112" y="-36" width="224" height="72" rx="22" fill="url(#crimson-wax)" stroke="#FAF6EE" strokeWidth="5" />
            <OutlinedStageText text="1 KALIMAT" x={0} y={12} fontSize={32} fill="#FAF6EE" />
          </g>
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 6. SOCIAL MEDIA SPOTLIGHT & HOLLOW APPLAUSE
     * ---------------------------------------------------------------------- */
    case 'social_spotlight': {
      const popBob = Math.sin(t * 4.5) * 10;
      const flash = Math.sin(t * 9) > 0.85 ? 0.55 : 0;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Camera Spotlight Cone */}
          <polygon points="0,-290 -240,210 240,210" fill="url(#overhead-beam)" opacity={0.75 + flash} />

          {/* Smartphone Stage */}
          <rect x="-126" y="-190" width="252" height="390" rx="34" fill="#1E293B" stroke={strokeEdge} strokeWidth="7" />
          <rect x="-106" y="-158" width="212" height="320" rx="18" fill="#0F172A" />
          <polygon points="-106,-158 55,-158 -106,35" fill="url(#glass-glare)" />

          {/* Floating Like / Heart Badges Popping Out */}
          <g transform={`translate(-98, ${-72 + popBob})`}>
            <rect x="-68" y="-30" width="136" height="56" rx="18" fill="url(#crimson-wax)" stroke="#FAF6EE" strokeWidth="4" />
            <OutlinedStageText text="♥ +999" x={0} y={10} fontSize={28} fill="#FAF6EE" mono={true} />
          </g>
          <g transform={`translate(105, ${18 - popBob * 0.8})`}>
            <rect x="-74" y="-30" width="148" height="56" rx="18" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="4" />
            <OutlinedStageText text="VIRAL!" x={0} y={10} fontSize={28} fill="#1C1917" mono={true} />
          </g>

          {/* Cracked Empty Trophy / Zero Inside */}
          <circle cx="0" cy="48" r="54" fill="none" stroke="#EF4444" strokeWidth="8" strokeDasharray="14 8" />
          <OutlinedStageText text="0" x={0} y={66} fontSize={54} fill="#FCA5A5" mono={true} />
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 7. HIDDEN CHARITY & SINCERITY BLOOM (Tangan Kanan & Kiri)
     * ---------------------------------------------------------------------- */
    case 'hands_sincerity': {
      const floatCoin = Math.sin(t * 3.8) * 12;
      const ringPulse = (t * 0.8) % 1;

      return (
        <g filter="url(#paper-shadow-deep)">
          {/* Expanding Sincerity Halo */}
          <circle cx="0" cy="-10" r={90 + ringPulse * 140} fill="none" stroke="#34D399" strokeWidth="4" opacity={(1 - ringPulse) * 0.7} />
          <circle cx="0" cy="-10" r="185" fill="url(#gold-aura)" opacity={0.55} />

          {/* Veil Divider Between Right Hand and Left Hand */}
          <rect x="-6" y="-210" width="12" height="400" rx="6" fill="url(#gold-3d)" opacity={0.85} />

          {/* Right Side: Golden Giving Hand & Glowing Coin */}
          <g transform="translate(-115, 25)">
            <path d="M -95 45 L -25 18 C 10 5, 38 24, 24 46 L -65 95 Z" fill="#E2A87E" stroke={strokeEdge} strokeWidth="4" />
            <g transform={`translate(28, ${-68 + floatCoin})`}>
              <RealisticGoldCoin x={0} y={0} r={48} label="★" t={t} />
            </g>
          </g>

          {/* Left Side: Blooming Emerald Heart Shield */}
          <g transform="translate(115, -10)">
            <path
              d="M 0 112 C -92 46, -118 -38, -74 -84 C -40 -120, 0 -86, 0 -52 C 0 -86, 40 -120, 74 -84 C 118 -38, 92 46, 0 112 Z"
              fill="url(#emerald-jade)"
              stroke="#FAF6EE"
              strokeWidth="7"
            />
            <path d="M -30 8 L -6 34 L 42 -22" fill="none" stroke="#FAF6EE" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 8. ILLUMINATED HADITH / SCIENCE MANUSCRIPT LIBRARY
     * ---------------------------------------------------------------------- */
    case 'hadith_library': {
      const quillX = -45 + Math.sin(t * 4.5) * 42;
      const quillY = -12 + Math.cos(t * 9) * 8;

      return (
        <g filter="url(#paper-shadow-deep)">
          <circle cx="0" cy="-20" r="220" fill="url(#candle-glow)" opacity={0.45} />
          {/* Leather Book Cover */}
          <rect x="-228" y="-92" width="456" height="260" rx="18" fill="url(#leather-rich)" stroke="url(#gold-3d)" strokeWidth="6" />
          {/* Left & Right Parchment Pages */}
          <path d="M -205 -72 L -8 -58 L -8 148 L -205 135 Z" fill="#FAF5E8" stroke="#D4C19C" strokeWidth="3" />
          <path d="M 8 -58 L 205 -72 L 205 135 L 8 148 Z" fill="#F4ECDA" stroke="#D4C19C" strokeWidth="3" />
          {/* Calligraphy / Manuscript Lines */}
          {[-28, 6, 40, 74, 108].map((ly, i) => (
            <g key={i}>
              <line x1="-175" y1={ly} x2="-36" y2={ly + 4} stroke="#8C6D46" strokeWidth="8" strokeLinecap="round" />
              <line x1="36" y1={ly + 4} x2="175" y2={ly} stroke="#8C6D46" strokeWidth="8" strokeLinecap="round" />
            </g>
          ))}
          {/* Animated Golden Feather Quill */}
          <g transform={`translate(${quillX}, ${quillY}) rotate(-28)`}>
            <path d="M 0 0 C 12 -65, 58 -125, 92 -148 C 74 -85, 42 -28, 12 8 Z" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="3" />
            <line x1="0" y1="0" x2="78" y2="-128" stroke="#FAF6EE" strokeWidth="3" />
          </g>
          <BrassPin cx={0} cy={-56} r={7} visible={showPins} />
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 9. HEART VS PRIDE STONE BALANCE SCALE
     * ---------------------------------------------------------------------- */
    case 'heart_balance': {
      const tilt = lerp(-12, 14, easeOutCubic(progressIn(p, 0.2, 0.85))) + Math.sin(t * 2.5) * 3;
      return (
        <g filter="url(#paper-shadow-deep)">
          <ellipse cx="0" cy="185" rx="155" ry="30" fill="url(#leather-rich)" stroke={strokeEdge} strokeWidth="5" />
          <rect x="-15" y="-175" width="30" height="350" rx="8" fill="url(#brass-metal)" stroke={strokeEdge} strokeWidth="4" />
          <g transform={`rotate(${tilt} 0 -150)`}>
            <rect x="-215" y="-162" width="430" height="22" rx="9" fill="url(#gold-3d)" stroke={strokeEdge} strokeWidth="4" />
            {/* Left Pan: Radiant Heart */}
            <g transform={`translate(-180, -140) rotate(${-tilt})`}>
              <line x1="0" y1="0" x2="-48" y2="122" stroke="#D4C7AE" strokeWidth="4" strokeDasharray="7 4" />
              <line x1="0" y1="0" x2="48" y2="122" stroke="#D4C7AE" strokeWidth="4" strokeDasharray="7 4" />
              <path d="M -76 122 Q 0 176 76 122 Z" fill="url(#brass-metal)" stroke={strokeEdge} strokeWidth="4" />
              <path
                d="M 0 112 C -46 82, -58 42, -36 22 C -18 6, 0 22, 0 38 C 0 22, 18 6, 36 22 C 58 42, 46 82, 0 112 Z"
                fill="url(#crimson-wax)"
                stroke="#FAF6EE"
                strokeWidth="4"
              />
            </g>
            {/* Right Pan: Heavy Ego / Pride Boulder */}
            <g transform={`translate(180, -140) rotate(${-tilt})`}>
              <line x1="0" y1="0" x2="-48" y2="122" stroke="#D4C7AE" strokeWidth="4" strokeDasharray="7 4" />
              <line x1="0" y1="0" x2="48" y2="122" stroke="#D4C7AE" strokeWidth="4" strokeDasharray="7 4" />
              <path d="M -76 122 Q 0 176 76 122 Z" fill="url(#brass-metal)" stroke={strokeEdge} strokeWidth="4" />
              <polygon points="-44,120 -32,68 18,60 48,96 38,120" fill="url(#stone-slate)" stroke="#FAF6EE" strokeWidth="4" />
            </g>
          </g>
          <BrassPin cx={0} cy={-150} r={10} visible={showPins} />
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * 10. LAYERED MOSQUE DAWN SKYLINE
     * ---------------------------------------------------------------------- */
    case 'mosque_skyline':
    case 'mosque': {
      const lanternSwing = Math.sin(t * 3.1) * 7;
      return (
        <g filter="url(#paper-shadow-deep)">
          <ellipse cx="0" cy="-25" rx="255" ry="205" fill="url(#gold-aura)" />
          {/* Background Secondary Domes */}
          <path d="M -250 170 L -250 40 Q -180 -45 -110 40 L -110 170 Z" fill="#1E4D45" opacity={0.85} />
          <path d="M 110 170 L 110 40 Q 180 -45 250 40 L 250 170 Z" fill="#1E4D45" opacity={0.85} />
          {/* Minarets */}
          <rect x="-210" y="-85" width="44" height="255" rx="8" fill="#E8D8B9" stroke={strokeEdge} strokeWidth="5" />
          <rect x="166" y="-85" width="44" height="255" rx="8" fill="#E8D8B9" stroke={strokeEdge} strokeWidth="5" />
          <polygon points="-218,-85 -188,-160 -158,-85" fill="url(#gold-3d)" stroke={strokeEdge} strokeWidth="4" />
          <polygon points="158,-85 188,-160 218,-85" fill="url(#gold-3d)" stroke={strokeEdge} strokeWidth="4" />
          {/* Main Central Dome */}
          <path
            d="M -145 170 L -145 -15 Q -145 -155 0 -205 Q 145 -155 145 -15 L 145 170 Z"
            fill="url(#emerald-jade)"
            stroke={strokeEdge}
            strokeWidth="7"
          />
          <path d="M -64 170 L -64 52 Q 0 -18 64 52 L 64 170 Z" fill="#0F172A" stroke="url(#gold-3d)" strokeWidth="5" />
          <g transform={`translate(0, 22) rotate(${lanternSwing} 0 -12)`}>
            <line x1="0" y1="-12" x2="0" y2="30" stroke="#F2C344" strokeWidth="4" />
            <circle cx="0" cy="52" r="32" fill="url(#candle-glow)" />
            <polygon points="-15,30 15,30 19,64 -19,64" fill="#F5B335" stroke="#FAF6EE" strokeWidth="3" />
          </g>
          <circle cx="0" cy="-232" r="22" fill="url(#gold-3d)" stroke={strokeEdge} strokeWidth="3" />
        </g>
      );
    }

    /* ----------------------------------------------------------------------
     * FALLBACKS & UPGRADED CLASSIC PROPS
     * ---------------------------------------------------------------------- */
    case 'scholar':
      return (
        <PaperScholarFigure
          x={0}
          y={45}
          scale={1.5}
          t={t}
          robeColor="#2B7D88"
          cloakColor="#FAF6EE"
          turbanColor="#FAF6EE"
          armLeftAngle={-24 + Math.sin(t * 4.2) * 18}
          armRightAngle={28 + Math.cos(t * 3.8) * 20}
          headTilt={Math.sin(t * 2.8) * 5}
          showPins={showPins}
        />
      );

    case 'coins': {
      const floatY = Math.sin(t * 4.2) * 14;
      if (designStyle !== 'manuscript-classic') {
        return (
          <g filter="url(#paper-shadow-deep)">
            <Rupiah100kIcon x={0} y={-15} scale={1.55} t={t} />
            <g transform={`translate(-138, ${88 + floatY * 0.6})`}>
              <RealisticGoldCoin x={0} y={0} r={34} label="Rp" t={t + 0.5} />
            </g>
            <g transform={`translate(142, ${-95 - floatY * 0.6})`}>
              <RealisticGoldCoin x={0} y={0} r={32} label="Rp" t={t + 1.1} />
            </g>
          </g>
        );
      }
      return (
        <g filter="url(#paper-shadow-deep)">
          <ellipse cx="0" cy="62" rx="172" ry="124" fill="url(#terracotta-glaze)" stroke={strokeEdge} strokeWidth="8" />
          <rect x="-48" y="-76" width="96" height="18" rx="7" fill="#4A1B0D" />
          <g transform={`translate(-92, ${-118 + floatY * 0.7})`}>
            <RealisticGoldCoin x={0} y={0} r={42} label="★" t={t + 0.5} />
          </g>
          <g transform={`translate(0, ${-150 + floatY})`}>
            <RealisticGoldCoin x={0} y={0} r={60} label="★" t={t} />
          </g>
          <g transform={`translate(95, ${-110 - floatY * 0.6})`}>
            <RealisticGoldCoin x={0} y={0} r={38} label="★" t={t + 1.1} />
          </g>
        </g>
      );
    }

    case 'compass': {
      const needleAngle = Math.sin(t * 2.6) * 28 + t * 24;
      return (
        <g filter="url(#paper-shadow-deep)">
          <circle cx="0" cy="0" r="165" fill="url(#brass-metal)" stroke={strokeEdge} strokeWidth="8" />
          <circle cx="0" cy="0" r="132" fill="#1C2E3F" stroke="#F2C344" strokeWidth="4" />
          <g transform={`rotate(${needleAngle})`}>
            <polygon points="0,-108 24,0 0,-20 -24,0" fill="#E34B3D" />
            <polygon points="0,108 24,0 0,20 -24,0" fill="#FAF6EE" />
          </g>
          <BrassPin cx={0} cy={0} r={11} visible={showPins} />
        </g>
      );
    }

    case 'lamp':
      return (
        <g filter="url(#paper-shadow-deep)">
          <circle cx="0" cy="-35" r={195 * (0.92 + Math.sin(t * 11) * 0.08)} fill="url(#candle-glow)" />
          <ellipse cx="0" cy="148" rx="96" ry="24" fill="url(#brass-metal)" stroke={strokeEdge} strokeWidth="6" />
          <rect x="-18" y="42" width="36" height="104" rx="8" fill="url(#brass-metal)" stroke={strokeEdge} strokeWidth="5" />
          <polygon points="-76,48 76,48 56,-88 -56,-88" fill="#F2C344" stroke={strokeEdge} strokeWidth="6" />
          <polygon points="-44,32 44,32 32,-70 -32,-70" fill="#FFF7D6" opacity={0.9} />
          <path d="M -64 -88 Q 0 -150 64 -88 Z" fill="url(#brass-metal)" stroke={strokeEdge} strokeWidth="5" />
        </g>
      );

    case 'scale':
      return (
        <RichVectorSceneProp
          prop="heart_balance"
          t={t}
          localT={localT}
          sceneSpan={sceneSpan}
          designStyle={designStyle}
          layers={layers}
        />
      );

    case 'scroll':
      return (
        <RichVectorSceneProp
          prop="hadith_library"
          t={t}
          localT={localT}
          sceneSpan={sceneSpan}
          designStyle={designStyle}
          layers={layers}
        />
      );

    case 'phone':
      return (
        <RichVectorSceneProp
          prop="social_spotlight"
          t={t}
          localT={localT}
          sceneSpan={sceneSpan}
          designStyle={designStyle}
          layers={layers}
        />
      );

    case 'heart':
      return (
        <RichVectorSceneProp
          prop="hands_sincerity"
          t={t}
          localT={localT}
          sceneSpan={sceneSpan}
          designStyle={designStyle}
          layers={layers}
        />
      );

    case 'warning':
    default: {
      const pulse = 1 + Math.sin(t * 7) * 0.04;
      return (
        <g transform={`scale(${pulse}) rotate(${Math.sin(t * 4) * 3})`} filter="url(#paper-shadow-deep)">
          <polygon
            points="0,-175 172,128 -172,128"
            fill="url(#crimson-wax)"
            stroke={strokeEdge}
            strokeWidth="10"
            strokeLinejoin="round"
          />
          <rect x="-18" y="-68" width="36" height="108" rx="14" fill="#FAF6EE" />
          <circle cx="0" cy="76" r="20" fill="#FAF6EE" />
        </g>
      );
    }
  }
}
