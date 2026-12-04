'use client';

import React from 'react';
import {
  BrassPin,
  CutoutTextWord,
  FloatingDustMotes,
  IslamicGeometricRosette,
  OutlinedStageText,
  RealisticGoldCoin,
  StudioDeskSurface,
} from '@/components/motion/CutoutPrimitives';
import { DesignStyleId } from '@/lib/themes';
import {
  StageLayersConfig,
  easeInCubic,
  lerp,
  paperBoilFrame,
  progressIn,
  springPop,
} from '@/lib/timeline';

function splitTitleLines(title: string): string[] {
  const words = title.trim().toUpperCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return ['EDUKASI ISLAMI'];
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length > 12 && current) {
      lines.push(current);
      current = w;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

/* ============================================================================
 * DYNAMIC TITLE BUMPER (2.8s)
 * ============================================================================ */
export function DynamicTitleBumper({
  t,
  layers,
  selectedTitle,
  category,
  emblem,
  designStyle = 'cinematic-dark',
}: {
  t: number;
  layers: StageLayersConfig;
  selectedTitle: string;
  category: string;
  emblem:
    | 'scale'
    | 'wing'
    | 'coin'
    | 'lens'
    | 'scroll'
    | 'mosque'
    | 'heart'
    | 'compass'
    | 'news_alert'
    | 'gavel';
  designStyle?: DesignStyleId;
}) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const lines = splitTitleLines(selectedTitle);
  const maxLen = Math.max(...lines.map((l) => l.length), 6);
  const letterW = Math.min(76, Math.max(46, Math.floor(840 / maxLen)));
  const letterH = Math.round(letterW * 1.22);
  const fontSize = Math.round(letterW * 0.74);
  const gap = Math.max(4, Math.round(letterW * 0.09));
  const rowStep = letterH + 20;
  const startY = Math.max(270, 445 - ((lines.length - 1) * rowStep) / 2);

  const emblemPop = springPop(progressIn(t, 0.12, 0.8), 5.2, 12.5);
  const bannerDrop = springPop(progressIn(t, 0.0, 0.45), 5.6, 13);
  const outroPush = easeInCubic(progressIn(t, 2.38, 2.8));
  const camScale = lerp(1.0, 1.09, outroPush);
  const whiteEdge = layers.whiteCutoutBorder ? '#FAF6EE' : 'none';

  const isCinematic = designStyle === 'cinematic-dark';
  const isKurz = designStyle === 'kurzgesagt-vector';
  const isNewsEmblem = emblem === 'news_alert' || emblem === 'gavel';
  const bgUrl = isNewsEmblem && isCinematic
    ? 'url(#style-crimson-news-bg)'
    : isCinematic
    ? 'url(#style-cinematic-bg)'
    : isKurz
    ? 'url(#style-kurzgesagt-bg)'
    : 'url(#style-manuscript-bg)';
  const rosetteColor = isNewsEmblem ? '#EF4444' : isCinematic ? '#F2C344' : isKurz ? '#38BDF8' : '#8D5E2A';

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={bgUrl} />
      {isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}
      {!isKurz && (
        <rect
          width="1080"
          height="1920"
          fill="url(#arabesque-grid)"
          opacity={isCinematic ? 0.26 : 0.85}
        />
      )}
      {!isCinematic && !isKurz && <rect width="1080" height="1920" fill="url(#studio-spotlight)" />}

      {/* Rotating Sunburst & Islamic Geometric Rosette */}
      <g transform={`translate(540, 1180) rotate(${t * 8})`} opacity={isCinematic ? 0.08 : 0.13}>
        {Array.from({ length: 16 }).map((_, i) => (
          <polygon
            key={i}
            points="-48,-960 48,-960 0,0"
            fill={rosetteColor}
            transform={`rotate(${i * (360 / 16)})`}
          />
        ))}
      </g>
      <IslamicGeometricRosette
        cx={540}
        cy={1180}
        radius={390}
        rotation={-t * 5}
        color={rosetteColor}
        opacity={isNewsEmblem ? 0.12 : isCinematic ? 0.2 : 0.14}
      />

      {/* Pinned Category Banner (No Channel Name) */}
      <g transform={`translate(540, 140) scale(${bannerDrop})`} filter="url(#paper-shadow-deep)">
        <rect
          x="-270"
          y="-32"
          width="540"
          height="64"
          rx={isKurz ? 32 : 10}
          fill={isNewsEmblem ? '#B91C1C' : isCinematic ? '#0F172A' : isKurz ? '#1E3A8A' : '#1F1914'}
          stroke={isNewsEmblem ? '#FAF6EE' : isCinematic ? '#F2C344' : isKurz ? '#38BDF8' : whiteEdge === 'none' ? '#4C3B2A' : whiteEdge}
          strokeWidth={isCinematic || isKurz ? '3.5' : '5'}
        />
        <text
          x="0"
          y="9"
          textAnchor="middle"
          fill={isNewsEmblem ? '#FAF6EE' : isKurz ? '#BAE6FD' : '#F2C344'}
          fontSize="21"
          fontWeight="800"
          letterSpacing="1.6"
          className="stage-font-mono"
        >
          {isNewsEmblem ? 'NEWS AISTORY' : category.toUpperCase().slice(0, 32)}
        </text>
        {designStyle === 'manuscript-classic' && (
          <>
            <BrassPin cx={-236} cy={0} r={5.5} visible={layers.brassPins} />
            <BrassPin cx={236} cy={0} r={5.5} visible={layers.brassPins} />
          </>
        )}
      </g>

      {/* Stacked Headline Rows (Box-Free Large Typography for News, Cutout Cards for Legacy) */}
      {isNewsEmblem
        ? lines.map((line, idx) => {
            const pLine = springPop(progressIn(t, 0.06 + idx * 0.16, 0.42 + idx * 0.16), 5.6, 13.5);
            const cleanFontSize = Math.min(106, Math.max(66, Math.floor(920 / Math.max(5, line.length * 0.62))));
            return (
              <g
                key={`${line}-${idx}`}
                transform={`translate(540, ${startY + idx * (cleanFontSize + 18)}) scale(${pLine})`}
                filter="url(#paper-shadow-deep)"
              >
                <OutlinedStageText
                  text={line}
                  x={0}
                  y={cleanFontSize * 0.32}
                  fill={idx === lines.length - 1 ? '#FACC15' : '#FAF6EE'}
                  outline="#070B12"
                  outlineWidth={14}
                  fontSize={cleanFontSize}
                />
              </g>
            );
          })
        : lines.map((line, idx) => (
            <CutoutTextWord
              key={`${line}-${idx}`}
              text={line}
              cx={540}
              cy={startY + idx * rowStep}
              t={t}
              startTime={0.08 + idx * 0.25}
              stagger={0.025}
              letterWidth={letterW}
              letterHeight={letterH}
              fontSize={fontSize}
              gap={gap}
              seed={idx * 4 + 2}
              boil={boil}
              highlightColors={
                idx === lines.length - 1
                  ? isKurz
                    ? [
                        { bg: '#F43F5E', text: '#FAF6EE' },
                        { bg: '#38BDF8', text: '#0F172A' },
                        { bg: '#FDE047', text: '#0F172A' },
                      ]
                    : [
                        { bg: '#D1463B', text: '#FAF6EE' },
                        { bg: '#EAB844', text: '#1C1815' },
                        { bg: '#FAF5E8', text: '#1C1815' },
                      ]
                  : undefined
              }
            />
          ))}

      {designStyle === 'manuscript-classic' ? (
        <StudioDeskSurface y={1340} t={t} withLamp={true} />
      ) : (
        <g>
          <ellipse
            cx="540"
            cy="1410"
            rx="440"
            ry="75"
            fill={isCinematic ? '#060A10' : '#0E2442'}
            stroke={isNewsEmblem ? '#EF4444' : isCinematic ? '#F2C344' : '#38BDF8'}
            strokeOpacity={0.38}
            strokeWidth="3"
          />
          <ellipse cx="540" cy="1390" rx="330" ry="42" fill="url(#gold-aura)" opacity={0.45} />
        </g>
      )}

      {/* Hero Centerpiece Prop on Desk */}
      <g transform={`translate(540, 1265) scale(${emblemPop * 1.18})`} filter="url(#paper-shadow-deep)">
        {emblem === 'scale' && (
          <g>
            <ellipse cx="0" cy="145" rx="135" ry="30" fill="url(#leather-rich)" stroke="#FAF6EE" strokeWidth="6" />
            <rect x="-14" y="-175" width="28" height="315" rx="6" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="5" />
            <g transform={`rotate(${Math.sin(t * 3.8) * 9} 0 -155)`}>
              <rect x="-195" y="-166" width="390" height="22" rx="8" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="4" />
              <g transform={`translate(-165, -145) rotate(${-Math.sin(t * 3.8) * 9})`}>
                <line x1="0" y1="0" x2="-46" y2="112" stroke="#5C4422" strokeWidth="4" strokeDasharray="7 4" />
                <line x1="0" y1="0" x2="46" y2="112" stroke="#5C4422" strokeWidth="4" strokeDasharray="7 4" />
                <path d="M -68 112 Q 0 162 68 112 Z" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="4" />
              </g>
              <g transform={`translate(165, -145) rotate(${-Math.sin(t * 3.8) * 9})`}>
                <line x1="0" y1="0" x2="-46" y2="112" stroke="#5C4422" strokeWidth="4" strokeDasharray="7 4" />
                <line x1="0" y1="0" x2="46" y2="112" stroke="#5C4422" strokeWidth="4" strokeDasharray="7 4" />
                <path d="M -68 112 Q 0 162 68 112 Z" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="4" />
                <RealisticGoldCoin x={0} y={88} r={34} label="★" t={t} />
              </g>
            </g>
            <BrassPin cx={0} cy={-155} r={9} visible={layers.brassPins} />
          </g>
        )}

        {emblem === 'wing' && (
          <g transform={`rotate(${-8 + Math.sin(t * 4.2) * 5})`}>
            <path
              d="M -230 45 L 220 -85 L 95 130 L -25 58 L -105 120 Z"
              fill="#FAF6EE"
              stroke="#D5C8B0"
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <polygon points="-230,45 220,-85 -25,58" fill="#E6DAC2" />
            <polygon points="-25,58 220,-85 -62,88" fill="#CFC0A4" />
            <line x1="-220" y1="44" x2="215" y2="-84" stroke="#B7A384" strokeWidth="3" strokeDasharray="10 6" />
          </g>
        )}

        {emblem === 'coin' && (
          <g>
            <ellipse cx="0" cy="48" rx="168" ry="122" fill="url(#terracotta-glaze)" stroke="#FAF6EE" strokeWidth="9" />
            <ellipse cx="-52" cy="-12" rx="44" ry="22" transform="rotate(-24 -52 -12)" fill="#F7BA9F" opacity={0.45} />
            <rect x="-46" y="-82" width="92" height="18" rx="7" fill="#4A1B0D" />
            <g transform={`translate(0, ${-145 + Math.sin(t * 5) * 14})`}>
              <RealisticGoldCoin x={0} y={0} r={62} label="700×" t={t} />
            </g>
          </g>
        )}

        {emblem === 'lens' && (
          <g>
            <rect x="-122" y="-180" width="244" height="370" rx="34" fill="#231E1A" stroke="#FAF6EE" strokeWidth="9" />
            <rect x="-102" y="-150" width="204" height="305" rx="18" fill="#2B7D88" />
            <polygon points="-102,-150 40,-150 -102,40" fill="url(#glass-glare)" />
            <circle cx="0" cy="-12" r="72" fill="#1C1917" stroke="url(#gold-3d)" strokeWidth="9" />
            <circle cx="0" cy="-12" r="44" fill="#16434A" />
            <circle cx="0" cy="-12" r="24" fill="#5CB2BD" />
            <circle cx="-18" cy="-30" r="11" fill="#FAF6EE" opacity={0.9} />
            <circle cx="14" cy="4" r="5" fill="#FAF6EE" opacity={0.55} />
          </g>
        )}

        {emblem === 'scroll' && (
          <g transform={`rotate(${Math.sin(t * 2.5) * 3})`}>
            <rect x="-150" y="-110" width="300" height="230" rx="16" fill="#FAF5E8" stroke="#D5C29D" strokeWidth="8" />
            <rect x="-175" y="-132" width="350" height="34" rx="17" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="4" />
            <rect x="-175" y="102" width="350" height="34" rx="17" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="4" />
            <line x1="-100" y1="-55" x2="100" y2="-55" stroke="#8C6D46" strokeWidth="9" strokeLinecap="round" />
            <line x1="-100" y1="-12" x2="100" y2="-12" stroke="#8C6D46" strokeWidth="9" strokeLinecap="round" />
            <line x1="-100" y1="30" x2="48" y2="30" stroke="#8C6D46" strokeWidth="9" strokeLinecap="round" />
            <circle cx="88" cy="52" r="28" fill="url(#crimson-wax)" stroke="#FAF6EE" strokeWidth="4" />
            <BrassPin cx={0} cy={-115} r={7} visible={layers.brassPins} />
          </g>
        )}

        {emblem === 'mosque' && (
          <g>
            <path
              d="M -120 120 L -120 -15 Q -120 -125 0 -170 Q 120 -125 120 -15 L 120 120 Z"
              fill="url(#emerald-jade)"
              stroke="#FAF6EE"
              strokeWidth="8"
            />
            <rect x="-175" y="-65" width="38" height="190" rx="8" fill="#E8D8B9" stroke="#FAF6EE" strokeWidth="6" />
            <rect x="137" y="-65" width="38" height="190" rx="8" fill="#E8D8B9" stroke="#FAF6EE" strokeWidth="6" />
            <polygon points="-182,-65 -156,-125 -130,-65" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="4" />
            <polygon points="130,-65 156,-125 182,-65" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="4" />
            <path d="M -52 120 L -52 35 Q 0 -18 52 35 L 52 120 Z" fill="#1F1914" stroke="url(#gold-3d)" strokeWidth="5" />
            <circle cx="0" cy="-196" r="20" fill="url(#gold-3d)" />
          </g>
        )}

        {emblem === 'heart' && (
          <g transform={`scale(${1 + Math.sin(t * 4.5) * 0.04})`}>
            <circle cx="0" cy="0" r="158" fill="url(#gold-aura)" />
            <path
              d="M 0 132 C -128 52, -162 -46, -104 -108 C -56 -156, 0 -110, 0 -64 C 0 -110, 56 -156, 104 -108 C 162 -46, 128 52, 0 132 Z"
              fill="url(#crimson-wax)"
              stroke="#FAF6EE"
              strokeWidth="10"
            />
            <path
              d="M -38 14 L -8 44 L 54 -28"
              fill="none"
              stroke="#FAF6EE"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {emblem === 'compass' && (
          <g>
            <circle cx="0" cy="0" r="145" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="9" />
            <circle cx="0" cy="0" r="112" fill="#1C2E3F" stroke="#F2C344" strokeWidth="4" />
            <g transform={`rotate(${Math.sin(t * 3.1) * 28 + t * 18})`}>
              <polygon points="0,-96 22,0 0,-18 -22,0" fill="#E34B3D" />
              <polygon points="0,96 22,0 0,18 -22,0" fill="#FAF6EE" />
            </g>
            <BrassPin cx={0} cy={0} r={10} visible={layers.brassPins} />
          </g>
        )}

        {emblem === 'news_alert' && (
          <g transform={`scale(${1 + Math.sin(t * 9) * 0.04})`}>
            <circle cx="-70" cy="-35" r="120" fill="url(#siren-red-glow)" opacity={0.6 + 0.4 * Math.sin(t * 14)} />
            <circle cx="70" cy="-35" r="120" fill="url(#siren-blue-glow)" opacity={0.6 - 0.4 * Math.sin(t * 14)} />
            <rect x="-150" y="42" width="300" height="44" rx="14" fill="#1E293B" stroke="#FAF6EE" strokeWidth="6" />
            <path d="M -126 42 L -110 -44 Q -72 -72 -34 -44 L -18 42 Z" fill="#DC2626" stroke="#FAF6EE" strokeWidth="5" />
            <rect x="-18" y="-22" width="36" height="64" rx="8" fill="#E2E8F0" stroke="#0F172A" strokeWidth="4" />
            <path d="M 18 42 L 34 -44 Q 72 -72 110 -44 L 126 42 Z" fill="#2563EB" stroke="#FAF6EE" strokeWidth="5" />
          </g>
        )}

        {emblem === 'gavel' && (
          <g transform={`rotate(${Math.sin(t * 3.5) * 6})`}>
            <ellipse cx="0" cy="112" rx="135" ry="26" fill="url(#leather-rich)" stroke="#FAF6EE" strokeWidth="6" />
            <rect x="-78" y="80" width="156" height="28" rx="9" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="5" />
            <g transform="translate(-85, 20) rotate(-18)">
              <rect x="0" y="-11" width="165" height="22" rx="8" fill="url(#leather-rich)" stroke="#FAF6EE" strokeWidth="5" />
              <rect x="125" y="-58" width="58" height="116" rx="12" fill="url(#wood-frame)" stroke="#FAF6EE" strokeWidth="6" />
            </g>
          </g>
        )}
      </g>

      <FloatingDustMotes t={t} count={12} />
    </g>
  );
}
