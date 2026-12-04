'use client';

import React from 'react';
import {
  BrassPin,
  CutoutTextWord,
  OutlinedStageText,
  PaperChicken,
  PaperTRex,
} from '@/components/motion/CutoutPrimitives';
import {
  StageLayersConfig,
  easeInOutCubic,
  easeOutCubic,
  lerp,
  paperBoilFrame,
  progressIn,
  springPop,
  squashStretch,
} from '@/lib/timeline';

export function Scene7ShadowMorph({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const lampOn = t >= 45.35;
  const flicker = t >= 45.35 && t < 45.6 ? (Math.floor(t * 25) % 2 === 0 ? 0.3 : 1) : 1;
  const strikeP = easeOutCubic(progressIn(t, 47.55, 48.05));
  const showFinalTitle = t >= 48.25;
  const morphP = easeInOutCubic(progressIn(t, 48.6, 49.65));

  const jawSnap = morphP > 0.45 ? 10 + Math.abs(Math.sin(t * 8.2)) * 20 : 0;

  return (
    <g>
      <rect width="1280" height="720" fill="#3B2918" />
      <rect x="0" y="540" width="1280" height="180" fill="#2A1C10" />

      {/* Lamp Volumetric Light Cone + Floating Dust Motes */}
      {lampOn && (
        <g opacity={flicker}>
          <polygon points="245,220 1280,10 1280,680 245,320" fill="url(#lamp-cone)" />
          {[
            [420, 260], [560, 220], [720, 310], [880, 190], [640, 380], [960, 340], [510, 340],
          ].map(([dx, dy], i) => (
            <circle
              key={i}
              cx={dx + Math.sin(t * 1.4 + i) * 18}
              cy={dy + Math.cos(t * 1.1 + i * 2) * 12}
              r={2.2 + (i % 2)}
              fill="#FFF7D6"
              opacity={0.45 + 0.35 * Math.sin(t * 3 + i)}
            />
          ))}
        </g>
      )}

      {/* Articulated Teal Desk Lamp */}
      <g transform="translate(155, 550)" filter="url(#paper-shadow)">
        <ellipse cx="0" cy="0" rx="75" ry="16" fill="#2B5B63" />
        <rect x="-14" y="-135" width="20" height="135" rx="6" fill="#36717B" transform="rotate(-14)" />
        <rect x="-42" y="-270" width="18" height="145" rx="6" fill="#36717B" transform="rotate(28)" />
        <g transform="translate(52, -295) rotate(22)">
          <path d="M -20 -28 L 42 -42 L 54 44 L -16 28 Z" fill="#2B5B63" stroke="#F5EFE3" strokeWidth="4" strokeLinejoin="round" />
          {lampOn && <ellipse cx="48" cy="1" rx="9" ry="28" fill="#FFF7C2" opacity={flicker} />}
        </g>
        <BrassPin cx={-2} cy={-12} r={5.5} visible={layers.brassPins} />
        <BrassPin cx={-32} cy={-132} r={5.5} visible={layers.brassPins} />
        <BrassPin cx={36} cy={-276} r={5.5} visible={layers.brassPins} />
      </g>

      {/* Wall Shadow (Chicken morphing smoothly into Roaring T-Rex!) */}
      {lampOn && (
        <g opacity={0.85 * flicker}>
          {morphP < 0.52 ? (
            <g
              opacity={1 - Math.max(0, (morphP - 0.35) / 0.17)}
              transform={`translate(885, 435) scale(${lerp(2.2, 1.55, morphP * 2)}, ${lerp(2.2, 1.85, morphP * 2)})`}
            >
              <PaperChicken
                x={0}
                y={0}
                scale={1}
                headTilt={Math.sin(t * 4) * 5}
                tailLag={Math.sin(t * 4 - 0.8) * 6}
                silhouetteOnly={true}
                silhouetteFill="#1D1209"
                showPins={false}
                showBorder={false}
              />
            </g>
          ) : null}
          {morphP >= 0.38 ? (
            <g
              opacity={Math.min(1, (morphP - 0.38) / 0.22)}
              transform={`translate(850, 410) scale(${lerp(1.25, 1.92, (morphP - 0.38) / 0.62)})`}
            >
              <PaperTRex
                x={0}
                y={0}
                scale={1}
                jawOpen={jawSnap}
                tailSway={Math.sin(t * 3.5) * 6}
                silhouetteOnly={true}
                silhouetteFill="#1D1209"
                showPins={false}
                showBorder={false}
              />
            </g>
          ) : null}
        </g>
      )}

      {/* Chicken standing in spotlight */}
      <PaperChicken
        x={445}
        y={465}
        scale={1.38}
        headTilt={Math.sin(t * 5) * 6}
        wingAngle={Math.sin(t * 6.5 - 0.5) * 8}
        tailLag={Math.sin(t * 5 - 1) * 7}
        blink={(t % 2.6) > 2.45}
        showPins={layers.brassPins}
        showBorder={layers.whiteCutoutBorder}
      />

      {/* KERABAT? -> strikethrough -> BURUNG = DINOSAURUS */}
      {!showFinalTitle && (
        <g>
          <CutoutTextWord
            text="KERABAT?"
            cx={870}
            cy={115}
            t={t}
            startTime={46.35}
            stagger={0.05}
            letterWidth={58}
            letterHeight={72}
            fontSize={46}
            seed={9}
            boil={boil}
          />
          {strikeP > 0 && (
            <line
              x1="590"
              y1="115"
              x2={lerp(590, 1150, strikeP)}
              y2="115"
              stroke="#E03E36"
              strokeWidth="13"
              strokeLinecap="round"
            />
          )}
        </g>
      )}

      {showFinalTitle && (
        <CutoutTextWord
          text="BURUNG = DINOSAURUS"
          cx={640}
          cy={102}
          t={t}
          startTime={48.3}
          stagger={0.03}
          letterWidth={50}
          letterHeight={64}
          fontSize={40}
          gap={5}
          seed={11}
          boil={boil}
        />
      )}
    </g>
  );
}

export function Scene8SpeciesJars({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const flockProgress = progressIn(t, 51.0, 51.78);
  const jarsPop = springPop(progressIn(t, 51.25, 51.95), 5.8, 13);

  const birdFillP = easeOutCubic(progressIn(t, 51.9, 53.75));
  const mammalFillP = easeOutCubic(progressIn(t, 53.3, 55.1));

  const birdCount = Math.round(birdFillP * 11) * 1000;
  const mammalCount = Math.round(mammalFillP * 68) * 100;

  const birdColors = ['#CE4A40', '#2E86AB', '#E8B238', '#578355', '#8C5E96', '#D97236'];
  const visibleBirds = Math.floor(birdFillP * 32);
  const visibleMammals = Math.floor(mammalFillP * 20);

  return (
    <g>
      <rect width="1280" height="720" fill="url(#parchment-bg)" />
      <rect width="1280" height="720" fill="url(#studio-spotlight)" />

      {/* Left Jar: SPESIES BURUNG */}
      <g transform={`translate(390, 415) scale(${jarsPop})`} filter="url(#paper-shadow)">
        <rect x="-135" y="-335" width="270" height="68" rx="4" fill="#FAF6EE" stroke="#2A241E" strokeWidth="4" />
        <text x="0" y="-288" textAnchor="middle" fill="#1F1914" fontSize="40" fontWeight="800" className="stage-font-mono">
          ±{birdCount.toLocaleString('id-ID')}
        </text>

        <rect x="-150" y="-210" width="300" height="430" rx="34" fill="#EAE2D0" fillOpacity={0.62} stroke="#F8F4EA" strokeWidth="8" />
        <rect x="-118" y="-248" width="236" height="40" rx="8" fill="#D5C8B0" stroke="#A6957A" strokeWidth="4" />
        <line x1="-112" y1="-232" x2="112" y2="-232" stroke="#99876B" strokeWidth="3" />

        {Array.from({ length: visibleBirds }).map((_, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const bx = -98 + col * 65 + (row % 2 === 0 ? 6 : -6);
          const by = 185 - row * 48;
          const rot = ((i * 19) % 24) - 12;
          return (
            <g key={i} transform={`translate(${bx}, ${by}) rotate(${rot})`}>
              <path
                d="M -18 8 Q -8 -16 14 -6 L 24 -8 L 16 4 Q 0 18 -18 8 Z"
                fill={birdColors[i % birdColors.length]}
              />
            </g>
          );
        })}

        <rect x="-126" y="-185" width="18" height="370" rx="9" fill="#FFFFFF" opacity={0.38} />
        <OutlinedStageText text="SPESIES BURUNG" x={0} y={272} fill="#1F1914" outline="#FAF6EE" outlineWidth={7} fontSize={32} />
      </g>

      {/* Right Jar: SPESIES MAMALIA */}
      <g transform={`translate(890, 415) scale(${jarsPop})`} filter="url(#paper-shadow)">
        <rect x="-135" y="-335" width="270" height="68" rx="4" fill="#FAF6EE" stroke="#2A241E" strokeWidth="4" />
        <text x="0" y="-288" textAnchor="middle" fill="#1F1914" fontSize="40" fontWeight="800" className="stage-font-mono">
          ±{mammalCount.toLocaleString('id-ID')}
        </text>

        <rect x="-150" y="-210" width="300" height="430" rx="34" fill="#EAE2D0" fillOpacity={0.62} stroke="#F8F4EA" strokeWidth="8" />
        <rect x="-118" y="-248" width="236" height="40" rx="8" fill="#D5C8B0" stroke="#A6957A" strokeWidth="4" />
        <line x1="-112" y1="-232" x2="112" y2="-232" stroke="#99876B" strokeWidth="3" />

        {Array.from({ length: visibleMammals }).map((_, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const mx = -98 + col * 65 + (row % 2 === 0 ? -5 : 5);
          const my = 185 - row * 48;
          const mammalPalette = ['#7D5E46', '#9E7F64', '#5A4A3D', '#B3987E'];
          return (
            <g key={i} transform={`translate(${mx}, ${my})`}>
              <ellipse cx="0" cy="4" rx="18" ry="11" fill={mammalPalette[i % 4]} />
              <circle cx="14" cy="-4" r="8" fill={mammalPalette[i % 4]} />
              <polygon points="10,-10 14,-20 18,-10" fill={mammalPalette[i % 4]} />
            </g>
          );
        })}

        <rect x="-126" y="-185" width="18" height="370" rx="9" fill="#FFFFFF" opacity={0.38} />
        <OutlinedStageText text="SPESIES MAMALIA" x={0} y={272} fill="#1F1914" outline="#FAF6EE" outlineWidth={7} fontSize={32} />
      </g>

      {/* 24-Bird Swooping Flock Wipe Transition */}
      {flockProgress > 0 && flockProgress < 1 && (
        <g transform={`translate(${lerp(1380, -520, flockProgress)}, 0)`}>
          {Array.from({ length: 24 }).map((_, i) => {
            const fy = 45 + (i * 39) % 630;
            const fx = (i * 73) % 520;
            const wingDip = Math.sin(t * 28 + i) * 18;
            return (
              <g key={i} transform={`translate(${fx}, ${fy}) scale(${0.75 + (i % 3) * 0.35})`}>
                <path d="M -50 0 Q -15 -30 22 -8 L 48 -12 L 26 8 Q -10 26 -50 0 Z" fill="#1D1712" />
                <path d={`M -10 -5 Q 10 ${-45 + wingDip} 32 -12`} fill="#1D1712" />
              </g>
            );
          })}
        </g>
      )}
      {!layers.paperGrain && null}
    </g>
  );
}

export function Scene9Kukuruyuk({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const tornFilter = layers.whiteCutoutBorder ? 'url(#torn-paper)' : undefined;

  const sunRise = easeOutCubic(progressIn(t, 56.0, 58.5));
  const hopP = progressIn(t, 56.2, 57.15);
  const hopArcY = hopP > 0 && hopP < 1 ? -Math.sin(hopP * Math.PI) * 155 : 0;
  const chickenX = lerp(470, 625, easeInOutCubic(hopP));
  const chickenY = lerp(215, 405, easeInOutCubic(hopP)) + hopArcY;

  // Squash & Stretch on flight takeoff & fence landing
  const jumpStretch =
    hopP > 0.05 && hopP < 0.85
      ? Math.sin(hopP * Math.PI) * 0.22
      : hopP >= 0.85 && hopP < 1
      ? -Math.sin(((hopP - 0.85) / 0.15) * Math.PI) * 0.25
      : 0;
  const { sx: chSx, sy: chSy } = squashStretch(jumpStretch);

  const punahFade = t < 57.3 ? 0 : t < 59.4 ? 1 : 1 - progressIn(t, 59.4, 59.9);
  const crowP = progressIn(t, 60.5, 63.2);
  const crowCycle = crowP > 0 && crowP < 1 ? Math.sin(crowP * Math.PI) : 0;
  const endCardP = easeOutCubic(progressIn(t, 63.6, 64.5));

  return (
    <g>
      <rect width="1280" height="720" fill="url(#parchment-bg)" />
      <rect width="1280" height="720" fill="url(#studio-spotlight)" />

      {/* Rising Paper Sun */}
      <g transform={`translate(1035, ${lerp(360, 260, sunRise)}) rotate(${(t - 56) * 12})`} filter="url(#paper-shadow-soft)">
        {Array.from({ length: 16 }).map((_, i) => (
          <polygon key={i} points="-18,-135 18,-135 0,-188" fill="#E8B238" transform={`rotate(${i * 22.5})`} />
        ))}
        <circle cx="0" cy="0" r="132" fill="#F2C344" stroke="#FAF6EE" strokeWidth="8" />
      </g>

      {/* Rolling Green Torn-Paper Hills */}
      <g filter={tornFilter}>
        <path
          d="M -20 470 Q 260 390 580 465 T 1300 435 L 1300 740 L -20 740 Z"
          fill="#709B4B"
          stroke="#F5EFE3"
          strokeWidth="6"
        />
        <path
          d="M -20 560 Q 380 510 780 555 T 1300 535 L 1300 740 L -20 740 Z"
          fill="#577E39"
          stroke="#F5EFE3"
          strokeWidth="5"
        />
      </g>

      {/* Red Wooden Barn on Left */}
      <g transform="translate(235, 390)" filter="url(#paper-shadow)">
        <polygon points="-205,-10 0,-165 205,-10 185,200 -185,200" fill="#9E312B" stroke="#F5EFE3" strokeWidth="7" strokeLinejoin="round" />
        {/* Barn Vertical Plank Lines */}
        {[-120, -60, 60, 120].map((px) => (
          <line key={px} x1={px} y1={-40} x2={px} y2={195} stroke="#7A211C" strokeWidth="2.5" opacity={0.45} />
        ))}
        <polyline points="-218,-2 0,-172 218,-2" fill="none" stroke="#FAF6EE" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="-56" y="40" width="112" height="160" fill="#822520" stroke="#FAF6EE" strokeWidth="6" />
        <line x1="-56" y1="40" x2="56" y2="200" stroke="#FAF6EE" strokeWidth="6" />
        <line x1="56" y1="40" x2="-56" y2="200" stroke="#FAF6EE" strokeWidth="6" />

        {/* Giant T-Rex Roaring Shadow on Barn Wall */}
        <g transform="translate(-15, 92) scale(0.94)" opacity={0.48 + crowCycle * 0.32}>
          <PaperTRex
            x={0}
            y={0}
            scale={1}
            jawOpen={8 + crowCycle * 28}
            tailSway={Math.sin(t * 4) * 5}
            silhouetteOnly={true}
            silhouetteFill="#2A0C0A"
            showPins={false}
            showBorder={false}
          />
        </g>
      </g>

      {/* Wooden Fence on Right */}
      <g transform="translate(880, 520)" filter="url(#paper-shadow)">
        <rect x="-320" y="-32" width="660" height="26" rx="3" fill="#8E5F34" stroke="#F5EFE3" strokeWidth="4" />
        <rect x="-320" y="32" width="660" height="26" rx="3" fill="#7D522B" stroke="#F5EFE3" strokeWidth="4" />
        {[-260, -140, -20, 100, 220, 340].map((px) => (
          <g key={px} transform={`translate(${px}, 0)`}>
            <polygon points="-22,-65 0,-85 22,-65 22,105 -22,105" fill="#9E6C3E" stroke="#F5EFE3" strokeWidth="4" />
          </g>
        ))}
      </g>

      {/* Chicken Perched on Fence */}
      <PaperChicken
        x={chickenX}
        y={chickenY}
        scale={1.26 * (1 + crowCycle * 0.08)}
        squashX={chSx}
        squashY={chSy}
        flipX={false}
        headTilt={-crowCycle * 34 + Math.sin(t * 6) * 4}
        wingAngle={-crowCycle * 30 + Math.sin(t * 8 - 0.5) * 7}
        tailLag={crowCycle * 18 + Math.sin(t * 6 - 1) * 6}
        combWobble={crowCycle * 14}
        beakOpen={crowCycle * 24}
        blink={(t % 2.9) > 2.75}
        showPins={layers.brassPins}
        showBorder={layers.whiteCutoutBorder}
      />

      {/* Crow Sound Wave Arcs */}
      {crowCycle > 0.2 && (
        <g transform="translate(712, 318)" stroke="#FAF6EE" strokeWidth="4" fill="none" strokeLinecap="round" opacity={crowCycle}>
          <path d="M 14 -16 Q 28 0 14 16" />
          <path d="M 30 -28 Q 52 0 30 28" />
        </g>
      )}

      {/* PUNAH Cutout Word */}
      {punahFade > 0.01 && (
        <g opacity={punahFade}>
          <CutoutTextWord
            text="PUNAH"
            cx={640}
            cy={135}
            t={t}
            startTime={57.35}
            stagger={0.07}
            letterWidth={66}
            letterHeight={82}
            fontSize={54}
            gap={8}
            seed={14}
            boil={boil}
          />
        </g>
      )}

      {/* KUKURUYUK! Cutout Word */}
      {t >= 60.5 && (
        <CutoutTextWord
          text="KUKURUYUK!"
          cx={885}
          cy={115}
          t={t}
          startTime={60.55}
          stagger={0.04}
          letterWidth={54}
          letterHeight={68}
          fontSize={44}
          gap={6}
          seed={19}
          boil={boil}
        />
      )}

      {/* Final End-Card Overlay (63.6 - 65.0) */}
      {endCardP > 0.01 && (
        <g opacity={endCardP}>
          <rect width="1280" height="720" fill="#1C150F" fillOpacity={0.8} />
          <CutoutTextWord
            text="AYAM ITU"
            cx={640}
            cy={205}
            t={t}
            startTime={63.65}
            stagger={0.04}
            letterWidth={58}
            letterHeight={72}
            fontSize={46}
            seed={21}
            boil={boil}
          />
          <CutoutTextWord
            text="DINOSAURUS?!"
            cx={640}
            cy={305}
            t={t}
            startTime={63.9}
            stagger={0.04}
            letterWidth={58}
            letterHeight={72}
            fontSize={46}
            seed={23}
            boil={boil}
          />
          <PaperChicken
            x={335}
            y={505}
            scale={1.25}
            headTilt={-12}
            beakOpen={14}
            showPins={layers.brassPins}
            showBorder={layers.whiteCutoutBorder}
          />
          <PaperTRex
            x={945}
            y={510}
            scale={1.15}
            flipX={true}
            jawOpen={22}
            silhouetteOnly={true}
            silhouetteFill="#0E0A07"
            showPins={false}
            showBorder={false}
          />
        </g>
      )}
    </g>
  );
}
