'use client';

import React from 'react';
import {
  BrassPin,
  CutoutTextWord,
  FloatingDustMotes,
  IslamicGeometricRosette,
  OutlinedStageText,
} from '@/components/motion/CutoutPrimitives';
import { DynamicTitleBumper } from '@/components/motion/scenes/GpaiThemesScenes';
import { DesignStyleId } from '@/lib/themes';
import {
  SceneChapter,
  StageLayersConfig,
  clamp01,
  easeInCubic,
  easeInOutCubic,
  easeOutCubic,
  lerp,
  paperBoilFrame,
  progressIn,
  springPop,
  squashStretch,
} from '@/lib/timeline';

function getStyleColors(designStyle: DesignStyleId) {
  const isCinematic = designStyle === 'cinematic-dark';
  const isKurz = designStyle === 'kurzgesagt-vector';
  return {
    isCinematic,
    isKurz,
    isManuscript: !isCinematic && !isKurz,
    bgUrl: isCinematic
      ? 'url(#style-cinematic-bg)'
      : isKurz
      ? 'url(#style-kurzgesagt-bg)'
      : 'url(#style-manuscript-bg)',
    wallUpper: isCinematic ? '#0E1520' : isKurz ? '#172554' : '#E7D8BA',
    wallLower: isCinematic ? '#141E2C' : isKurz ? '#1E3A8A' : '#D5BF96',
    wainscot: isCinematic ? '#1F2D40' : isKurz ? '#2563EB' : '#B89D72',
    deskTop: isCinematic ? '#261A12' : isKurz ? '#1E293B' : '#7D4C29',
    deskEdge: isCinematic ? '#3B281B' : isKurz ? '#334155' : '#5E371A',
    accent: isCinematic ? '#F2C344' : isKurz ? '#38BDF8' : '#C2410C',
    warmGlow: isCinematic ? '#F59E0B' : isKurz ? '#FDE047' : '#EAB844',
    textHighlight: isCinematic
      ? [
          { bg: '#D97706', text: '#FAF6EE' },
          { bg: '#F2C344', text: '#111827' },
          { bg: '#1E293B', text: '#F8FAFC' },
        ]
      : isKurz
      ? [
          { bg: '#F43F5E', text: '#FAF6EE' },
          { bg: '#38BDF8', text: '#0F172A' },
          { bg: '#FDE047', text: '#0F172A' },
        ]
      : [
          { bg: '#D1463B', text: '#FAF6EE' },
          { bg: '#EAB844', text: '#1C1815' },
          { bg: '#FAF5E8', text: '#1C1815' },
        ],
  };
}

function StampBadge({
  text,
  y = 1485,
  scale = 1,
  designStyle,
  showPins,
}: {
  text: string;
  y?: number;
  scale?: number;
  designStyle: DesignStyleId;
  showPins: boolean;
}) {
  const isCinematic = designStyle === 'cinematic-dark';
  const isKurz = designStyle === 'kurzgesagt-vector';
  return (
    <g transform={`translate(540, ${y}) scale(${scale})`} filter="url(#paper-shadow)">
      <rect
        x="-260"
        y="-38"
        width="520"
        height="76"
        rx={isKurz ? 38 : 12}
        fill={isCinematic ? '#0F172A' : isKurz ? '#0284C7' : '#FAF5E8'}
        stroke={isCinematic ? '#F2C344' : isKurz ? '#E0F2FE' : '#1C1917'}
        strokeWidth={!isCinematic && !isKurz ? '5' : '3.5'}
      />
      <OutlinedStageText
        text={text}
        x={0}
        y={10}
        fill={isCinematic ? '#FDE68A' : isKurz ? '#FFFFFF' : '#1C1917'}
        outline={!isCinematic && !isKurz ? '#FAF5E8' : '#090D14'}
        outlineWidth={0}
        fontSize={29}
        mono={true}
      />
      {!isCinematic && !isKurz && (
        <>
          <BrassPin cx={-230} cy={0} r={5.5} visible={showPins} />
          <BrassPin cx={230} cy={0} r={5.5} visible={showPins} />
        </>
      )}
    </g>
  );
}

/* ============================================================================
 * SCENE 01 (2.8 - 12.2s): HOOK + MICRO-CTA (3 MULTI-BEAT DIORAMA SHOTS)
 * Beat 1A (2.8 - 6.2s): Meja Kerja Lembur & Jam Berputar Cepat
 * Beat 1B (6.2 - 8.8s): Ruang Tamu Sepi, Kalender Gugur & "SEBELUM TERLAMBAT"
 * Beat 1C (8.8 - 12.2s): Micro-CTA ("Tulis Aamiin & Like -> Surga Bersama")
 * ============================================================================ */
function Scene1HookAndCta({
  t,
  layers,
  designStyle,
}: {
  t: number;
  layers: StageLayersConfig;
  designStyle: DesignStyleId;
}) {
  const s = getStyleColors(designStyle);
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);

  // Beat 1A: 2.8 - 6.2s
  if (t < 6.2) {
    const localT = t - 2.8;
    const enterP = easeOutCubic(progressIn(localT, 0, 0.55));
    const camZoom = lerp(1.0, 1.07, easeInOutCubic(clamp01(localT / 3.4)));
    const fastClockMin = localT * 260;
    const fastClockHr = localT * 28;
    const stackGrowth = easeOutCubic(progressIn(localT, 0.3, 2.2));
    const framePop = springPop(progressIn(localT, 0.9, 1.65), 5.2, 12.5);

    return (
      <g transform={`translate(540, 960) scale(${camZoom}) translate(-540, -960)`}>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        {/* Office Room Wainscoting */}
        <rect x="0" y="1060" width="1080" height="36" fill={s.wainscot} opacity={0.75} />

        {/* Night City Window (Top Left) */}
        <g transform="translate(68, 520)" filter="url(#paper-shadow)">
          <rect x="0" y="0" width="320" height="360" rx="14" fill="#1E293B" stroke="#E5DEC9" strokeWidth="8" />
          <rect x="18" y="18" width="284" height="324" rx="6" fill="#0B132B" />
          {/* Crescent moon & city silhouette */}
          <circle cx="242" cy="76" r="24" fill="#FDE68A" />
          <circle cx="254" cy="70" r="21" fill="#0B132B" />
          <rect x="34" y="210" width="52" height="132" fill="#1E293B" />
          <rect x="96" y="160" width="64" height="182" fill="#334155" />
          <rect x="172" y="195" width="58" height="147" fill="#1E293B" />
          <rect x="240" y="230" width="48" height="112" fill="#334155" />
          {/* Lit office window dots */}
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={112 + (i % 2) * 24} y={182 + Math.floor(i / 2) * 26} width="12" height="14" fill="#FDE047" opacity={0.8} />
          ))}
          <line x1="160" y1="18" x2="160" y2="342" stroke="#E5DEC9" strokeWidth="7" />
          <line x1="18" y1="180" x2="302" y2="180" stroke="#E5DEC9" strokeWidth="7" />
        </g>

        {/* Fast-Spinning Wall Clock (Top Right) */}
        <g transform={`translate(835, 680) scale(${0.95 + enterP * 0.05})`} filter="url(#paper-shadow)">
          <circle cx="0" cy="0" r="126" fill="#1F1914" stroke="#FAF6EE" strokeWidth="7" />
          <circle cx="0" cy="0" r="106" fill="#FAF5E8" />
          {Array.from({ length: 12 }).map((_, i) => {
            const ang = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={Math.sin(ang) * 82}
                y1={-Math.cos(ang) * 82}
                x2={Math.sin(ang) * 95}
                y2={-Math.cos(ang) * 95}
                stroke="#1F1914"
                strokeWidth={i % 3 === 0 ? 5 : 2.5}
              />
            );
          })}
          <g transform={`rotate(${fastClockHr})`}>
            <line x1="0" y1="10" x2="0" y2="-54" stroke="#1F1914" strokeWidth="7" strokeLinecap="round" />
          </g>
          <g transform={`rotate(${fastClockMin})`}>
            <line x1="0" y1="16" x2="0" y2="-84" stroke="#D1463B" strokeWidth="4.5" strokeLinecap="round" />
          </g>
          <circle cx="0" cy="0" r="8" fill="#D1463B" />
          {/* Speed arcs */}
          <path d="M 142 -42 A 148 148 0 0 1 142 42" fill="none" stroke={s.accent} strokeWidth="5" strokeLinecap="round" opacity={0.75} />
          <path d="M -142 42 A 148 148 0 0 1 -142 -42" fill="none" stroke={s.accent} strokeWidth="5" strokeLinecap="round" opacity={0.75} />
        </g>

        {/* Heavy Wooden Office Desk */}
        <g transform="translate(0, 1140)">
          <rect x="0" y="0" width="1080" height="780" fill={s.deskTop} />
          <rect x="0" y="0" width="1080" height="22" fill={s.deskEdge} />
        </g>

        {/* Growing Stack of Work Folders (Left) */}
        <g transform="translate(195, 1170)" filter="url(#paper-shadow)">
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const visibleP = clamp01(stackGrowth * 6 - i);
            const yOff = -i * 30 * visibleP;
            const rot = (i % 2 === 0 ? -1.5 : 2) * (1 - visibleP * 0.3);
            return (
              <g key={i} transform={`translate(0, ${yOff}) rotate(${rot}) scale(${visibleP > 0 ? 1 : 0})`}>
                <rect x="-110" y="-22" width="220" height="32" rx="6" fill={i % 2 === 0 ? '#E2D4B7' : '#CBD5E1'} stroke="#1E293B" strokeWidth="3" />
                <rect x="-95" y="-12" width="130" height="8" rx="3" fill="#64748B" opacity={0.5} />
              </g>
            );
          })}
          <text x="0" y="48" textAnchor="middle" fill="#FAF6EE" fontSize="22" fontWeight="800" opacity={0.85} className="stage-font-mono">
            KERJA LEMBUR
          </text>
        </g>

        {/* Glowing Laptop Centerpiece */}
        <g transform={`translate(515, 1100) scale(${0.92 + enterP * 0.08})`} filter="url(#paper-shadow)">
          <rect x="-175" y="-210" width="350" height="225" rx="18" fill="#1E293B" stroke="#E2E8F0" strokeWidth="6" />
          <rect x="-155" y="-190" width="310" height="185" rx="8" fill="#0F172A" />
          {/* Busy spreadsheets / charts */}
          <rect x="-132" y="-164" width="160" height="16" rx="4" fill="#38BDF8" opacity={0.85} />
          <rect x="-132" y="-134" width="264" height="10" rx="4" fill="#64748B" opacity={0.65} />
          <rect x="-132" y="-114" width="210" height="10" rx="4" fill="#64748B" opacity={0.55} />
          {[0, 1, 2, 3, 4].map((b) => (
            <rect
              key={b}
              x={-125 + b * 54}
              y={-28 - (22 + ((b * 19 + Math.floor(localT * 10)) % 56))}
              width="34"
              height={22 + ((b * 19 + Math.floor(localT * 10)) % 56)}
              rx="4"
              fill={b === 4 ? '#F59E0B' : '#38BDF8'}
            />
          ))}
          {/* Laptop base */}
          <polygon points="-215,18 215,18 245,48 -245,48" fill="#334155" stroke="#E2E8F0" strokeWidth="4" />
        </g>

        {/* Small Framed Portrait of Aging Parents on Corner of Desk (Warm Glow) */}
        <g transform={`translate(875, 1110) scale(${framePop})`} filter="url(#paper-shadow)">
          <circle cx="0" cy="-65" r="115" fill="url(#gold-aura)" opacity={0.6 + Math.sin(t * 4) * 0.15} />
          <rect x="-86" y="-155" width="172" height="205" rx="10" fill="url(#wood-frame)" stroke="#FAF6EE" strokeWidth="5" />
          <rect x="-66" y="-135" width="132" height="165" rx="4" fill="#FEF3C7" />
          {/* Two silhouettes (Father & Mother) */}
          <g fill="#5C3D2E">
            {/* Father */}
            <circle cx="-26" cy="-78" r="21" />
            <path d="M -52 -32 Q -52 -54 -26 -54 Q 0 -54 0 -32 L 0 18 L -52 18 Z" />
            <rect x="-41" y="-102" width="30" height="12" rx="4" fill="#1F2937" />
            {/* Mother in hijab */}
            <path d="M 26 -98 C 4 -98, -2 -76, 0 -46 L 52 -46 C 54 -76, 48 -98, 26 -98 Z" fill="#9A3412" />
            <circle cx="26" cy="-74" r="17" fill="#5C3D2E" />
            <path d="M 2 -30 Q 2 -50 26 -50 Q 50 -50 50 -30 L 50 18 L 2 18 Z" fill="#9A3412" />
          </g>
          <path d="M 0 -10 C -14 -24, -22 -36, -12 -44 C -4 -50, 0 -42, 0 -38 C 0 -42, 4 -50, 12 -44 C 22 -36, 14 -24, 0 -10 Z" fill="#D1463B" />
        </g>

        <CutoutTextWord
          text="WAKTU HABIS?"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.08}
          stagger={0.03}
          letterWidth={62}
          letterHeight={78}
          fontSize={48}
          gap={6}
          seed={3}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="ORANG TUA SEMAKIN MENUA"
          y={1490}
          scale={springPop(progressIn(localT, 0.7, 1.3), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={14} color={s.warmGlow} />
      </g>
    );
  }

  // Beat 1B: 6.2 - 8.8s (Quiet Living Room, Empty Rocking Chair, Falling Calendar Pages)
  if (t < 8.8) {
    const localT = t - 6.2;
    const punchZoom = easeOutCubic(progressIn(localT, 1.15, 1.95));
    const camScale = lerp(1.0, 1.14, punchZoom);
    const chairRock = Math.sin(t * 2.2) * 3.5;
    const calDrop = easeOutCubic(progressIn(localT, 0.25, 1.5));
    const stampPop = springPop(progressIn(localT, 0.85, 1.45), 5.6, 13);

    return (
      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        {/* Living Room Floor */}
        <rect x="0" y="1235" width="1080" height="685" fill={s.deskTop} />
        <rect x="0" y="1235" width="1080" height="18" fill={s.deskEdge} />

        {/* Wall Calendar with Fluttering Pages (Top Right) */}
        <g transform="translate(805, 650)" filter="url(#paper-shadow)">
          <rect x="-105" y="-120" width="210" height="240" rx="14" fill="#FAF5E8" stroke="#1F1914" strokeWidth="6" />
          <rect x="-105" y="-120" width="210" height="58" rx="10" fill="#D1463B" />
          <text x="0" y="-82" textAnchor="middle" fill="#FAF6EE" fontSize="24" fontWeight="900" className="stage-font-mono">
            TAHUN LALU
          </text>
          <text x="0" y="45" textAnchor="middle" fill="#1F1914" fontSize="92" fontWeight="900">
            {Math.min(31, 14 + Math.floor(localT * 7))}
          </text>
          <BrassPin cx={0} cy={-105} r={7} visible={layers.brassPins} />

          {/* Falling calendar leaf */}
          <g
            transform={`translate(${-40 - calDrop * 120}, ${75 + calDrop * 340}) rotate(${-calDrop * 48})`}
            opacity={1 - calDrop * 0.75}
          >
            <rect x="-78" y="-60" width="156" height="130" rx="8" fill="#FAF5E8" stroke="#CBD5E1" strokeWidth="4" />
            <line x1="-45" y1="-15" x2="45" y2="-15" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
            <line x1="-45" y1="18" x2="25" y2="18" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>

        {/* Empty Wooden Rocking Chair (Left-Center) */}
        <g transform={`translate(370, 1135) rotate(${chairRock} 0 110)`} filter="url(#paper-shadow)">
          {/* Curved rocker */}
          <path d="M -175 110 Q 0 165 185 105" fill="none" stroke="#9A6339" strokeWidth="22" strokeLinecap="round" />
          {/* Legs */}
          <line x1="-100" y1="-25" x2="-120" y2="120" stroke="#7D4C29" strokeWidth="18" strokeLinecap="round" />
          <line x1="95" y1="-25" x2="115" y2="120" stroke="#7D4C29" strokeWidth="18" strokeLinecap="round" />
          {/* Backrest */}
          <rect x="-125" y="-275" width="24" height="255" rx="10" fill="#8D552E" stroke="#FAF6EE" strokeWidth="4" />
          <rect x="65" y="-260" width="24" height="240" rx="10" fill="#8D552E" stroke="#FAF6EE" strokeWidth="4" />
          <rect x="-135" y="-280" width="234" height="44" rx="12" fill="#A4683D" stroke="#FAF6EE" strokeWidth="4" />
          {/* Cushion & Knit Shawl draped */}
          <rect x="-125" y="-32" width="240" height="42" rx="14" fill="#B45309" stroke="#FAF6EE" strokeWidth="4" />
          <path d="M -108 -230 Q -25 -170 40 -225 L 55 -75 Q -20 -45 -105 -80 Z" fill="#EAB844" opacity={0.92} />
        </g>

        {/* Side Table with Two Cooling Teacups (Right) */}
        <g transform="translate(770, 1210)" filter="url(#paper-shadow)">
          <rect x="-125" y="-82" width="250" height="24" rx="10" fill="#A4683D" stroke="#FAF6EE" strokeWidth="4" />
          <rect x="-16" y="-58" width="32" height="145" fill="#7D4C29" />
          <ellipse cx="0" cy="88" rx="85" ry="18" fill="#5E371A" />
          {/* Cup 1 & Cup 2 */}
          {[-48, 48].map((cx, idx) => (
            <g key={idx} transform={`translate(${cx}, -108)`}>
              <path d="M -26 -14 L 26 -14 L 20 26 L -20 26 Z" fill="#FAF6EE" stroke="#CBD5E1" strokeWidth="3" />
              <path d="M 24 -8 C 40 -8, 40 16, 22 16" fill="none" stroke="#FAF6EE" strokeWidth="6" />
              <ellipse cx="0" cy="27" rx="34" ry="7" fill="#E2E8F0" />
            </g>
          ))}
        </g>

        <CutoutTextWord
          text="3 HAL KECIL"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.03}
          letterWidth={64}
          letterHeight={80}
          fontSize={50}
          gap={6}
          seed={7}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="SEBELUM TERLAMBAT!"
          y={1490}
          scale={stampPop}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={14} color={s.warmGlow} />
      </g>
    );
  }

  // Beat 1C: 8.8 - 12.2s (Interactive Micro-CTA: Tulis 'Aamiin' & Like -> Masuk Surga Bersama)
  const localT = t - 8.8;
  const cardPop = springPop(progressIn(localT, 0.0, 0.5), 5.6, 13.5);
  const likeBeat = progressIn(localT, 0.75, 1.45);
  const likeSquash =
    likeBeat > 0.25 && likeBeat < 0.85 ? Math.sin(((likeBeat - 0.25) / 0.6) * Math.PI) * 0.28 : 0;
  const { sx: lkSx, sy: lkSy } = squashStretch(likeSquash);
  const typedCount = Math.min(6, Math.floor(progressIn(localT, 0.2, 1.15) * 7));
  const typedStr = 'Aamiin'.slice(0, typedCount);
  const gateGlow = easeOutCubic(progressIn(localT, 1.2, 2.4));

  return (
    <g>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      {/* Radiant Jannah Archway in Backdrop */}
      <g transform="translate(540, 1020)" opacity={0.35 + gateGlow * 0.55}>
        <circle cx="0" cy="-40" r={390 + Math.sin(t * 3) * 14} fill="url(#gold-aura)" />
        <path
          d="M -255 320 L -255 -80 Q -255 -340 0 -410 Q 255 -340 255 -80 L 255 320 Z"
          fill="none"
          stroke={s.warmGlow}
          strokeWidth="12"
          strokeOpacity={0.7}
        />
        <IslamicGeometricRosette cx={0} cy={-120} radius={260} rotation={t * 8} color={s.warmGlow} opacity={0.28} />
      </g>

      <CutoutTextWord
        text="SEBELUM LANJUT"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.04}
        stagger={0.025}
        letterWidth={58}
        letterHeight={74}
        fontSize={44}
        gap={5}
        seed={11}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      {/* Interactive CTA Card */}
      <g transform={`translate(540, 825) scale(${cardPop})`} filter="url(#paper-shadow)">
        <rect
          x="-385"
          y="-220"
          width="770"
          height="420"
          rx="34"
          fill={s.isCinematic ? '#111827' : s.isKurz ? '#172554' : '#FAF5E8'}
          stroke={s.warmGlow}
          strokeWidth="6"
        />

        {/* Comment Box: Tulis 'Aamiin' */}
        <g transform="translate(-325, -135)">
          <rect
            x="0"
            y="0"
            width="650"
            height="112"
            rx="24"
            fill={s.isManuscript ? '#EFE3C8' : '#0B1324'}
            stroke={s.isManuscript ? '#8C6D46' : '#334155'}
            strokeWidth="3.5"
          />
          <text
            x="38"
            y="68"
            fill={s.isManuscript ? '#1F1914' : '#FAF6EE'}
            fontSize="44"
            fontWeight="800"
          >
            {typedStr || 'Tulis...'}
            {Math.floor(t * 3) % 2 === 0 ? '|' : ''}
          </text>
          <rect x="468" y="20" width="158" height="72" rx="18" fill="#10B981" />
          <text x="547" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">
            KIRIM
          </text>
        </g>

        {/* Like Heart Button Burst */}
        <g transform={`translate(-150, 82) scale(${lkSx}, ${lkSy})`}>
          <circle cx="0" cy="0" r="78" fill={likeBeat > 0.2 ? '#EF4444' : '#334155'} stroke="#FAF6EE" strokeWidth="6" />
          <path
            d="M 0 34 C -40 8, -48 -18, -30 -34 C -16 -46, 0 -32, 0 -18 C 0 -32, 16 -46, 30 -34 C 48 -18, 40 8, 0 34 Z"
            fill="#FAF6EE"
          />
          {likeBeat > 0.25 &&
            Array.from({ length: 8 }).map((_, idx) => {
              const ang = (idx * 45 * Math.PI) / 180;
              const dist = lerp(70, 128, easeOutCubic(likeBeat));
              return (
                <circle
                  key={idx}
                  cx={Math.cos(ang) * dist}
                  cy={Math.sin(ang) * dist}
                  r={lerp(9, 2, likeBeat)}
                  fill="#FDE047"
                />
              );
            })}
        </g>

        {/* Family Silhouette Together in Jannah Glow */}
        <g transform="translate(155, 84)" opacity={0.45 + gateGlow * 0.55}>
          <circle cx="0" cy="0" r="88" fill="url(#gold-aura)" />
          {/* Father, Child, Mother holding hands */}
          <g fill={s.isManuscript ? '#4C331E' : '#FDE68A'}>
            <circle cx="-48" cy="-28" r="18" />
            <path d="M -70 34 Q -70 -6 -48 -6 Q -26 -6 -26 34 Z" />
            <circle cx="0" cy="-12" r="15" />
            <path d="M -18 34 Q -18 6 0 6 Q 18 6 18 34 Z" />
            <circle cx="48" cy="-26" r="18" />
            <path d="M 26 34 Q 26 -6 48 -6 Q 70 -6 70 34 Z" />
          </g>
        </g>
      </g>

      <StampBadge
        text="MASUK SURGA BERSAMA MEREKA"
        y={1485}
        scale={springPop(progressIn(localT, 0.9, 1.5), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={18} color="#FDE047" />
    </g>
  );
}

/* ============================================================================
 * SCENE 02 (12.2 - 19.8s): HAL KECIL 1 - SISIHKAN 3 MENIT TELEPON
 * Beat 2A (12.2 - 15.9s): Geser Laptop Sibuk -> Tombol Telepon 03:00 Menyala
 * Beat 2B (15.9 - 19.8s): Gelombang Suara Menembus Kota Menuju Rumah Orang Tua
 * ============================================================================ */
function Scene2ThreeMinuteCall({
  t,
  layers,
  designStyle,
}: {
  t: number;
  layers: StageLayersConfig;
  designStyle: DesignStyleId;
}) {
  const s = getStyleColors(designStyle);
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);

  if (t < 15.9) {
    const localT = t - 12.2;
    const laptopSlide = easeInOutCubic(progressIn(localT, 0.2, 1.3));
    const phonePop = springPop(progressIn(localT, 0.55, 1.35), 5.4, 13);
    const pulse = 1 + Math.sin(t * 7) * 0.06;

    return (
      <g>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        {/* Desk Surface */}
        <rect x="0" y="1240" width="1080" height="680" fill={s.deskTop} />
        <rect x="0" y="1240" width="1080" height="18" fill={s.deskEdge} />

        {/* Laptop sliding left out of focus */}
        <g
          transform={`translate(${lerp(520, -240, laptopSlide)}, 1140) scale(${lerp(1, 0.72, laptopSlide)})`}
          opacity={1 - laptopSlide * 0.65}
        >
          <rect x="-180" y="-210" width="360" height="220" rx="18" fill="#1E293B" stroke="#94A3B8" strokeWidth="5" />
          <polygon points="-210,10 210,10 240,42 -240,42" fill="#334155" />
        </g>

        {/* Center Smartphone Call Hero */}
        <g transform={`translate(540, 935) scale(${phonePop})`} filter="url(#paper-shadow)">
          <rect x="-175" y="-310" width="350" height="620" rx="44" fill="#18181B" stroke="#FAF6EE" strokeWidth="9" />
          <rect x="-152" y="-275" width="304" height="550" rx="28" fill="#0F172A" />
          <rect x="-52" y="-295" width="104" height="14" rx="7" fill="#3F3F46" />

          {/* Caller Avatar (Ibu / Bapak) */}
          <circle cx="0" cy="-120" r="88" fill="#1E293B" stroke="#F2C344" strokeWidth="5" />
          <circle cx="0" cy="-136" r="28" fill="#FDE68A" />
          <path d="M -46 -62 Q -46 -102 0 -102 Q 46 -102 46 -62 Z" fill="#D97706" />
          <text x="0" y="10" textAnchor="middle" fill="#FAF6EE" fontSize="34" fontWeight="900">
            IBU & BAPAK
          </text>
          <text x="0" y="54" textAnchor="middle" fill="#38BDF8" fontSize="28" fontWeight="800" className="stage-font-mono">
            03:00 MENIT
          </text>

          {/* Pulsing Green Answer/Call Button */}
          <g transform={`translate(0, 165) scale(${pulse})`}>
            <circle cx="0" cy="0" r="64" fill="#10B981" fillOpacity={0.25} />
            <circle cx="0" cy="0" r="48" fill="#10B981" stroke="#FAF6EE" strokeWidth="5" />
            <path
              d="M -18 -14 C -22 -4, -10 18, 12 22 L 22 12 L 12 2 L 6 8 C -2 4, -8 -2, -12 -10 L -6 -16 Z"
              fill="#FFFFFF"
            />
          </g>
        </g>

        <CutoutTextWord
          text="1. TELEPON 3 MENIT"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.025}
          letterWidth={54}
          letterHeight={70}
          fontSize={42}
          gap={5}
          seed={14}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="DI SELA KESIBUKAN KERJA"
          y={1490}
          scale={springPop(progressIn(localT, 0.5, 1.1), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={14} color={s.warmGlow} />
      </g>
    );
  }

  // Beat 2B: 15.9 - 19.8s (Soundwave Bridge from City Office to Warm Hometown House)
  const localT = t - 15.9;
  const bridgeP = easeOutCubic(progressIn(localT, 0, 1.3));
  const camScale = lerp(1.0, 1.07, easeInOutCubic(clamp01(localT / 3.9)));

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      {/* Horizon Landscape */}
      <path d="M 0 1230 Q 540 1130 1080 1230 L 1080 1920 L 0 1920 Z" fill={s.deskTop} />

      {/* Left: City Tower Silhouette */}
      <g transform="translate(185, 1100)" filter="url(#paper-shadow)">
        <rect x="-85" y="-260" width="90" height="390" rx="8" fill="#1E293B" stroke="#94A3B8" strokeWidth="4" />
        <rect x="20" y="-170" width="75" height="300" rx="8" fill="#334155" stroke="#94A3B8" strokeWidth="4" />
        {[0, 1, 2, 3, 4].map((row) => (
          <rect key={row} x="-65" y={-230 + row * 48} width="50" height="22" rx="4" fill="#38BDF8" opacity={0.75} />
        ))}
        <circle cx="-10" cy="-295" r="24" fill="#38BDF8" />
      </g>

      {/* Animated Golden Soundwave Arc Connecting City -> Home */}
      <g>
        <path
          d="M 210 810 Q 540 580 835 890"
          fill="none"
          stroke={s.warmGlow}
          strokeWidth="10"
          strokeDasharray="24 18"
          strokeDashoffset={-t * 140}
          opacity={bridgeP}
        />
        {[0, 1, 2].map((w) => {
          const waveP = ((t * 0.75 + w * 0.33) % 1);
          const wx = lerp(210, 835, waveP);
          const wy = lerp(810, 890, waveP) - Math.sin(waveP * Math.PI) * 155;
          return (
            <g key={w} transform={`translate(${wx}, ${wy})`}>
              <circle cx="0" cy="0" r="16" fill="#FDE047" />
              <circle cx="0" cy="0" r="28" fill="none" stroke="#FDE047" strokeWidth="3" opacity={0.55} />
            </g>
          );
        })}
      </g>

      {/* Right: Warm Glowing Village Home */}
      <g transform="translate(835, 1080)" filter="url(#paper-shadow)">
        <circle cx="0" cy="-50" r="185" fill="url(#gold-aura)" opacity={0.4 + bridgeP * 0.5} />
        <rect x="-140" y="-110" width="280" height="240" rx="12" fill="#FEF3C7" stroke="#FAF6EE" strokeWidth="6" />
        <polygon points="-175,-105 0,-245 175,-105" fill="#C2410C" stroke="#FAF6EE" strokeWidth="6" strokeLinejoin="round" />
        {/* Warm lit windows & door */}
        <rect x="-34" y="-5" width="68" height="135" rx="34" fill="#78350F" />
        <rect x="-108" y="-55" width="52" height="58" rx="8" fill="#F59E0B" />
        <rect x="56" y="-55" width="52" height="58" rx="8" fill="#F59E0B" />
        {/* Floating Heart Reply */}
        <g transform={`translate(0, ${-295 - Math.sin(t * 4) * 14}) scale(${bridgeP})`}>
          <rect x="-155" y="-42" width="310" height="72" rx="36" fill="#FAF6EE" stroke="#F2C344" strokeWidth="4" />
          <text x="0" y="4" textAnchor="middle" fill="#1F1914" fontSize="24" fontWeight="900">
            {'“ALHAMDULILLAH NAK”'}
          </text>
        </g>
      </g>

      <CutoutTextWord
        text="DENGAR SUARANYA"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.025}
        letterWidth={56}
        letterHeight={72}
        fontSize={44}
        gap={5}
        seed={18}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="SATU PANGGILAN = OBAT RINDU"
        y={1490}
        scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={14} color={s.warmGlow} />
    </g>
  );
}

/* ============================================================================
 * SCENE 03 (19.8 - 27.8s): HAL KECIL 2 - TARUH HP & DENGARKAN
 * Beat 3A (19.8 - 23.6s): Ponsel Notifikasi Ramai -> Dibalik Tertelungkup Senyap
 * Beat 3B (23.6 - 27.8s): Dua Cangkir Teh Hangat & Hadir Sepenuhnya
 * ============================================================================ */
function Scene3PutDownPhone({
  t,
  layers,
  designStyle,
}: {
  t: number;
  layers: StageLayersConfig;
  designStyle: DesignStyleId;
}) {
  const s = getStyleColors(designStyle);
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);

  if (t < 23.6) {
    const localT = t - 19.8;
    const flipP = easeInOutCubic(progressIn(localT, 1.1, 2.35));
    const scaleX = Math.cos(flipP * Math.PI);
    const showBack = flipP > 0.5;
    const buzzShake = flipP < 0.45 ? Math.sin(t * 44) * 5 : 0;

    return (
      <g>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        {/* Wooden Table */}
        <rect x="0" y="1235" width="1080" height="685" fill={s.deskTop} />
        <rect x="0" y="1235" width="1080" height="18" fill={s.deskEdge} />

        {/* Flipping Phone */}
        <g
          transform={`translate(${540 + buzzShake}, ${lerp(890, 1130, flipP)}) rotate(${lerp(0, 72, flipP)})`}
          filter="url(#paper-shadow)"
        >
          <g transform={`scale(${Math.max(0.14, Math.abs(scaleX))}, 1)`}>
            {!showBack ? (
              <g>
                <rect x="-155" y="-275" width="310" height="550" rx="38" fill="#18181B" stroke="#FAF6EE" strokeWidth="8" />
                <rect x="-136" y="-245" width="272" height="490" rx="22" fill="#1E293B" />
                {/* Noisy Notification Banners */}
                {[-150, -50, 50].map((ny, i) => (
                  <g key={i} transform={`translate(0, ${ny})`}>
                    <rect x="-112" y="-34" width="224" height="68" rx="16" fill="#EF4444" stroke="#FAF6EE" strokeWidth="3" />
                    <text x="0" y="8" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">
                      NOTIFIKASI #{i + 1}
                    </text>
                  </g>
                ))}
              </g>
            ) : (
              <g>
                <rect x="-155" y="-275" width="310" height="550" rx="38" fill="#27272A" stroke="#F2C344" strokeWidth="8" />
                {/* Camera island on phone back */}
                <rect x="-116" y="-235" width="84" height="96" rx="22" fill="#09090B" />
                <circle cx="-86" cy="-204" r="14" fill="#3F3F46" />
                <circle cx="-86" cy="-168" r="14" fill="#3F3F46" />
                {/* Quiet Moon Symbol */}
                <circle cx="0" cy="10" r="64" fill="#1E293B" stroke="#F2C344" strokeWidth="4" />
                <path d="M 12 -24 A 34 34 0 1 0 36 22 A 26 26 0 1 1 12 -24 Z" fill="#F2C344" />
              </g>
            )}
          </g>
        </g>

        <CutoutTextWord
          text="2. TARUH HP-MU"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.025}
          letterWidth={58}
          letterHeight={74}
          fontSize={46}
          gap={5}
          seed={21}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text={showBack ? 'MODE SENYAP • FOKUS ORANG TUA' : 'JANGAN TERGANGGU LAYAR'}
          y={1490}
          scale={springPop(progressIn(localT, 0.35, 1.0), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={14} color={s.warmGlow} />
      </g>
    );
  }

  // Beat 3B: 23.6 - 27.8s (Two Steaming Teacups + Warm Face-to-Face Listening)
  const localT = t - 23.6;
  const camScale = lerp(1.0, 1.08, easeInOutCubic(clamp01(localT / 4.2)));
  const pop = springPop(progressIn(localT, 0.0, 0.6), 5.4, 13);

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      {/* Warm Conversation Table */}
      <rect x="0" y="1220" width="1080" height="700" fill={s.deskTop} />
      <rect x="0" y="1220" width="1080" height="20" fill={s.deskEdge} />

      {/* Warm Central Aura */}
      <circle cx="540" cy="960" r="340" fill="url(#gold-aura)" opacity={0.62} />

      {/* Facing Warm Silhouettes (Parent Talking, Child Listening Attentively) */}
      <g transform={`translate(540, 1020) scale(${pop})`} filter="url(#paper-shadow)">
        {/* Parent on Left */}
        <g transform="translate(-210, 0)">
          <circle cx="0" cy="-145" r="56" fill="#FDE68A" stroke="#FAF6EE" strokeWidth="6" />
          <path d="M -84 150 Q -84 -55 0 -55 Q 84 -55 84 150 Z" fill="#D97706" stroke="#FAF6EE" strokeWidth="6" />
          {/* Gentle speech wave */}
          <path d="M 85 -150 Q 130 -120 85 -90" fill="none" stroke="#F2C344" strokeWidth="7" strokeLinecap="round" opacity={0.5 + Math.sin(t * 6) * 0.4} />
          <path d="M 115 -170 Q 170 -120 115 -70" fill="none" stroke="#F2C344" strokeWidth="6" strokeLinecap="round" opacity={0.4 + Math.cos(t * 6) * 0.4} />
        </g>

        {/* Child on Right leaning attentively */}
        <g transform="translate(210, 15) rotate(-5)">
          <circle cx="0" cy="-145" r="54" fill="#BAE6FD" stroke="#FAF6EE" strokeWidth="6" />
          <path d="M -82 145 Q -82 -55 0 -55 Q 82 -55 82 145 Z" fill="#0284C7" stroke="#FAF6EE" strokeWidth="6" />
        </g>

        {/* Two Steaming Teacups Center Table */}
        {[-65, 65].map((cx, i) => {
          const steamP = (t * 0.75 + i * 0.4) % 1;
          return (
            <g key={i} transform={`translate(${cx}, 155)`}>
              <path d="M -38 -25 L 38 -25 L 28 36 L -28 36 Z" fill="#FAF6EE" stroke="#1E293B" strokeWidth="4" />
              <ellipse cx="0" cy="38" rx="46" ry="10" fill="#E2E8F0" />
              <path
                d={`M -6 ${-38 - steamP * 55} Q 14 ${-60 - steamP * 55} -6 ${-85 - steamP * 55}`}
                fill="none"
                stroke="#FAF6EE"
                strokeWidth="6"
                strokeLinecap="round"
                opacity={(1 - steamP) * 0.8}
              />
            </g>
          );
        })}
      </g>

      <CutoutTextWord
        text="DENGAR CERITANYA"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.025}
        letterWidth={54}
        letterHeight={70}
        fontSize={42}
        gap={5}
        seed={24}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="HADIRKAN HATI & TATAPANMU"
        y={1490}
        scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={14} color={s.warmGlow} />
    </g>
  );
}

/* ============================================================================
 * SCENE 04 (27.8 - 35.8s): HAL KECIL 3 - KESUKAAN MEREKA & DOA SUJUD
 * Beat 4A (27.8 - 31.7s): Bingkisan Makanan Kesukaan Terbuka Penuh Cinta
 * Beat 4B (31.7 - 35.8s): Sajadah Malam & Cahaya Doa untuk Orang Tua
 * ============================================================================ */
function Scene4GiftAndPrayer({
  t,
  layers,
  designStyle,
}: {
  t: number;
  layers: StageLayersConfig;
  designStyle: DesignStyleId;
}) {
  const s = getStyleColors(designStyle);
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);

  if (t < 31.7) {
    const localT = t - 27.8;
    const boxPop = springPop(progressIn(localT, 0, 0.6), 5.4, 13);
    const lidLift = easeOutCubic(progressIn(localT, 0.9, 1.9));

    return (
      <g>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        <rect x="0" y="1235" width="1080" height="685" fill={s.deskTop} />
        <rect x="0" y="1235" width="1080" height="18" fill={s.deskEdge} />

        {/* Gift Box Opening with Warm Glow & Floating Hearts */}
        <g transform={`translate(540, 1080) scale(${boxPop})`} filter="url(#paper-shadow)">
          <circle cx="0" cy="-70" r={180 + lidLift * 95} fill="url(#gold-aura)" opacity={0.35 + lidLift * 0.5} />

          {/* Floating golden sparkles/hearts emerging */}
          {[-90, 0, 90].map((hx, i) => (
            <g
              key={i}
              transform={`translate(${hx}, ${lerp(-20, -210 - (i === 1 ? 45 : 0), lidLift)}) scale(${lidLift})`}
              opacity={lidLift}
            >
              <path
                d="M 0 26 C -30 6, -36 -14, -22 -26 C -10 -36, 0 -24, 0 -14 C 0 -24, 10 -36, 22 -26 C 36 -14, 30 6, 0 26 Z"
                fill={i === 1 ? '#F2C344' : '#EF4444'}
                stroke="#FAF6EE"
                strokeWidth="4"
              />
            </g>
          ))}

          {/* Box Base */}
          <rect x="-155" y="-45" width="310" height="195" rx="16" fill="#C2410C" stroke="#FAF6EE" strokeWidth="7" />
          <rect x="-24" y="-45" width="48" height="195" fill="url(#gold-3d)" />

          {/* Box Lid Lifting & Tilting */}
          <g transform={`translate(${-lidLift * 24}, ${-lidLift * 95}) rotate(${-lidLift * 14})`}>
            <rect x="-172" y="-102" width="344" height="64" rx="14" fill="#EA580C" stroke="#FAF6EE" strokeWidth="7" />
            <rect x="-26" y="-102" width="52" height="64" fill="url(#gold-3d)" />
            {/* Ribbon Bow */}
            <path d="M 0 -104 C -58 -155, -88 -110, -20 -102 Z" fill="#F2C344" stroke="#FAF6EE" strokeWidth="4" />
            <path d="M 0 -104 C 58 -155, 88 -110, 20 -102 Z" fill="#F2C344" stroke="#FAF6EE" strokeWidth="4" />
          </g>
        </g>

        <CutoutTextWord
          text="3. HADIAH & DOA"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.025}
          letterWidth={56}
          letterHeight={72}
          fontSize={44}
          gap={5}
          seed={28}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="BAWA KESUKAAN KECIL MEREKA"
          y={1490}
          scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={15} color={s.warmGlow} />
      </g>
    );
  }

  // Beat 4B: 31.7 - 35.8s (Night Prayer Mihrab & Glowing Dua in Sujud)
  const localT = t - 31.7;
  const duaRise = easeOutCubic(progressIn(localT, 0.3, 1.8));
  const lanternSway = Math.sin(t * 2.2) * 4;

  return (
    <g>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      {/* Night Mihrab Arch & Starry Sky */}
      <g transform="translate(540, 960)">
        <path
          d="M -310 310 L -310 -140 Q -310 -390 0 -470 Q 310 -390 310 -140 L 310 310 Z"
          fill="#0B132B"
          stroke={s.warmGlow}
          strokeWidth="10"
        />
        <circle cx="-135" cy="-215" r="5" fill="#FDE68A" />
        <circle cx="145" cy="-260" r="6" fill="#FDE68A" />
        <circle cx="85" cy="-160" r="4" fill="#FDE68A" />

        {/* Hanging Warm Brass Lantern */}
        <g transform={`translate(0, -455) rotate(${lanternSway})`}>
          <line x1="0" y1="0" x2="0" y2="120" stroke="#F2C344" strokeWidth="5" />
          <circle cx="0" cy="175" r="95" fill="url(#gold-aura)" opacity={0.65} />
          <polygon points="-28,125 28,125 40,185 -40,185" fill="#FDE047" stroke="#F2C344" strokeWidth="5" />
          <polygon points="-36,185 36,185 20,210 -20,210" fill="#B45309" />
        </g>

        {/* Prayer Rug (Sajadah) Perspective Floor */}
        <polygon points="-340,260 340,260 440,420 -440,420" fill="url(#emerald-jade)" stroke="#FAF6EE" strokeWidth="6" />
        <polygon points="-275,282 275,282 345,395 -345,395" fill="none" stroke="#F2C344" strokeWidth="4" strokeDasharray="12 6" />

        {/* Ascending Golden Dua Ribbon */}
        <g transform={`translate(0, ${lerp(130, 35, duaRise)})`} opacity={duaRise}>
          <rect x="-275" y="-44" width="550" height="88" rx="44" fill="#1E293B" stroke="#F2C344" strokeWidth="4" />
          <text x="0" y="10" textAnchor="middle" fill="#FDE68A" fontSize="25" fontWeight="900">
            {'“AMPUNI AKU & KEDUA ORANG TUAKU”'}
          </text>
        </g>
      </g>

      <CutoutTextWord
        text="SELIPKAN DI SUJUD"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.025}
        letterWidth={54}
        letterHeight={70}
        fontSize={42}
        gap={5}
        seed={31}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="QS. AL-ISRA : 24 • DOA ANAK SHOLEH"
        y={1490}
        scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={18} color="#FDE047" />
    </g>
  );
}

/* ============================================================================
 * SCENE 05 (35.8 - 42.5s): PENUTUP & SEAMLESS LOOP
 * ============================================================================ */
function Scene5ClosingLoop({
  t,
  layers,
  designStyle,
}: {
  t: number;
  layers: StageLayersConfig;
  designStyle: DesignStyleId;
}) {
  const s = getStyleColors(designStyle);
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const localT = t - 35.8;
  const pop = springPop(progressIn(localT, 0, 0.65), 5.4, 13);
  const loopOut = easeInCubic(progressIn(localT, 5.4, 6.7));
  const camScale = lerp(1.0, 1.12, loopOut);

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      <IslamicGeometricRosette
        cx={540}
        cy={960}
        radius={430}
        rotation={t * 6}
        color={s.warmGlow}
        opacity={0.18}
      />

      {/* Glowing Open Home Doorway & Family Reunion */}
      <g transform={`translate(540, 980) scale(${pop})`} filter="url(#paper-shadow)">
        <circle cx="0" cy="-20" r="320" fill="url(#gold-aura)" opacity={0.75} />
        <path
          d="M -220 260 L -220 -120 Q 0 -310 220 -120 L 220 260 Z"
          fill="#FEF3C7"
          stroke="#FAF6EE"
          strokeWidth="12"
        />
        {/* Smiling Parent + Child Silhouettes */}
        <g fill="#78350F">
          <circle cx="-68" cy="-30" r="34" />
          <path d="M -126 165 Q -126 16 -68 16 Q -10 16 -10 165 Z" />
          <circle cx="68" cy="-25" r="34" />
          <path d="M 10 165 Q 10 18 68 18 Q 126 18 126 165 Z" />
          {/* Warm Heart connecting */}
          <path
            d="M 0 38 C -36 10, -44 -18, -26 -34 C -12 -46, 0 -30, 0 -18 C 0 -30, 12 -46, 26 -34 C 44 -18, 36 10, 0 38 Z"
            fill="#D1463B"
            stroke="#FAF6EE"
            strokeWidth="5"
          />
        </g>
        <rect x="-280" y="255" width="560" height="32" rx="14" fill={s.deskEdge} />
      </g>

      <CutoutTextWord
        text="MULIAKAN HARI INI"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.025}
        letterWidth={54}
        letterHeight={70}
        fontSize={42}
        gap={5}
        seed={36}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="HUBUNGI MEREKA SEKARANG"
        y={1490}
        scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />

      <FloatingDustMotes t={t} count={18} color={s.warmGlow} />
    </g>
  );
}

/* ============================================================================
 * ROOT DISPATCHER
 * ============================================================================ */
export function BaktiOrangTuaScenes({
  t,
  layers,
  selectedTitle,
  category,
  scenes,
  designStyle = 'cinematic-dark',
}: {
  t: number;
  layers: StageLayersConfig;
  selectedTitle: string;
  category: string;
  scenes: SceneChapter[];
  designStyle?: DesignStyleId;
}) {
  const titleEnd = scenes[1]?.start ?? 2.8;
  if (t < titleEnd) {
    return (
      <DynamicTitleBumper
        t={t}
        layers={layers}
        selectedTitle={selectedTitle}
        category={category}
        emblem="heart"
        designStyle={designStyle}
      />
    );
  }

  if (t < (scenes[2]?.start ?? 12.2)) {
    return <Scene1HookAndCta t={t} layers={layers} designStyle={designStyle} />;
  }
  if (t < (scenes[3]?.start ?? 19.8)) {
    return <Scene2ThreeMinuteCall t={t} layers={layers} designStyle={designStyle} />;
  }
  if (t < (scenes[4]?.start ?? 27.8)) {
    return <Scene3PutDownPhone t={t} layers={layers} designStyle={designStyle} />;
  }
  if (t < (scenes[5]?.start ?? 35.8)) {
    return <Scene4GiftAndPrayer t={t} layers={layers} designStyle={designStyle} />;
  }
  return <Scene5ClosingLoop t={t} layers={layers} designStyle={designStyle} />;
}
