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
        x="-275"
        y="-38"
        width="550"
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
        fontSize={27}
        mono={true}
      />
      {!isCinematic && !isKurz && (
        <>
          <BrassPin cx={-245} cy={0} r={5.5} visible={showPins} />
          <BrassPin cx={245} cy={0} r={5.5} visible={showPins} />
        </>
      )}
    </g>
  );
}

function GreenDomeMadinah({
  cx,
  cy,
  scale = 1,
  glow = 0.65,
}: {
  cx: number;
  cy: number;
  scale?: number;
  glow?: number;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`} filter="url(#paper-shadow)">
      <circle cx="0" cy="-35" r="240" fill="url(#gold-aura)" opacity={glow} />
      {/* Tall Minaret Left */}
      <rect x="-185" y="-235" width="38" height="330" rx="8" fill="#FAF5E8" stroke="#D5C29D" strokeWidth="5" />
      <rect x="-193" y="-135" width="54" height="16" rx="5" fill="url(#gold-3d)" />
      <polygon points="-190,-235 -166,-295 -142,-235" fill="url(#gold-3d)" />
      <circle cx="-166" cy="-308" r="10" fill="#F2C344" />

      {/* Tall Minaret Right */}
      <rect x="147" y="-235" width="38" height="330" rx="8" fill="#FAF5E8" stroke="#D5C29D" strokeWidth="5" />
      <rect x="139" y="-135" width="54" height="16" rx="5" fill="url(#gold-3d)" />
      <polygon points="142,-235 166,-295 190,-235" fill="url(#gold-3d)" />
      <circle cx="166" cy="-308" r="10" fill="#F2C344" />

      {/* Qubbah Al-Khadra (Green Dome) */}
      <path
        d="M -125 20 L -125 -35 Q -125 -170 0 -215 Q 125 -170 125 -35 L 125 20 Z"
        fill="url(#emerald-jade)"
        stroke="#FAF6EE"
        strokeWidth="7"
      />
      <circle cx="0" cy="-236" r="16" fill="url(#gold-3d)" />

      {/* Arched Colonnade Base */}
      <rect x="-215" y="16" width="430" height="94" rx="14" fill="#FAF5E8" stroke="#D5C29D" strokeWidth="6" />
      {[-135, -45, 45, 135].map((ax, i) => (
        <path key={i} d={`M ${ax - 24} 110 L ${ax - 24} 62 Q ${ax} 36 ${ax + 24} 62 L ${ax + 24} 110 Z`} fill="#1F2937" />
      ))}
    </g>
  );
}

/* ============================================================================
 * SCENE 01 (2.8 - 13.0s): HOOK + CTA SHALAWAT (3 MULTI-BEAT DIORAMA SHOTS)
 * Beat 1A (2.8 - 6.8s): 1.400 Tahun Rindu — Madinah Malam & Tetes Air Mata Cahaya
 * Beat 1B (6.8 - 9.4s): Kubah Hijau Masjid Nabawi & "TAHUKAH KAMU ALASANNYA?"
 * Beat 1C (9.4 - 13.0s): CTA Interaktif: Tekan Like & Tulis Shalawat di Komentar
 * ============================================================================ */
function Scene1HookAndShalawatCta({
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

  // Beat 1A: 2.8 - 6.8s
  if (t < 6.8) {
    const localT = t - 2.8;
    const zoom = lerp(1.0, 1.08, easeInOutCubic(clamp01(localT / 4.0)));
    const bridgeP = easeOutCubic(progressIn(localT, 0.35, 1.8));
    const tearDropY = ((localT * 0.65) % 1) * 140;

    return (
      <g transform={`translate(540, 960) scale(${zoom}) translate(-540, -960)`}>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        {/* Starry Night Horizon */}
        <path d="M 0 1230 Q 540 1150 1080 1230 L 1080 1920 L 0 1920 Z" fill={s.groundFill} />
        <IslamicGeometricRosette cx={540} cy={900} radius={410} rotation={t * 5} color={s.gold} opacity={0.14} />

        {/* Left: Era Madinah 1.400+ Tahun Lalu (Crescent + Glowing Prayer Hands) */}
        <g transform="translate(260, 1020)" filter="url(#paper-shadow)">
          <circle cx="0" cy="-40" r="165" fill="url(#gold-aura)" opacity={0.62} />
          <path d="M 18 -145 A 65 65 0 1 0 72 -45 A 50 50 0 1 1 18 -145 Z" fill="#FDE047" />
          {/* Two upturned cupped hands silhouette */}
          <path d="M -85 45 C -70 95, -20 112, 0 92 C 20 112, 70 95, 85 45 C 58 62, 22 65, 0 48 C -22 65, -58 62, -85 45 Z" fill="#FAF6EE" stroke="#F2C344" strokeWidth="5" />
          {/* Glowing Golden Teardrop */}
          <g transform={`translate(0, ${-35 + tearDropY * 0.45})`} opacity={1 - tearDropY / 160}>
            <path d="M 0 -22 C 16 2, 16 22, 0 22 C -16 22, -16 2, 0 -22 Z" fill="#7DD3FC" stroke="#FAF6EE" strokeWidth="3" />
          </g>
          <text x="0" y="152" textAnchor="middle" fill="#FDE68A" fontSize="24" fontWeight="900" className="stage-font-mono">
            1.400+ TAHUN LALU
          </text>
        </g>

        {/* Golden Timeline Bridge Connecting Across Centuries -> Kamu Hari Ini */}
        <path
          d="M 350 960 Q 540 730 765 960"
          fill="none"
          stroke={s.gold}
          strokeWidth="9"
          strokeDasharray="22 14"
          strokeDashoffset={-t * 130}
          opacity={bridgeP}
        />

        {/* Right: Modern Person Silhouette Today */}
        <g transform="translate(800, 1030)" filter="url(#paper-shadow)">
          <circle cx="0" cy="-35" r="145" fill="url(#gold-aura)" opacity={0.38} />
          <circle cx="0" cy="-75" r="46" fill="#BAE6FD" stroke="#FAF6EE" strokeWidth="6" />
          <path d="M -78 100 Q -78 -18 0 -18 Q 78 -18 78 100 Z" fill="#0284C7" stroke="#FAF6EE" strokeWidth="6" />
          {/* Warm heart beating inside chest */}
          <path
            d="M 0 58 C -24 40, -30 22, -18 12 C -8 4, 0 14, 0 22 C 0 14, 8 4, 18 12 C 30 22, 24 40, 0 58 Z"
            fill="#F43F5E"
            transform={`scale(${1 + Math.sin(t * 6) * 0.08})`}
          />
          <text x="0" y="152" textAnchor="middle" fill="#BAE6FD" fontSize="24" fontWeight="900" className="stage-font-mono">
            KAMU HARI INI
          </text>
        </g>

        <CutoutTextWord
          text="TIDAK KENAL KAMU?"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.06}
          stagger={0.025}
          letterWidth={52}
          letterHeight={68}
          fontSize={40}
          gap={5}
          seed={3}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="BELIAU MENANGIS MENDOAKANMU"
          y={1488}
          scale={springPop(progressIn(localT, 0.55, 1.15), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={18} color={s.gold} />
      </g>
    );
  }

  // Beat 1B: 6.8 - 9.4s (Masjid Nabawi + Dramatic Question Mark Punch-Zoom)
  if (t < 9.4) {
    const localT = t - 6.8;
    const punchZoom = easeOutCubic(progressIn(localT, 0.9, 1.9));
    const camScale = lerp(1.0, 1.14, punchZoom);
    const qPop = springPop(progressIn(localT, 0.65, 1.35), 5.8, 13.5);

    return (
      <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        <GreenDomeMadinah cx={540} cy={1075} scale={1.08} glow={0.78} />

        {/* Glowing Question Emblem */}
        <g transform={`translate(540, 620) scale(${qPop})`} filter="url(#paper-shadow)">
          <circle cx="0" cy="0" r="88" fill="#1E293B" stroke="#F2C344" strokeWidth="7" />
          <text x="0" y="34" textAnchor="middle" fill="#FDE047" fontSize="108" fontWeight="900">
            ?
          </text>
        </g>

        <CutoutTextWord
          text="NABI MUHAMMAD ﷺ"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.025}
          letterWidth={54}
          letterHeight={70}
          fontSize={42}
          gap={5}
          seed={7}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="TAHUKAH KAMU ALASANNYA?"
          y={1488}
          scale={springPop(progressIn(localT, 0.45, 1.05), 5.6, 13)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={18} color={s.gold} />
      </g>
    );
  }

  // Beat 1C: 9.4 - 13.0s (Interactive CTA: Tekan Like & Tulis Shalawat di Komentar)
  const localT = t - 9.4;
  const cardPop = springPop(progressIn(localT, 0.0, 0.5), 5.6, 13.5);
  const likeBeat = progressIn(localT, 0.65, 1.35);
  const likeSquash =
    likeBeat > 0.25 && likeBeat < 0.85 ? Math.sin(((likeBeat - 0.25) / 0.6) * Math.PI) * 0.28 : 0;
  const { sx: lkSx, sy: lkSy } = squashStretch(likeSquash);
  const fullShalawat = "Allahumma Sholli 'ala Muhammad";
  const typedLen = Math.min(fullShalawat.length, Math.floor(progressIn(localT, 0.2, 1.9) * (fullShalawat.length + 1)));
  const typedText = fullShalawat.slice(0, typedLen);

  return (
    <g>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      <g opacity={0.35}>
        <GreenDomeMadinah cx={540} cy={1210} scale={0.9} glow={0.65} />
      </g>

      <CutoutTextWord
        text="CINTA RASULULLAH ﷺ"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.04}
        stagger={0.022}
        letterWidth={48}
        letterHeight={64}
        fontSize={36}
        gap={4}
        seed={11}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      {/* Interactive CTA Card */}
      <g transform={`translate(540, 815) scale(${cardPop})`} filter="url(#paper-shadow)">
        <rect
          x="-405"
          y="-220"
          width="810"
          height="425"
          rx="34"
          fill={s.isCinematic ? '#111827' : s.isKurz ? '#172554' : '#FAF5E8'}
          stroke={s.gold}
          strokeWidth="6"
        />

        {/* Comment Box Typing Shalawat */}
        <g transform="translate(-355, -135)">
          <rect
            x="0"
            y="0"
            width="710"
            height="112"
            rx="24"
            fill={s.isManuscript ? '#EFE3C8' : '#0B1324'}
            stroke={s.isManuscript ? '#8C6D46' : '#334155'}
            strokeWidth="3.5"
          />
          <text x="28" y="66" fill={s.isManuscript ? '#1F1914' : '#FAF6EE'} fontSize="29" fontWeight="800">
            {typedText || 'Tulis shalawat...'}
            {Math.floor(t * 3) % 2 === 0 ? '|' : ''}
          </text>
          <rect x="548" y="20" width="142" height="72" rx="18" fill="#10B981" />
          <text x="619" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="25" fontWeight="900">
            KIRIM
          </text>
        </g>

        {/* Like Heart Button Burst */}
        <g transform={`translate(-165, 84) scale(${lkSx}, ${lkSy})`}>
          <circle cx="0" cy="0" r="78" fill={likeBeat > 0.2 ? '#EF4444' : '#334155'} stroke="#FAF6EE" strokeWidth="6" />
          <path
            d="M 0 34 C -40 8, -48 -18, -30 -34 C -16 -46, 0 -32, 0 -18 C 0 -32, 16 -46, 30 -34 C 48 -18, 40 8, 0 34 Z"
            fill="#FAF6EE"
          />
          {likeBeat > 0.25 &&
            Array.from({ length: 8 }).map((_, idx) => {
              const ang = (idx * 45 * Math.PI) / 180;
              const dist = lerp(70, 128, easeOutCubic(likeBeat));
              return <circle key={idx} cx={Math.cos(ang) * dist} cy={Math.sin(ang) * dist} r={lerp(9, 2, likeBeat)} fill="#FDE047" />;
            })}
        </g>

        {/* Arabic Calligraphy Shalawat Seal */}
        <g transform="translate(155, 84)">
          <rect x="-165" y="-64" width="330" height="128" rx="20" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="5" />
          <text x="0" y="-6" textAnchor="middle" fill="#1F1914" fontSize="34" fontWeight="900">
            ﷺ SHALAWAT
          </text>
          <text x="0" y="34" textAnchor="middle" fill="#78350F" fontSize="22" fontWeight="900" className="stage-font-mono">
            TEKAN LIKE & KOMEN
          </text>
        </g>
      </g>

      <StampBadge
        text="TULIS SHALAWAT DI KOMENTAR!"
        y={1488}
        scale={springPop(progressIn(localT, 0.75, 1.35), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={18} color="#FDE047" />
    </g>
  );
}

/* ============================================================================
 * SCENE 02 (13.0 - 21.0s): KISAH HR. MUSLIM NO. 202 — DOA & TANGIS NABI SAW
 * Beat 2A (13.0 - 16.8s): Membaca Ayat Tentang Umat Para Nabi di Malam Sunyi
 * Beat 2B (16.8 - 21.0s): Mengangkat Tangan & Menangis: "Allahumma Ummati!"
 * ============================================================================ */
function Scene2ProphetPrayerAndTears({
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

  if (t < 16.8) {
    const localT = t - 13.0;
    const bookPop = springPop(progressIn(localT, 0, 0.65), 5.4, 13);
    const lanternSway = Math.sin(t * 2.4) * 4;

    return (
      <g>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        <rect x="0" y="1245" width="1080" height="675" fill={s.groundFill} />
        <rect x="0" y="1245" width="1080" height="18" fill={s.groundEdge} />

        {/* Swaying Night Lantern */}
        <g transform={`translate(830, 480) rotate(${lanternSway})`}>
          <line x1="0" y1="-120" x2="0" y2="85" stroke="#F2C344" strokeWidth="5" />
          <circle cx="0" cy="140" r="105" fill="url(#gold-aura)" opacity={0.62} />
          <polygon points="-28,85 28,85 40,148 -40,148" fill="#FDE047" stroke="#F2C344" strokeWidth="5" />
          <polygon points="-34,148 34,148 18,174 -18,174" fill="#B45309" />
        </g>

        {/* Open Mushaf & Hadith Scroll */}
        <g transform={`translate(540, 1020) scale(${bookPop})`} filter="url(#paper-shadow)">
          <circle cx="0" cy="-35" r="280" fill="url(#gold-aura)" opacity={0.48} />
          <polygon points="-200,165 -55,45 18,74 -135,205" fill="#7D4C29" stroke="#FAF6EE" strokeWidth="4" />
          <polygon points="200,165 55,45 -18,74 135,205" fill="#9A6339" stroke="#FAF6EE" strokeWidth="4" />
          <path d="M -310 -125 Q -155 -160 0 -115 L 0 112 Q -155 78 -310 108 Z" fill="#FAF5E8" stroke="#D5C29D" strokeWidth="6" />
          <path d="M 310 -125 Q 155 -160 0 -115 L 0 112 Q 155 78 310 108 Z" fill="#F3E9D2" stroke="#D5C29D" strokeWidth="6" />
          {[-60, -16, 28].map((ly, i) => (
            <g key={i}>
              <line x1="-255" y1={ly} x2="-42" y2={ly} stroke="#8C6D46" strokeWidth="10" strokeLinecap="round" />
              <line x1="42" y1={ly} x2="255" y2={ly} stroke="#8C6D46" strokeWidth="10" strokeLinecap="round" />
            </g>
          ))}
        </g>

        <CutoutTextWord
          text="SUATU MALAM"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.025}
          letterWidth={58}
          letterHeight={74}
          fontSize={44}
          gap={5}
          seed={14}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="RASULULLAH MEMBACA AYAT AL-QUR'AN"
          y={1488}
          scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={16} color={s.gold} />
      </g>
    );
  }

  // Beat 2B: 16.8 - 21.0s (Uplifted Hands + Tears + "ALLAHUMMA UMMATI, UMMATI!")
  const localT = t - 16.8;
  const handsLift = easeOutCubic(progressIn(localT, 0, 0.85));
  const camScale = lerp(1.0, 1.09, easeInOutCubic(clamp01(localT / 4.2)));
  const tearCycle = (localT * 0.8) % 1;

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      <IslamicGeometricRosette cx={540} cy={920} radius={390} rotation={-t * 4} color={s.gold} opacity={0.14} />

      {/* Radiant Prayer Hands */}
      <g transform={`translate(540, ${lerp(1090, 990, handsLift)})`} filter="url(#paper-shadow)">
        <circle cx="0" cy="-60" r="290" fill="url(#gold-aura)" opacity={0.68} />
        <path
          d="M -185 15 C -150 115, -45 145, 0 110 C 45 145, 150 115, 185 15 C 125 48, 48 56, 0 22 C -48 56, -125 48, -185 15 Z"
          fill="#FAF6EE"
          stroke="#F2C344"
          strokeWidth="8"
        />
        {/* Falling Glowing Tears */}
        {[-65, 65].map((tx, i) => {
          const cy = lerp(-120, 40, (tearCycle + i * 0.45) % 1);
          return (
            <path
              key={i}
              d={`M ${tx} ${cy - 20} C ${tx + 14} ${cy + 2}, ${tx + 14} ${cy + 20}, ${tx} ${cy + 20} C ${tx - 14} ${cy + 20}, ${tx - 14} ${cy + 2}, ${tx} ${cy - 20} Z`}
              fill="#7DD3FC"
              stroke="#FAF6EE"
              strokeWidth="3"
            />
          );
        })}

        {/* Floating Golden Dua Callout */}
        <g transform={`translate(0, -195) scale(${springPop(progressIn(localT, 0.3, 1.0), 5.6, 13)})`}>
          <rect x="-320" y="-56" width="640" height="112" rx="56" fill="#0F172A" stroke="#F2C344" strokeWidth="5" />
          <text x="0" y="-4" textAnchor="middle" fill="#FDE68A" fontSize="34" fontWeight="900">
            {'“ALLAHUMMA UMMATI, UMMATI!”'}
          </text>
          <text x="0" y="34" textAnchor="middle" fill="#BAE6FD" fontSize="22" fontWeight="700" className="stage-font-mono">
            YA ALLAH, SELAMATKAN UMATKU!
          </text>
        </g>
      </g>

      <CutoutTextWord
        text="UMATKU! UMATKU!"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.025}
        letterWidth={54}
        letterHeight={70}
        fontSize={42}
        gap={5}
        seed={18}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="BELIAU MENGKHATIRKAN KITA SEMUA"
        y={1488}
        scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
        designStyle={designStyle}
        showPins={layers.brassPins}
      />
      <FloatingDustMotes t={t} count={20} color="#7DD3FC" />
    </g>
  );
}

/* ============================================================================
 * SCENE 03 (21.0 - 29.0s): JIBRIL TURUN & JANJI ALLAH (HR. MUSLIM NO. 202)
 * Beat 3A (21.0 - 24.8s): Pilar Cahaya Langit — Malaikat Jibril Diutus Allah
 * Beat 3B (24.8 - 29.0s): Janji Agung Allah: "Kami Membuatmu Ridha pada Umatmu"
 * ============================================================================ */
function Scene3DivinePromise({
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

  if (t < 24.8) {
    const localT = t - 21.0;
    const beamExpand = easeOutCubic(progressIn(localT, 0.0, 1.1));

    return (
      <g>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        {/* Descending Column of Celestial Light */}
        <polygon
          points={`${540 - 110 * beamExpand},0 ${540 + 110 * beamExpand},0 ${540 + 320 * beamExpand},1260 ${540 - 320 * beamExpand},1260`}
          fill="url(#gold-aura)"
          opacity={0.75}
        />

        <GreenDomeMadinah cx={540} cy={1135} scale={0.95} glow={0.8} />

        {/* Radiant Celestial Wing Motif */}
        <g transform={`translate(540, 650) scale(${beamExpand})`} filter="url(#paper-shadow)">
          <circle cx="0" cy="0" r="145" fill="url(#gold-aura)" opacity={0.75} />
          <path d="M 0 15 Q -150 -85 -220 -25 Q -155 45 0 45 Z" fill="#FAF6EE" stroke="#F2C344" strokeWidth="5" />
          <path d="M 0 15 Q 150 -85 220 -25 Q 155 45 0 45 Z" fill="#FAF6EE" stroke="#F2C344" strokeWidth="5" />
          <circle cx="0" cy="0" r="34" fill="url(#gold-3d)" stroke="#FAF6EE" strokeWidth="5" />
        </g>

        <CutoutTextWord
          text="UTUSAN LANGIT"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.025}
          letterWidth={56}
          letterHeight={72}
          fontSize={44}
          gap={5}
          seed={22}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="ALLAH MENGUTUS MALAIKAT JIBRIL"
          y={1488}
          scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={20} color="#FDE047" />
      </g>
    );
  }

  // Beat 3B: 24.8 - 29.0s (Golden Promise Scroll)
  const localT = t - 24.8;
  const scrollPop = springPop(progressIn(localT, 0, 0.65), 5.4, 13);
  const camScale = lerp(1.0, 1.08, easeInOutCubic(clamp01(localT / 4.2)));

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      <IslamicGeometricRosette cx={540} cy={930} radius={410} rotation={t * 6} color={s.gold} opacity={0.18} />

      {/* Golden Promise Decree */}
      <g transform={`translate(540, 930) scale(${scrollPop})`} filter="url(#paper-shadow)">
        <circle cx="0" cy="0" r="320" fill="url(#gold-aura)" opacity={0.62} />
        <rect x="-360" y="-190" width="720" height="380" rx="28" fill="#FAF5E8" stroke="url(#gold-3d)" strokeWidth="10" />
        <rect x="-390" y="-218" width="780" height="44" rx="22" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="4" />
        <rect x="-390" y="174" width="780" height="44" rx="22" fill="url(#brass-metal)" stroke="#FAF6EE" strokeWidth="4" />

        <text x="0" y="-82" textAnchor="middle" fill="#9A3412" fontSize="24" fontWeight="900" className="stage-font-mono">
          JANJI ALLAH KEPADA RASULULLAH ﷺ
        </text>
        <text x="0" y="-12" textAnchor="middle" fill="#1F1914" fontSize="37" fontWeight="900">
          {'“KAMI AKAN MEMBUATMU RIDHA'}
        </text>
        <text x="0" y="42" textAnchor="middle" fill="#1F1914" fontSize="37" fontWeight="900">
          {'TERHADAP UMATMU,”'}
        </text>
        <text x="0" y="108" textAnchor="middle" fill="#0F766E" fontSize="30" fontWeight="900">
          DAN TIDAK AKAN MENGECEWAKANMU.
        </text>
      </g>

      <CutoutTextWord
        text="JANJI ALLAH"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.025}
        letterWidth={60}
        letterHeight={76}
        fontSize={46}
        gap={6}
        seed={26}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="HR. MUSLIM NO. 202 • SHAHIH"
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
 * SCENE 04 (29.0 - 36.8s): BALASAN CINTA KITA — SUNNAH & SHALAWAT
 * Beat 4A (29.0 - 32.8s): Hidupkan Sunnah Beliau (Al-Qur'an & Tasbih)
 * Beat 4B (32.8 - 36.8s): Gelombang Shalawat Mengalir Sampai ke Madinah
 * ============================================================================ */
function Scene4LoveInReturn({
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
    const pop = springPop(progressIn(localT, 0, 0.6), 5.4, 13);

    return (
      <g>
        <rect width="1080" height="1920" fill={s.bgUrl} />
        {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
        {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

        <rect x="0" y="1235" width="1080" height="685" fill={s.groundFill} />
        <rect x="0" y="1235" width="1080" height="18" fill={s.groundEdge} />

        {/* Tasbih Beads + Heart Emblem */}
        <g transform={`translate(540, 960) scale(${pop})`} filter="url(#paper-shadow)">
          <circle cx="0" cy="0" r="260" fill="url(#gold-aura)" opacity={0.5} />
          {/* Circular Wooden Tasbih */}
          {Array.from({ length: 18 }).map((_, i) => {
            const ang = (i * Math.PI * 2) / 18 + t * 0.35;
            const bx = Math.cos(ang) * 195;
            const by = Math.sin(ang) * 195;
            return (
              <circle
                key={i}
                cx={bx}
                cy={by}
                r={i === 0 ? 22 : 16}
                fill={i === 0 ? 'url(#gold-3d)' : '#9A6339'}
                stroke="#FAF6EE"
                strokeWidth="4"
              />
            );
          })}
          {/* Center Glowing Heart */}
          <path
            d="M 0 92 C -102 26, -124 -44, -78 -86 C -42 -118, 0 -80, 0 -46 C 0 -80, 42 -118, 78 -86 C 124 -44, 102 26, 0 92 Z"
            fill="url(#emerald-jade)"
            stroke="#FAF6EE"
            strokeWidth="8"
          />
          <text x="0" y="8" textAnchor="middle" fill="#FAF6EE" fontSize="34" fontWeight="900">
            SUNNAH
          </text>
        </g>

        <CutoutTextWord
          text="BALAS CINTANYA"
          cx={540}
          cy={275}
          t={localT}
          startTime={0.05}
          stagger={0.025}
          letterWidth={54}
          letterHeight={70}
          fontSize={42}
          gap={5}
          seed={30}
          boil={boil}
          highlightColors={s.textHighlight}
        />

        <StampBadge
          text="IKUTI SUNNAH & PERBANYAK SHALAWAT"
          y={1488}
          scale={springPop(progressIn(localT, 0.35, 0.95), 5.4, 12.5)}
          designStyle={designStyle}
          showPins={layers.brassPins}
        />
        <FloatingDustMotes t={t} count={16} color={s.gold} />
      </g>
    );
  }

  // Beat 4B: 32.8 - 36.8s (Shalawat Golden Light Traveling to Madinah)
  const localT = t - 32.8;
  const camScale = lerp(1.0, 1.07, easeInOutCubic(clamp01(localT / 4.0)));

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      <GreenDomeMadinah cx={760} cy={920} scale={0.78} glow={0.78} />

      {/* Left: Believer's Hands Sending Shalawat Beams */}
      <g transform="translate(230, 1140)" filter="url(#paper-shadow)">
        <path
          d="M -95 10 C -75 70, -25 90, 0 68 C 25 90, 75 70, 95 10 C 65 30, 25 34, 0 14 C -25 34, -65 30, -95 10 Z"
          fill="#FAF6EE"
          stroke="#F2C344"
          strokeWidth="6"
        />
      </g>

      {/* Flowing Golden Orbs of Shalawat */}
      <path d="M 240 1070 Q 480 860 740 880" fill="none" stroke="#F2C344" strokeWidth="8" strokeDasharray="18 12" strokeDashoffset={-t * 140} />
      {[0, 1, 2].map((i) => {
        const p = (t * 0.8 + i * 0.33) % 1;
        const bx = lerp(240, 740, p);
        const by = lerp(1070, 880, p) - Math.sin(p * Math.PI) * 115;
        return (
          <g key={i} transform={`translate(${bx}, ${by})`}>
            <circle cx="0" cy="0" r="18" fill="#FDE047" />
            <circle cx="0" cy="0" r="30" fill="none" stroke="#FDE047" strokeWidth="3" opacity={0.55} />
          </g>
        );
      })}

      <CutoutTextWord
        text="SHALAWAT SAMPAI"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.025}
        letterWidth={52}
        letterHeight={68}
        fontSize={40}
        gap={5}
        seed={34}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="SETIAP SHALAWATMU DISAMPAIKAN"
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
  const loopOut = easeInCubic(progressIn(localT, 4.9, 6.2));
  const camScale = lerp(1.0, 1.12, loopOut);

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill={s.bgUrl} />
      {s.isCinematic && <rect width="1080" height="1920" fill="url(#style-cinematic-glow)" />}
      {s.isKurz && <rect width="1080" height="1920" fill="url(#style-kurzgesagt-glow)" />}

      <IslamicGeometricRosette cx={540} cy={940} radius={430} rotation={t * 6} color={s.gold} opacity={0.18} />

      <g transform={`translate(540, 1040) scale(${pop})`}>
        <GreenDomeMadinah cx={0} cy={0} scale={1.06} glow={0.85} />
      </g>

      <CutoutTextWord
        text="MULIAKAN SHALAWAT"
        cx={540}
        cy={275}
        t={localT}
        startTime={0.05}
        stagger={0.024}
        letterWidth={50}
        letterHeight={66}
        fontSize={38}
        gap={4}
        seed={38}
        boil={boil}
        highlightColors={s.textHighlight}
      />

      <StampBadge
        text="ALLAHUMMA SHOLLI ‘ALA MUHAMMAD"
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
export function TangisanRasulullahScenes({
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

  if (t < (scenes[2]?.start ?? 13.0)) {
    return <Scene1HookAndShalawatCta t={t} layers={layers} designStyle={designStyle} />;
  }
  if (t < (scenes[3]?.start ?? 21.0)) {
    return <Scene2ProphetPrayerAndTears t={t} layers={layers} designStyle={designStyle} />;
  }
  if (t < (scenes[4]?.start ?? 29.0)) {
    return <Scene3DivinePromise t={t} layers={layers} designStyle={designStyle} />;
  }
  if (t < (scenes[5]?.start ?? 36.8)) {
    return <Scene4LoveInReturn t={t} layers={layers} designStyle={designStyle} />;
  }
  return <Scene5ClosingLoop t={t} layers={layers} designStyle={designStyle} />;
}
