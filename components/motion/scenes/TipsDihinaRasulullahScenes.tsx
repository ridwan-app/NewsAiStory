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

function getStylePalette(designStyle: DesignStyleId) {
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
    groundFill: isCinematic ? '#0B121C' : isKurz ? '#0F2547' : '#C9B186',
    groundEdge: isCinematic ? '#263547' : isKurz ? '#2563EB' : '#967648',
    gold: '#F2C344',
    emerald: '#10B981',
    cyan: '#38BDF8',
    textHighlight: isCinematic
      ? [
          { bg: '#0F766E', text: '#FAF6EE' },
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
          { bg: '#0F766E', text: '#FAF6EE' },
          { bg: '#EAB844', text: '#1C1815' },
          { bg: '#FAF5E8', text: '#1C1815' },
        ],
  };
}

function StampBadge({
  text,
  y = 1488,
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
        x="-310"
        y="-38"
        width="620"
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
        fontSize={25}
        mono={true}
      />
      {!isCinematic && !isKurz && (
        <>
          <BrassPin cx={-280} cy={0} r={5.5} visible={showPins} />
          <BrassPin cx={280} cy={0} r={5.5} visible={showPins} />
        </>
      )}
    </g>
  );
}

/* ============================================================================
 * SCENE 01 (2.8 - 13.6s): HOOK + CTA SYAFAAT (3 MULTI-BEAT DIORAMA SHOTS)
 * Beat 1A (2.8 - 6.8s): Hati Diserang Kata-Kata Tajam & Penghinaan
 * Beat 1B (6.8 - 9.6s): 3 Tips Ampuh Rasulullah SAW Muncul Bercahaya
 * Beat 1C (9.6 - 13.6s): CTA Syafaat: Tekan Like & Baca Shalawat
 * ============================================================================ */
function Scene1HookAndSyafaatCta({
  t,
  layers,
  designStyle,
}: {
  t: number;
  layers: StageLayersConfig;
  designStyle: DesignStyleId;
}) {
  const s = getStylePalette(designStyle);
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);

  // Beat 1A: 2.8 - 6.8s (Sharp Words Flying Toward Heart)
  if (t < 6.8) {
    const localT = t - 2.8;
    const zoom = lerp(1.0, 1.07, easeInOutCubic(clamp01(localT / 4.0)));
    const shardApproach = easeOutCubic(progressIn(localT, 0.2, 1.35));
    const heartPulse = 1 + Math.sin(t * 7) * 0.04;

    return (
      <g transform={`translate(540, 960) scale(${zoom}) translate(-540, -960)`}>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        <path d="M 0 1265 Q 540 1200 1080 1265 L 1080 1920 L 0 1920 Z" fill={s.groundFill} />
        <IslamicGeometricRosette cx={540} cy={920} radius={390} rotation={t * 4} color="#F43F5E" opacity={0.1} />

        {/* Left & Right Insult Speech-Shards Shooting Inward */}
        {[
          { startX: -260, endX: 295, y: 760, rot: 14, label: 'EJEKAN' },
          { startX: -290, endX: 265, y: 985, rot: -10, label: 'FITNAH' },
          { startX: 1340, endX: 785, y: 780, rot: -14, label: 'HINAAN' },
          { startX: 1370, endX: 815, y: 1005, rot: 12, label: 'CELAAN' },
        ].map((sh, idx) => {
          const cx = lerp(sh.startX, sh.endX, shardApproach);
          const dir = sh.startX < 540 ? 1 : -1;
          return (
            <g
              key={idx}
              transform={`translate(${cx}, ${sh.y + Math.sin(t * 4 + idx) * 8}) rotate(${sh.rot})`}
              filter="url(#paper-shadow)"
            >
              <polygon
                points={`${-120 * dir},-34 ${95 * dir},-26 ${135 * dir},0 ${95 * dir},26 ${-120 * dir},34`}
                fill="#991B1B"
                stroke="#FCA5A5"
                strokeWidth="4"
              />
              <text
                x={-8 * dir}
                y="9"
                textAnchor="middle"
                fill="#FEE2E2"
                fontSize="24"
                fontWeight="900"
                className="stage-font-mono"
              >
                {sh.label}
              </text>
            </g>
          );
        })}

        {/* Central Cracked/Bruised Heart Seeking Peace */}
        <g transform={`translate(540, 915) scale(${heartPulse})`} filter="url(#paper-shadow-deep)">
          <circle cx="0" cy="0" r="215" fill="url(#gold-aura)" opacity={0.35} />
          <path
            d="M 0 155 C -155 62, -195 -52, -125 -126 C -68 -182, 0 -128, 0 -74 C 0 -128, 68 -182, 125 -126 C 195 -52, 155 62, 0 155 Z"
            fill="url(#crimson-wax)"
            stroke="#FAF6EE"
            strokeWidth="9"
          />
          {/* Subtle Fracture Line */}
          <path
            d="M 0 -55 L -22 -10 L 18 28 L -12 72 L 6 112"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <CutoutTextWord
          text="DIHINA ORANG?"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.024}
          letterWidth={54}
          letterHeight={70}
          fontSize={42}
          gap={5}
          seed={4}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="SAKIT HATI KARENA UCAPAN ORANG?"
          y={1488}
          scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={14} color="#FCA5A5" />
      </g>
    );
  }

  // Beat 1B: 6.8 - 9.6s (3 Golden Tablets of Rasulullah SAW)
  if (t < 9.6) {
    const localT = t - 6.8;
    const camScale = lerp(1.0, 1.09, easeOutCubic(progressIn(localT, 0.2, 2.6)));
    const crescentPop = springPop(progressIn(localT, 0.0, 0.55), 5.6, 13.5);

    return (
      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        <IslamicGeometricRosette cx={540} cy={920} radius={410} rotation={t * 6} color={s.gold} opacity={0.18} />

        {/* Radiant Crescent & Dome Crest */}
        <g transform={`translate(540, 620) scale(${crescentPop})`} filter="url(#paper-shadow)">
          <circle cx="0" cy="0" r="170" fill="url(#gold-aura)" opacity={0.72} />
          <path d="M 22 -84 A 72 72 0 1 0 82 28 A 56 56 0 1 1 22 -84 Z" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="4" />
        </g>

        {/* Three Numbered Golden Pillars/Cards: 1, 2, 3 */}
        {[
          { num: '1', label: 'SABAR', x: 250, delay: 0.15, color: '#0F766E' },
          { num: '2', label: 'MAAFKAN', x: 540, delay: 0.35, color: '#B45309' },
          { num: '3', label: 'SERAHKAN', x: 830, delay: 0.55, color: '#0284C7' },
        ].map((item, idx) => {
          const p = springPop(progressIn(localT, item.delay, item.delay + 0.5), 5.8, 13.5);
          return (
            <g key={idx} transform={`translate(${item.x}, 990) scale(${p})`} filter="url(#paper-shadow)">
              <rect
                x="-118"
                y="-150"
                width="236"
                height="300"
                rx="26"
                fill={s.isManuscript ? '#FAF5E8' : '#0F172A'}
                stroke={s.gold}
                strokeWidth="6"
              />
              <circle cx="0" cy="-48" r="56" fill={item.color} stroke="#FAF6EE" strokeWidth="5" />
              <text x="0" y="-29" textAnchor="middle" fill="#FAF6EE" fontSize="54" fontWeight="900">
                {item.num}
              </text>
              <text
                x="0"
                y="74"
                textAnchor="middle"
                fill={s.isManuscript ? '#1F1914' : '#FDE68A'}
                fontSize="28"
                fontWeight="900"
                className="stage-font-mono"
              >
                {item.label}
              </text>
            </g>
          );
        })}

        <CutoutTextWord
          text="3 TIPS NABI ﷺ"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.04}
          stagger={0.025}
          letterWidth={58}
          letterHeight={74}
          fontSize={44}
          gap={5}
          seed={8}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="SANGAT AMPUH MENJAGA HATIMU"
          y={1488}
          scale={springPop(progressIn(localT, 0.35, 0.9), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={18} color={s.gold} />
      </g>
    );
  }

  // Beat 1C: 9.6 - 13.6s (CTA: Tekan Like & Baca Shalawat, Semoga Dapat Syafaat Beliau)
  const localT = t - 9.6;
  const cardPop = springPop(progressIn(localT, 0.0, 0.5), 5.6, 13.5);
  const likeBeat = progressIn(localT, 0.55, 1.3);
  const likeSquash =
    likeBeat > 0.25 && likeBeat < 0.85 ? Math.sin(((likeBeat - 0.25) / 0.6) * Math.PI) * 0.28 : 0;
  const { sx: lkSx, sy: lkSy } = squashStretch(likeSquash);
  const fullShalawat = "Allahumma Sholli 'ala Muhammad";
  const typedLen = Math.min(
    fullShalawat.length,
    Math.floor(progressIn(localT, 0.2, 2.0) * (fullShalawat.length + 1))
  );
  const typedText = fullShalawat.slice(0, typedLen);

  return (
    <g>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      <IslamicGeometricRosette cx={540} cy={910} radius={430} rotation={t * 5} color={s.gold} opacity={0.14} />

      <CutoutTextWord
        text="RAIH SYAFAAT"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.04}
        stagger={0.024}
        letterWidth={56}
        letterHeight={72}
        fontSize={42}
        gap={5}
        seed={12}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      {/* Interactive Syafaat CTA Card */}
      <g transform={`translate(540, 825) scale(${cardPop})`} filter="url(#paper-shadow-deep)">
        <rect
          x="-405"
          y="-220"
          width="810"
          height="440"
          rx="34"
          fill={s.isCinematic ? '#111827' : s.isKurz ? '#172554' : '#FAF5E8'}
          stroke={s.gold}
          strokeWidth="6"
        />

        {/* Comment Box Typing Shalawat */}
        <g transform="translate(-355, -145)">
          <rect
            x="0"
            y="0"
            width="710"
            height="108"
            rx="24"
            fill={s.isManuscript ? '#EFE3C8' : '#0B1324'}
            stroke={s.isManuscript ? '#8C6D46' : '#334155'}
            strokeWidth="3.5"
          />
          <text x="28" y="64" fill={s.isManuscript ? '#1F1914' : '#FAF6EE'} fontSize="28" fontWeight="800">
            {typedText || 'Baca & tulis shalawat...'}
            {Math.floor(t * 3) % 2 === 0 ? '|' : ''}
          </text>
          <rect x="556" y="18" width="136" height="72" rx="18" fill="#10B981" />
          <text x="624" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">
            AAMIIN
          </text>
        </g>

        {/* Like Heart Burst */}
        <g transform={`translate(-165, 86) scale(${lkSx}, ${lkSy})`}>
          <circle
            cx="0"
            cy="0"
            r="78"
            fill={likeBeat > 0.2 ? '#EF4444' : '#334155'}
            stroke="#FAF6EE"
            strokeWidth="6"
          />
          <path
            d="M 0 34 C -40 8, -48 -18, -30 -34 C -16 -46, 0 -32, 0 -18 C 0 -32, 16 -46, 30 -34 C 48 -18, 40 8, 0 34 Z"
            fill="#FAF6EE"
          />
          {likeBeat > 0.25 &&
            Array.from({ length: 8 }).map((_, idx) => {
              const ang = (idx * 45 * Math.PI) / 180;
              const dist = lerp(72, 128, easeOutCubic(likeBeat));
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

        {/* Syafaat Seal */}
        <g transform="translate(155, 86)">
          <rect x="-170" y="-66" width="340" height="132" rx="22" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="5" />
          <text x="0" y="-8" textAnchor="middle" fill="#1F1914" fontSize="32" fontWeight="900">
            ﷺ SYAFAAT NABI
          </text>
          <text x="0" y="34" textAnchor="middle" fill="#78350F" fontSize="22" fontWeight="900" className="stage-font-mono">
            TEKAN LIKE &amp; SHALAWAT
          </text>
        </g>
      </g>

      <StampBadge
        text="SEMOGA MENDAPAT SYAFAAT BELIAU"
        y={1488}
        scale={springPop(progressIn(localT, 0.55, 1.15), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={20} color="#FDE047" />
    </g>
  );
}

/* ============================================================================
 * SCENE 02 (13.6 - 21.2s): TIPS 1 — TAHAN AMARAH & JANGAN MEMBALAS
 * Beat 2A (13.6 - 17.2s): Perisai Ketenangan Menahan Gelombang Amarah
 * Beat 2B (17.2 - 21.2s): Hadits HR. Bukhari — Orang Paling Kuat Menahan Marah
 * ============================================================================ */
function Scene2RestrainAnger({
  t,
  layers,
  designStyle,
}: {
  t: number;
  layers: StageLayersConfig;
  designStyle: DesignStyleId;
}) {
  const s = getStylePalette(designStyle);
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);

  if (t < 17.2) {
    const localT = t - 13.6;
    const shieldPop = springPop(progressIn(localT, 0, 0.6), 5.6, 13.5);
    const waveOffset = Math.sin(t * 7) * 14;

    return (
      <g>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        <rect x="0" y="1240" width="1080" height="680" fill={s.groundFill} />
        <rect x="0" y="1240" width="1080" height="18" fill={s.groundEdge} />

        {/* Left: Fiery Anger Waves Pushing In */}
        <g transform={`translate(${245 + waveOffset * 0.6}, 915)`} filter="url(#paper-shadow)">
          <path
            d="M -140 120 Q -95 -60 -35 -115 Q 5 -20 45 -95 Q 95 -10 120 120 Z"
            fill="#EF4444"
            stroke="#FCA5A5"
            strokeWidth="6"
          />
          <path
            d="M -85 120 Q -50 -20 -15 -55 Q 20 10 55 120 Z"
            fill="#F97316"
          />
          <text x="-15" y="175" textAnchor="middle" fill="#FCA5A5" fontSize="24" fontWeight="900" className="stage-font-mono">
            PROVOKASI
          </text>
        </g>

        {/* Center: Emerald Shield of Silence Blocking Anger */}
        <g transform={`translate(565, 920) scale(${shieldPop})`} filter="url(#paper-shadow-deep)">
          <circle cx="0" cy="0" r="215" fill="url(#gold-aura)" opacity={0.45} />
          <path
            d="M 0 -175 L 145 -115 L 130 35 Q 100 140 0 188 Q -100 140 -130 35 L -145 -115 Z"
            fill="url(#emerald-jade)"
            stroke="#FAF6EE"
            strokeWidth="9"
          />
          <text x="0" y="-12" textAnchor="middle" fill="#FAF6EE" fontSize="42" fontWeight="900">
            DIAM
          </text>
          <text x="0" y="40" textAnchor="middle" fill="#FDE68A" fontSize="26" fontWeight="800" className="stage-font-mono">
            TAHAN LISAN
          </text>
        </g>

        <CutoutTextWord
          text="1. TAHAN AMARAH"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.04}
          stagger={0.022}
          letterWidth={48}
          letterHeight={64}
          fontSize={36}
          gap={4}
          seed={16}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="JANGAN LANGSUNG MEMBALAS"
          y={1488}
          scale={springPop(progressIn(localT, 0.35, 0.9), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={16} color="#10B981" />
      </g>
    );
  }

  // Beat 2B: 17.2 - 21.2s (True Strength = Self-Restraint, HR. Bukhari)
  const localT = t - 17.2;
  const tilt = lerp(16, -12, easeOutCubic(progressIn(localT, 0.2, 1.4)));
  const camScale = lerp(1.0, 1.08, easeInOutCubic(clamp01(localT / 4.0)));

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      <IslamicGeometricRosette cx={540} cy={920} radius={390} rotation={-t * 4} color={s.gold} opacity={0.14} />

      {/* Golden Scale Comparing Physical Might vs Self-Control */}
      <g transform="translate(540, 975)" filter="url(#paper-shadow-deep)">
        <ellipse cx="0" cy="215" rx="185" ry="34" fill="url(#leather-rich)" stroke="#FAF6EE" strokeWidth="6" />
        <rect x="-18" y="-215" width="36" height="425" rx="8" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="5" />

        <g transform={`rotate(${tilt} 0 -175)`}>
          <rect x="-280" y="-190" width="560" height="24" rx="10" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="4" />

          {/* Left Pan: Fist / Physical Might */}
          <g transform={`translate(-240, -166) rotate(${-tilt})`}>
            <line x1="0" y1="0" x2="-60" y2="155" stroke="#D5C29D" strokeWidth="4" strokeDasharray="8 5" />
            <line x1="0" y1="0" x2="60" y2="155" stroke="#D5C29D" strokeWidth="4" strokeDasharray="8 5" />
            <path d="M -92 155 Q 0 215 92 155 Z" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="5" />
            <rect x="-56" y="75" width="112" height="62" rx="16" fill="#475569" stroke="#FAF6EE" strokeWidth="5" />
            <text x="0" y="114" textAnchor="middle" fill="#CBD5E1" fontSize="22" fontWeight="900">
              ADU OTOT
            </text>
          </g>

          {/* Right Pan (Heavier in Virtue): Calm Heart Control */}
          <g transform={`translate(240, -166) rotate(${-tilt})`}>
            <line x1="0" y1="0" x2="-60" y2="155" stroke="#FDE047" strokeWidth="4" strokeDasharray="8 5" />
            <line x1="0" y1="0" x2="60" y2="155" stroke="#FDE047" strokeWidth="4" strokeDasharray="8 5" />
            <path d="M -96 155 Q 0 220 96 155 Z" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="5" />
            <circle cx="0" cy="95" r="78" fill="url(#gold-aura)" opacity={0.75} />
            <path
              d="M 0 142 C -58 104, -74 58, -46 30 C -24 8, 0 28, 0 48 C 0 28, 24 8, 46 30 C 74 58, 58 104, 0 142 Z"
              fill="url(#emerald-jade)"
              stroke="#FAF6EE"
              strokeWidth="6"
            />
            <text x="0" y="92" textAnchor="middle" fill="#FAF6EE" fontSize="21" fontWeight="900">
              SABAR
            </text>
          </g>
        </g>
        <BrassPin cx={0} cy={-175} r={10} visible={layers.brassPins} />
      </g>

      <CutoutTextWord
        text="ORANG TERKUAT"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.025}
        letterWidth={54}
        letterHeight={70}
        fontSize={40}
        gap={5}
        seed={20}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="KUAT MENAHAN DIRI • HR. BUKHARI"
        y={1488}
        scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={18} color="#FDE047" />
    </g>
  );
}

/* ============================================================================
 * SCENE 03 (21.2 - 29.0s): TIPS 2 — MAAFKAN & DOAKAN (KISAH THAIF & HR. MUSLIM)
 * Beat 3A (21.2 - 25.0s): Kisah Thaif — Batu Dibalas Doa Hidayah
 * Beat 3B (25.0 - 29.0s): Allah Memuliakan Hamba yang Pemaaf
 * ============================================================================ */
function Scene3ForgiveAndPray({
  t,
  layers,
  designStyle,
}: {
  t: number;
  layers: StageLayersConfig;
  designStyle: DesignStyleId;
}) {
  const s = getStylePalette(designStyle);
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);

  if (t < 25.0) {
    const localT = t - 21.2;
    const skyGlow = easeOutCubic(progressIn(localT, 0.2, 2.0));

    return (
      <g>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        {/* Thaif Mountain Horizon */}
        <polygon points="0,1260 270,990 520,1210 780,960 1080,1240 1080,1920 0,1920" fill={s.groundFill} />
        <path d="M 0 1240 Q 540 1185 1080 1240 L 1080 1920 L 0 1920 Z" fill="#1E293B" opacity={0.4} />

        {/* Falling Stones Turning into Rising Golden Prayer Beams */}
        {[
          { x: 280, delay: 0.0 },
          { x: 430, delay: 0.35 },
          { x: 650, delay: 0.2 },
          { x: 800, delay: 0.5 },
        ].map((st, idx) => {
          const drop = clamp01((localT - st.delay) / 1.1);
          const sy = lerp(520, 920, easeInCubic(drop));
          const stoneOpacity = 1 - clamp01((drop - 0.7) / 0.3);
          return (
            <g key={idx}>
              <polygon
                points={`${st.x - 24},${sy} ${st.x + 10},${sy - 26} ${st.x + 28},${sy + 6} ${st.x - 10},${sy + 26}`}
                fill="#64748B"
                stroke="#CBD5E1"
                strokeWidth="3"
                opacity={stoneOpacity}
              />
            </g>
          );
        })}

        {/* Central Upturned Forgiving Hands Sending Golden Light Upward */}
        <g transform="translate(540, 1060)" filter="url(#paper-shadow-deep)">
          <polygon
            points="-95,-10 95,-10 245,-520 -245,-520"
            fill="url(#gold-aura)"
            opacity={0.72 * skyGlow}
          />
          <circle cx="0" cy="-25" r="210" fill="url(#gold-aura)" opacity={0.55} />
          <path
            d="M -165 15 C -135 105, -42 130, 0 98 C 42 130, 135 105, 165 15 C 110 44, 42 52, 0 20 C -42 52, -110 44, -165 15 Z"
            fill="#FAF6EE"
            stroke="#F2C344"
            strokeWidth="8"
          />
          {/* Rising Golden Prayer Orbs */}
          {[0, 1, 2].map((i) => {
            const p = (localT * 0.75 + i * 0.33) % 1;
            const oy = lerp(-40, -410, p);
            const ox = Math.sin(p * Math.PI * 2 + i) * 32;
            return (
              <circle
                key={i}
                cx={ox}
                cy={oy}
                r={lerp(16, 6, p)}
                fill="#FDE047"
                opacity={1 - p * 0.75}
              />
            );
          })}
        </g>

        <CutoutTextWord
          text="2. DOAKAN BAIK"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.024}
          letterWidth={52}
          letterHeight={68}
          fontSize={40}
          gap={5}
          seed={24}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="DI THAIF, BELIAU MENDOAKAN HIDAYAH"
          y={1488}
          scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={18} color="#FDE047" />
      </g>
    );
  }

  // Beat 3B: 25.0 - 29.0s (Allah Elevates the Forgiving Servant - HR. Muslim)
  const localT = t - 25.0;
  const riseY = lerp(90, -25, easeOutCubic(progressIn(localT, 0, 1.4)));
  const crownPop = springPop(progressIn(localT, 0.45, 1.1), 5.6, 13.5);
  const camScale = lerp(1.0, 1.07, easeInOutCubic(clamp01(localT / 4.0)));

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      <IslamicGeometricRosette cx={540} cy={920} radius={420} rotation={t * 5} color={s.gold} opacity={0.18} />

      {/* Elevated Golden Pedestal & Forgiving Heart Crowned in Honor */}
      <g transform={`translate(540, ${970 + riseY * 0.55})`} filter="url(#paper-shadow-deep)">
        <circle cx="0" cy="-40" r="275" fill="url(#gold-aura)" opacity={0.68} />
        <rect x="-195" y="130" width="390" height="65" rx="18" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="5" />
        <path
          d="M 0 110 C -132 32, -166 -66, -106 -130 C -58 -178, 0 -132, 0 -86 C 0 -132, 58 -178, 106 -130 C 166 -66, 132 32, 0 110 Z"
          fill="url(#emerald-jade)"
          stroke="#FAF6EE"
          strokeWidth="9"
        />
        {/* Golden Crown of Honor */}
        <g transform={`translate(0, -195) scale(${crownPop})`}>
          <polygon
            points="-105,40 -128,-48 -46,-2 0,-68 46,-2 128,-48 105,40"
            fill="url(#gold-3d)"
            stroke="#FAF6EE"
            strokeWidth="6"
          />
          <circle cx="0" cy="-76" r="14" fill="#FDE047" />
        </g>
        <text x="0" y="-12" textAnchor="middle" fill="#FAF6EE" fontSize="34" fontWeight="900">
          PEMAAF
        </text>
        <text x="0" y="30" textAnchor="middle" fill="#FDE68A" fontSize="22" fontWeight="800" className="stage-font-mono">
          DERAJAT MULIA
        </text>
      </g>

      <CutoutTextWord
        text="ALLAH MULIAKAN"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.025}
        letterWidth={52}
        letterHeight={68}
        fontSize={40}
        gap={5}
        seed={28}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="PEMAAF DIMULIAKAN ALLAH • HR. MUSLIM"
        y={1488}
        scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={20} color="#FDE047" />
    </g>
  );
}

/* ============================================================================
 * SCENE 04 (29.0 - 36.8s): TIPS 3 — BALAS BAIK & SERAHKAN PADA ALLAH
 * Beat 4A (29.0 - 32.8s): Balas Keburukan dengan Sikap Terbaik (QS. Fussilat: 34)
 * Beat 4B (32.8 - 36.8s): Tawakal — Allah Pembela Terbaikmu
 * ============================================================================ */
function Scene4RepelWithGoodAndTrustAllah({
  t,
  layers,
  designStyle,
}: {
  t: number;
  layers: StageLayersConfig;
  designStyle: DesignStyleId;
}) {
  const s = getStylePalette(designStyle);
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);

  if (t < 32.8) {
    const localT = t - 29.0;
    const prismPop = springPop(progressIn(localT, 0, 0.6), 5.4, 13);
    const bloom = easeOutCubic(progressIn(localT, 0.35, 1.45));

    return (
      <g>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        <rect x="0" y="1235" width="1080" height="685" fill={s.groundFill} />
        <rect x="0" y="1235" width="1080" height="18" fill={s.groundEdge} />

        {/* Left: Dark Harsh Line Entering -> Transformed Into Golden Blooms on Right */}
        <line x1="120" y1="930" x2="420" y2="930" stroke="#94A3B8" strokeWidth="14" strokeDasharray="24 12" />
        <line
          x1="560"
          y1="930"
          x2={lerp(560, 920, bloom)}
          y2="930"
          stroke="#F2C344"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* Center Prism of Good Character */}
        <g transform={`translate(500, 930) scale(${prismPop})`} filter="url(#paper-shadow-deep)">
          <circle cx="0" cy="0" r="190" fill="url(#gold-aura)" opacity={0.55} />
          <polygon points="0,-165 155,115 -155,115" fill="url(#emerald-jade)" stroke="#FAF6EE" strokeWidth="8" />
          <text x="0" y="50" textAnchor="middle" fill="#FAF6EE" fontSize="34" fontWeight="900">
            AKHLAK
          </text>
        </g>

        {/* Right: Blooming Golden Flowers / Kindness */}
        <g transform={`translate(815, 930) scale(${bloom})`} filter="url(#paper-shadow)">
          <circle cx="0" cy="0" r="125" fill="url(#gold-aura)" opacity={0.65} />
          {Array.from({ length: 6 }).map((_, i) => {
            const ang = (i * 60 * Math.PI) / 180 + t * 0.4;
            return (
              <ellipse
                key={i}
                cx={Math.cos(ang) * 58}
                cy={Math.sin(ang) * 58}
                rx="42"
                ry="26"
                transform={`rotate(${(ang * 180) / Math.PI} ${Math.cos(ang) * 58} ${Math.sin(ang) * 58})`}
                fill="#FDE047"
                stroke="#FAF6EE"
                strokeWidth="4"
              />
            );
          })}
          <circle cx="0" cy="0" r="34" fill="#10B981" stroke="#FAF6EE" strokeWidth="5" />
        </g>

        <CutoutTextWord
          text="3. BALAS BAIK"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.025}
          letterWidth={56}
          letterHeight={72}
          fontSize={42}
          gap={5}
          seed={32}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="TOLAK KEBURUKAN DENGAN CARA BAIK"
          y={1488}
          scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={16} color="#FDE047" />
      </g>
    );
  }

  // Beat 4B: 32.8 - 36.8s (Divine Protection Pillar — Allah Pembela Terbaikmu)
  const localT = t - 32.8;
  const camScale = lerp(1.0, 1.08, easeInOutCubic(clamp01(localT / 4.0)));
  const domeExpand = easeOutCubic(progressIn(localT, 0, 0.9));

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      {/* Vertical Light Pillar from Heaven */}
      <polygon
        points={`${540 - 135 * domeExpand},0 ${540 + 135 * domeExpand},0 ${540 + 340 * domeExpand},1350 ${540 - 340 * domeExpand},1350`}
        fill="url(#gold-aura)"
        opacity={0.78}
      />

      {/* Protective Golden Sanctuary Aura Around Heart */}
      <g transform="translate(540, 950)" filter="url(#paper-shadow-deep)">
        <circle cx="0" cy="0" r={275 * domeExpand} fill="none" stroke="#F2C344" strokeWidth="8" strokeDasharray="24 14" />
        <circle cx="0" cy="0" r={225 * domeExpand} fill="#0F172A" fillOpacity={0.52} stroke="#FDE68A" strokeWidth="5" />
        <path
          d="M 0 110 C -115 36, -142 -48, -90 -104 C -48 -148, 0 -106, 0 -64 C 0 -106, 48 -148, 90 -104 C 142 -48, 115 36, 0 110 Z"
          fill="url(#emerald-jade)"
          stroke="#FAF6EE"
          strokeWidth="8"
        />
        <text x="0" y="-8" textAnchor="middle" fill="#FAF6EE" fontSize="34" fontWeight="900">
          TAWAKAL
        </text>
        <text x="0" y="34" textAnchor="middle" fill="#FDE68A" fontSize="22" fontWeight="800" className="stage-font-mono">
          SERAHKAN KE ALLAH
        </text>
      </g>

      <CutoutTextWord
        text="ALLAH PEMBELAMU"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.025}
        letterWidth={50}
        letterHeight={66}
        fontSize={38}
        gap={4}
        seed={36}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="PEMBELA TERBAIKMU • QS. FUSSILAT: 34"
        y={1488}
        scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={20} color="#FDE047" />
    </g>
  );
}

/* ============================================================================
 * SCENE 05 (36.8 - 43.0s): PENUTUP & SEAMLESS LOOP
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
  const s = getStylePalette(designStyle);
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const localT = t - 36.8;
  const pop = springPop(progressIn(localT, 0, 0.65), 5.4, 13);
  const loopOut = easeInCubic(progressIn(localT, 4.8, 6.2));
  const camScale = lerp(1.0, 1.12, loopOut);

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      <IslamicGeometricRosette cx={540} cy={940} radius={430} rotation={t * 6} color={s.gold} opacity={0.18} />

      {/* Unified 3-Pillar Heart Summary */}
      <g transform={`translate(540, 960) scale(${pop})`} filter="url(#paper-shadow-deep)">
        <circle cx="0" cy="-20" r="300" fill="url(#gold-aura)" opacity={0.72} />

        {[
          { n: '1', label: 'SABAR', x: -245, y: 120 },
          { n: '2', label: 'MAAFKAN', x: 0, y: 155 },
          { n: '3', label: 'SERAHKAN', x: 245, y: 120 },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x}, ${p.y})`}>
            <rect
              x="-105"
              y="-52"
              width="210"
              height="104"
              rx="20"
              fill={s.isManuscript ? '#FAF5E8' : '#0F172A'}
              stroke={s.gold}
              strokeWidth="5"
            />
            <text x="0" y="-6" textAnchor="middle" fill={s.gold} fontSize="28" fontWeight="900">
              {p.n}
            </text>
            <text
              x="0"
              y="30"
              textAnchor="middle"
              fill={s.isManuscript ? '#1F1914' : '#FAF6EE'}
              fontSize="22"
              fontWeight="900"
              className="stage-font-mono"
            >
              {p.label}
            </text>
          </g>
        ))}

        {/* Radiant Tranquil Heart Above */}
        <path
          d="M 0 10 C -132 -68, -166 -166, -106 -230 C -58 -278, 0 -232, 0 -186 C 0 -232, 58 -278, 106 -230 C 166 -166, 132 -68, 0 10 Z"
          fill="url(#emerald-jade)"
          stroke="#FAF6EE"
          strokeWidth="10"
        />
        <text x="0" y="-110" textAnchor="middle" fill="#FAF6EE" fontSize="34" fontWeight="900">
          HATI TENANG
        </text>
      </g>

      <CutoutTextWord
        text="3 PEGANGAN HATI"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.024}
        letterWidth={50}
        letterHeight={66}
        fontSize={38}
        gap={4}
        seed={40}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="SIMPAN BAIK-BAIK TIGA TIPS INI"
        y={1488}
        scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={20} color="#FDE047" />
    </g>
  );
}

/* ============================================================================
 * ROOT DISPATCHER
 * ============================================================================ */
export function TipsDihinaRasulullahScenes({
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
        emblem="mosque"
        designStyle={designStyle}
      />
    );
  }

  if (t < (scenes[2]?.start ?? 13.6)) {
    return <Scene1HookAndSyafaatCta t={t} layers={layers} designStyle={designStyle} />;
  }
  if (t < (scenes[3]?.start ?? 21.2)) {
    return <Scene2RestrainAnger t={t} layers={layers} designStyle={designStyle} />;
  }
  if (t < (scenes[4]?.start ?? 29.0)) {
    return <Scene3ForgiveAndPray t={t} layers={layers} designStyle={designStyle} />;
  }
  if (t < (scenes[5]?.start ?? 36.8)) {
    return <Scene4RepelWithGoodAndTrustAllah t={t} layers={layers} designStyle={designStyle} />;
  }
  return <Scene5ClosingLoop t={t} layers={layers} designStyle={designStyle} />;
}
