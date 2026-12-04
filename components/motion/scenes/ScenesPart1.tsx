'use client';

import React from 'react';
import {
  CutoutTextWord,
  OutlinedStageText,
  PaperChicken,
  PaperTRex,
  PaperTriceratops,
} from '@/components/motion/CutoutPrimitives';
import {
  StageLayersConfig,
  easeInCubic,
  easeInOutCubic,
  easeOutCubic,
  lerp,
  paperBoilFrame,
  progressIn,
  springPop,
  squashStretch,
} from '@/lib/timeline';

export function Scene1Dinner({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const arrowP = easeOutCubic(progressIn(t, 2.0, 2.7));

  // Chicken hop-in with anticipation + squash & stretch landing
  const chickenIn = progressIn(t, 2.85, 3.55);
  const chickenScale = springPop(chickenIn, 5.2, 12);
  const landingBounce =
    chickenIn > 0.35 && chickenIn < 0.95
      ? -Math.sin(((chickenIn - 0.35) / 0.6) * Math.PI) * 0.24
      : 0;
  const { sx: chSx, sy: chSy } = squashStretch(landingBounce);

  // Secondary motion: head, wing, tail, comb each lag slightly in phase
  const headTilt = Math.sin(t * 5.0) * 8;
  const wingAngle = Math.sin(t * 7.2 - 0.7) * 11;
  const tailLag = Math.sin(t * 5.0 - 1.1) * 9;
  const combWobble = Math.sin(t * 5.0 - 0.4) * 7;
  const isBlinking = (t % 2.4) > 2.25;

  // Drumstick spring entrance
  const drumP = progressIn(t, 0.2, 0.85);
  const drumBounce = springPop(drumP, 5.5, 13);

  // Ticking clock hand with subtle mechanical overshoot per second
  const secFrac = t - Math.floor(t);
  const tickSpring = springPop(Math.min(1, secFrac * 6), 7, 16);
  const clockSecAngle = (Math.floor(t) - 1 + tickSpring) * 6 + 36;

  return (
    <g>
      <rect width="1280" height="720" fill="url(#parchment-bg)" />
      <rect width="1280" height="720" fill="url(#studio-spotlight)" />

      {/* Subtle wall wainscoting line */}
      <rect x="0" y="388" width="1280" height="40" fill="#CEBA95" />
      <line x1="0" y1="388" x2="1280" y2="388" stroke="#B59F78" strokeWidth="3" />

      {/* Window top-left with sky & drifting cloud */}
      <g transform="translate(22, 16)" filter="url(#paper-shadow-soft)">
        <rect x="0" y="0" width="212" height="226" fill="#F5EFE3" rx="3" />
        <rect x="14" y="14" width="87" height="93" fill="#B2D4DA" />
        <rect x="111" y="14" width="87" height="93" fill="#B2D4DA" />
        <rect x="14" y="119" width="87" height="93" fill="#B2D4DA" />
        <rect x="111" y="119" width="87" height="93" fill="#B2D4DA" />
        <ellipse cx={58 + t * 3} cy={52} rx="24" ry="11" fill="#FAF6EE" opacity={0.85} />
        <ellipse cx={155 + t * 2} cy={74} rx="22" ry="9" fill="#FAF6EE" opacity={0.75} />
        <rect x="-12" y="218" width="236" height="18" fill="#E8DEC8" rx="2" />
      </g>

      {/* Wall Clock top-right */}
      <g transform="translate(1070, 96)" filter="url(#paper-shadow-soft)">
        <circle cx="0" cy="0" r="88" fill="#3B3530" />
        <circle cx="0" cy="0" r="74" fill="#F6F1E6" />
        {Array.from({ length: 12 }).map((_, idx) => {
          const a = (idx * 30 * Math.PI) / 180;
          return (
            <line
              key={idx}
              x1={Math.sin(a) * 56}
              y1={-Math.cos(a) * 56}
              x2={Math.sin(a) * 66}
              y2={-Math.cos(a) * 66}
              stroke="#3B3530"
              strokeWidth={idx % 3 === 0 ? 4 : 2}
              strokeLinecap="round"
            />
          );
        })}
        <line x1="0" y1="0" x2="-28" y2="-22" stroke="#3B3530" strokeWidth="5" strokeLinecap="round" />
        <line x1="0" y1="0" x2="36" y2="-38" stroke="#3B3530" strokeWidth="3.5" strokeLinecap="round" />
        <g transform={`rotate(${clockSecAngle})`}>
          <line x1="0" y1="14" x2="0" y2="-60" stroke="#CE3D33" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <circle cx="0" cy="0" r="5" fill="#CE3D33" />
      </g>

      {/* Red Gingham Tablecloth */}
      <g transform="translate(0, 428)">
        <rect x="0" y="0" width="1280" height="292" fill="url(#gingham-red)" />
        <rect x="0" y="0" width="1280" height="9" fill="#E6DAC2" opacity={0.85} />
      </g>

      {/* Orange Juice Glass */}
      <g transform="translate(92, 412)" filter="url(#paper-shadow)">
        <polygon points="-38,-68 38,-68 28,95 -28,95" fill="#DCE9EB" fillOpacity="0.65" stroke="#F5EFE3" strokeWidth="5" />
        <polygon points="-31,-18 31,-18 24,86 -24,86" fill="#E69A28" />
        <ellipse cx="0" cy="-18" rx="31" ry="6" fill="#F2B84B" />
        <line x1="-18" y1="-50" x2="-13" y2="75" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity={0.45} />
      </g>

      {/* Fork (left of plate) */}
      <g transform="translate(222, 525)" filter="url(#paper-shadow)">
        <rect x="-8" y="10" width="16" height="145" rx="7" fill="#D5D7D9" stroke="#F5EFE3" strokeWidth="4" />
        <path
          d="M -22 -75 L -22 -12 C -22 8, 22 8, 22 -12 L 22 -75 L 14 -75 L 14 -24 L 6 -24 L 6 -75 L -4 -75 L -4 -24 L -14 -24 L -14 -75 Z"
          fill="#D5D7D9"
          stroke="#F5EFE3"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>

      {/* Dinner Knife (right of plate) */}
      <g transform="translate(825, 535)" filter="url(#paper-shadow)">
        <rect x="-8" y="18" width="16" height="132" rx="6" fill="#8C5832" stroke="#F5EFE3" strokeWidth="4" />
        <path d="M -9 22 L -9 -85 C 12 -72, 14 -22, 10 22 Z" fill="#D5D7D9" stroke="#F5EFE3" strokeWidth="4" strokeLinejoin="round" />
      </g>

      {/* White Oval Plate */}
      <g transform="translate(524, 565)" filter="url(#paper-shadow)">
        <ellipse cx="0" cy="0" rx="260" ry="118" fill="#FAF6EE" stroke="#E5DEC9" strokeWidth="4" />
        <ellipse cx="0" cy="4" rx="195" ry="78" fill="#EFE8D7" stroke="#DFD6C0" strokeWidth="2" />
      </g>

      {/* Crispy Fried Chicken Drumstick */}
      <g transform={`translate(524, 540) scale(${drumBounce})`} filter="url(#paper-shadow)">
        {layers.whiteCutoutBorder && (
          <path
            d="M -145 -8 C -155 -55, -80 -95, 5 -72 C 45 -60, 75 -32, 118 -24 L 152 -32 C 170 -36, 178 -14, 164 -4 C 176 8, 168 28, 148 22 L 114 14 C 72 24, 30 56, -35 58 C -105 60, -138 30, -145 -8 Z"
            fill="#F5EFE3"
            stroke="#F5EFE3"
            strokeWidth="12"
            strokeLinejoin="round"
          />
        )}
        <path
          d="M 88 -12 L 148 -24 C 164 -28, 172 -10, 158 -2 C 170 6, 162 24, 146 18 L 88 8 Z"
          fill="#EDE3CF"
        />
        <path
          d="M -140 -8 C -148 -52, -78 -90, 6 -66 C 46 -54, 72 -26, 98 -16 C 102 -2, 100 14, 92 20 C 56 32, 24 54, -36 54 C -102 54, -134 26, -140 -8 Z"
          fill="#C67B35"
        />
        <path
          d="M -126 -10 C -115 -42, -55 -66, 0 -48 C 30 -38, 52 -16, 76 -12 C 48 18, 12 36, -42 36 C -92 36, -118 14, -126 -10 Z"
          fill="#DB9246"
        />
        {[
          [-75, -18, 10],
          [-45, -34, 8],
          [-22, -8, 12],
          [-58, 12, 9],
          [12, -20, 7],
          [-95, 6, 7],
          [32, 2, 8],
          [-10, 22, 6],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#9D531B" opacity={0.68} />
        ))}
      </g>

      {/* Magazine Cutout Title: DINOSAURUS? */}
      <CutoutTextWord
        text="DINOSAURUS?"
        cx={620}
        cy={124}
        t={t}
        startTime={0.95}
        stagger={0.055}
        letterWidth={62}
        letterHeight={78}
        fontSize={52}
        gap={7}
        seed={2}
        boil={boil}
      />

      {/* Hand-drawn Curved Red Arrow */}
      {arrowP > 0 && (
        <g filter="url(#paper-shadow-soft)">
          <path
            d="M 410 180 C 350 265, 365 375, 425 448"
            fill="none"
            stroke="#C93B32"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="340"
            strokeDashoffset={340 * (1 - arrowP)}
          />
          {arrowP > 0.8 && (
            <path
              d="M 398 432 L 428 452 L 438 416"
              fill="none"
              stroke="#C93B32"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </g>
      )}

      {/* Paper Chicken hopping onto table with secondary motion */}
      {chickenScale > 0.01 && (
        <PaperChicken
          x={945}
          y={410}
          scale={1.52 * chickenScale}
          squashX={chSx}
          squashY={chSy}
          flipX={true}
          headTilt={headTilt}
          wingAngle={wingAngle}
          tailLag={tailLag}
          combWobble={combWobble}
          blink={isBlinking}
          bobY={Math.sin(t * 7.2) * 3.5}
          showPins={layers.brassPins}
          showBorder={layers.whiteCutoutBorder}
        />
      )}
    </g>
  );
}

export function Scene2Asteroid({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const isSpaceShot = t >= 9.8;

  if (!isSpaceShot) {
    const zoomOutP = easeInOutCubic(progressIn(t, 6.2, 7.55));
    const camScale = lerp(2.25, 1.0, zoomOutP);
    const camTx = lerp(-325, 0, zoomOutP);
    const camTy = lerp(-55, 0, zoomOutP);

    const jawOpen = 8 + Math.abs(Math.sin(t * 7.5)) * 20;
    const asteroidP = easeInCubic(progressIn(t, 8.4, 9.75));
    const astX = lerp(-220, 1220, asteroidP);
    const astY = lerp(-100, 495, asteroidP);
    const sunRot = (t - 6) * 18;
    const tornFilter = layers.whiteCutoutBorder ? 'url(#torn-paper)' : undefined;

    return (
      <g>
        <rect width="1280" height="720" fill="url(#parchment-bg)" />
        <rect width="1280" height="720" fill="url(#studio-spotlight)" />

        <g transform={`translate(640, 360) scale(${camScale}) translate(${camTx - 640}, ${camTy - 360})`}>
          {/* Spinning Paper Sun */}
          <g transform={`translate(1035, 145) rotate(${sunRot})`} filter="url(#paper-shadow-soft)">
            {Array.from({ length: 12 }).map((_, i) => (
              <polygon key={i} points="-14,-95 14,-95 0,-140" fill="#EAB338" transform={`rotate(${i * 30})`} />
            ))}
            <circle cx="0" cy="0" r="88" fill="#F2C344" stroke="#FAF6EE" strokeWidth="6" />
          </g>

          {/* Purple Volcano with Rising Smoke */}
          <g transform="translate(275, 420)" filter="url(#paper-shadow)">
            {[0, 1, 2].map((pIdx) => {
              const rise = ((t * 32 + pIdx * 24) % 72);
              return (
                <ellipse
                  key={pIdx}
                  cx={-12 + pIdx * 16 + Math.sin(t * 3 + pIdx) * 8}
                  cy={-150 - rise}
                  rx={42 - rise * 0.2}
                  ry={22 - rise * 0.1}
                  fill="#B6ADA0"
                  opacity={1 - rise / 80}
                />
              );
            })}
            <polygon
              points="-155,120 -45,-115 45,-115 155,120"
              fill="#6E4F6B"
              stroke="#F5EFE3"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <polygon points="-45,-115 45,-115 24,-75 -20,-88" fill="#C94A38" />
          </g>

          {/* Layered Torn-Paper Hills */}
          <g filter={tornFilter}>
            <path
              d="M -20 495 Q 240 430 520 490 T 1020 470 T 1300 500 L 1300 740 L -20 740 Z"
              fill="#668D47"
              stroke="#F5EFE3"
              strokeWidth="5"
            />
            <path
              d="M -20 565 Q 320 510 680 565 T 1300 545 L 1300 740 L -20 740 Z"
              fill="#4F7334"
              stroke="#F5EFE3"
              strokeWidth="5"
            />
          </g>

          {/* Swaying Palm Trees */}
          {[
            { x: 90, y: 500, s: 1 },
            { x: 1170, y: 495, s: 1.05 },
          ].map((palm, idx) => (
            <g
              key={idx}
              transform={`translate(${palm.x}, ${palm.y}) scale(${palm.s}) rotate(${Math.sin(t * 2.5 + idx) * 2})`}
              filter="url(#paper-shadow)"
            >
              <path d="M -10 100 Q -4 10 8 -95 L 22 -95 Q 12 10 14 100 Z" fill="#8C5932" stroke="#F5EFE3" strokeWidth="4" />
              {[-60, -25, 10, 45, 80].map((ang, f) => (
                <path
                  key={f}
                  d="M 14 -95 Q 65 -125 110 -80 Q 60 -88 14 -95 Z"
                  fill="#4B7B38"
                  stroke="#F5EFE3"
                  strokeWidth="3"
                  transform={`rotate(${ang + Math.sin(t * 4 + f) * 2.5} 14 -95)`}
                />
              ))}
            </g>
          ))}

          {/* Triceratops & T-Rex */}
          <PaperTriceratops
            x={385}
            y={530}
            scale={1.32}
            headBob={Math.sin(t * 4) * 5}
            showPins={layers.brassPins}
            showBorder={layers.whiteCutoutBorder}
          />
          <PaperTRex
            x={875}
            y={465}
            scale={1.45}
            flipX={true}
            jawOpen={jawOpen}
            armAngle={Math.sin(t * 6.5) * 12}
            tailSway={Math.sin(t * 3.5) * 6}
            blink={(t % 3.1) > 2.95}
            showPins={layers.brassPins}
            showBorder={layers.whiteCutoutBorder}
          />
        </g>

        {/* Title: 66 JUTA TAHUN LALU */}
        <CutoutTextWord
          text="66 JUTA TAHUN LALU"
          cx={470}
          cy={94}
          t={t}
          startTime={6.45}
          stagger={0.032}
          letterWidth={42}
          letterHeight={56}
          fontSize={34}
          gap={5}
          seed={4}
          boil={boil}
        />

        {/* Streaking Asteroid with Motion Blur Tail & Ember Sparks */}
        {asteroidP > 0 && (
          <g transform={`translate(${astX}, ${astY}) rotate(22)`} filter="url(#paper-shadow)">
            <polygon points="-760,-92 0,-58 0,58 -760,92" fill="#E04E39" opacity={0.85} />
            <polygon points="-620,-62 0,-40 0,40 -620,62" fill="#E88B38" opacity={0.92} />
            <polygon points="-460,-32 0,-22 0,22 -460,32" fill="#F4CC52" />
            {[-120, -210, -310, -400].map((ex, i) => (
              <circle key={i} cx={ex} cy={(i % 2 === 0 ? -1 : 1) * (24 + i * 7)} r={6 - i} fill="#FCE068" />
            ))}
            <circle cx="0" cy="0" r="68" fill="#595048" stroke="#F5EFE3" strokeWidth="6" />
            <circle cx="-18" cy="-16" r="14" fill="#3F3832" />
            <circle cx="22" cy="14" r="18" fill="#3F3832" />
            <circle cx="12" cy="-24" r="9" fill="#3F3832" />
          </g>
        )}
      </g>
    );
  }

  // Space & Earth Impact Shot (9.8 - 13.0)
  const impactP = easeOutCubic(progressIn(t, 9.8, 10.22));
  const pulse = progressIn(t, 10.15, 13.0);
  const labelPop = springPop(progressIn(t, 10.55, 11.2), 5.5, 13);
  const decay = Math.max(0, 1 - pulse * 2.5);
  const shakeX = Math.sin(t * 72) * 14 * decay;
  const shakeY = Math.cos(t * 64) * 10 * decay;

  return (
    <g transform={`translate(${shakeX}, ${shakeY})`}>
      <rect width="1280" height="720" fill="#132034" />

      {/* Starry Space */}
      {[
        [110, 90], [240, 180], [180, 420], [95, 610], [340, 640], [980, 110],
        [1140, 210], [1080, 480], [1190, 620], [890, 635], [460, 75], [820, 82],
      ].map(([sx, sy], i) => (
        <circle
          key={i}
          cx={sx}
          cy={sy}
          r={i % 3 === 0 ? 4.5 : 2.8}
          fill="#F6F1E4"
          opacity={0.45 + 0.55 * Math.abs(Math.sin(t * 3.5 + i))}
        />
      ))}

      {/* Earth Globe Cutout */}
      <g transform="translate(640, 365)" filter="url(#paper-shadow)">
        <circle cx="0" cy="0" r="245" fill="url(#earth-ocean)" stroke="#F5EFE3" strokeWidth="8" />
        <path
          d="M -215 -105 C -160 -195, -40 -225, 45 -180 C 30 -115, -35 -70, -10 -10 C 12 30, -35 50, -68 25 C -90 8, -95 45, -55 75 C -18 105, -25 180, -85 215 C -145 190, -210 95, -225 -15 Z"
          fill="#639649"
        />
        <path
          d="M 10 95 C 55 85, 115 125, 110 185 C 85 215, 25 230, -20 215 C -15 170, -10 120, 10 95 Z"
          fill="#73A355"
        />
        <path d="M -185 -135 Q -145 -160 -105 -135 Q -75 -140 -65 -120 L -185 -120 Z" fill="#F6F1E4" opacity={0.88} />
        <path d="M 75 20 Q 115 -5 155 20 Q 180 18 190 36 L 75 36 Z" fill="#F6F1E4" opacity={0.88} />

        {/* Multi-Ring Yucatan Impact Shockwave + Ejecta Sparks */}
        {pulse > 0 && (
          <g transform="translate(-38, 12)">
            <ellipse
              cx="0"
              cy="0"
              rx={54 + Math.sin(t * 10) * 9}
              ry={36 + Math.sin(t * 10) * 6}
              fill="#E64A33"
              fillOpacity={0.38}
              stroke="#F46036"
              strokeWidth="6"
            />
            {[0, 0.45].map((offset, rIdx) => {
              const ringP = (pulse * 1.9 + offset) % 1;
              return (
                <ellipse
                  key={rIdx}
                  cx="0"
                  cy="0"
                  rx={26 + ringP * 115}
                  ry={16 + ringP * 76}
                  fill="none"
                  stroke="#F7C948"
                  strokeWidth="4"
                  opacity={1 - ringP}
                />
              );
            })}
            <circle cx="0" cy="0" r="18" fill="#FCE068" />
          </g>
        )}

        {/* Incoming Asteroid before impact */}
        {impactP < 1 && (
          <g transform={`translate(${lerp(-480, -38, impactP)}, ${lerp(-280, 12, impactP)})`}>
            <polygon points="-280,-55 0,-36 0,36 -280,55" fill="#E87A35" />
            <circle cx="0" cy="0" r="56" fill="#595048" stroke="#F5EFE3" strokeWidth="5" />
          </g>
        )}

        {/* Yucatan, Meksiko Label (clean outlined text like video, no dark box) */}
        {labelPop > 0.01 && (
          <g transform={`translate(175, -45) scale(${labelPop}) rotate(-6)`} filter="url(#paper-shadow)">
            <OutlinedStageText text="YUKATAN," x={0} y={0} fill="#FAF6EE" outline="#141C2B" outlineWidth={7} fontSize={32} />
            <OutlinedStageText text="MEKSIKO" x={8} y={36} fill="#F7CE46" outline="#141C2B" outlineWidth={7} fontSize={32} />
          </g>
        )}
      </g>
    </g>
  );
}

export function Scene3Extinction({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const gridOpacity =
    t < 15.5 ? 0 : t < 15.95 ? progressIn(t, 15.5, 15.95) : t < 19.25 ? 1 : 1 - progressIn(t, 19.25, 19.65);
  const extinctAmt = progressIn(t, 19.3, 20.1);
  const strataRise = easeInOutCubic(progressIn(t, 20.25, 22.8));
  const tornFilter = layers.whiteCutoutBorder ? 'url(#torn-paper)' : undefined;

  const lightningFlash =
    (t >= 13.3 && t <= 13.65) || (t >= 14.15 && t <= 14.45) || (t >= 15.0 && t <= 15.3);

  const speciesLabels = [
    'T-REX', 'TRICERATOPS', 'SAUROPOD', 'ANKYLOSAUR',
    'BUAYA', 'PTEROSAUR', 'AMONIT', 'KURA-KURA',
    'PLESIOSAUR', 'RAPTOR', 'MAMALIA', 'IKAN PURBA',
  ];

  const renderSpecimenSilhouette = (idx: number, fill: string) => {
    switch (idx) {
      case 0: // T-Rex
        return <path d="M -42 18 L -18 -20 L 22 -24 L 38 -10 L 18 0 L 12 24 L -28 24 Z" fill={fill} />;
      case 1: // Triceratops
        return <path d="M -40 18 C -30 -16, 4 -20, 22 -8 L 32 -26 L 38 -2 L 46 6 L 26 22 L -32 22 Z" fill={fill} />;
      case 2: // Sauropod
        return <path d="M -44 20 Q -20 -6 4 0 L 28 -30 L 42 -28 L 26 4 L 22 24 L -30 24 Z" fill={fill} />;
      case 3: // Ankylosaur
        return <path d="M -44 12 L -20 -14 L 18 -14 L 40 8 L 32 22 L -30 22 Z" fill={fill} />;
      case 4: // Buaya
        return <path d="M -48 8 L 48 6 L 42 16 L -40 16 Z" fill={fill} />;
      case 5: // Pterosaur
        return <path d="M -44 -8 L 0 8 L 44 -8 L 12 18 L -12 18 Z" fill={fill} />;
      case 6: // Ammonite spiral
        return <circle cx="0" cy="4" r="22" fill="none" stroke={fill} strokeWidth="7" strokeDasharray="110 20" />;
      case 7: // Turtle
        return <path d="M -32 10 C -28 -18, 28 -18, 32 10 Z" fill={fill} />;
      case 8: // Plesiosaur
        return <path d="M -42 16 Q -10 -4 14 4 L 36 -24 L 44 -20 L 24 14 L -32 22 Z" fill={fill} />;
      case 9: // Raptor / Bird ancestor
        return <path d="M -34 16 Q -12 -18 18 -14 L 34 -18 L 22 -2 Q 4 18 -34 16 Z" fill={fill} />;
      case 10: // Mammal
        return <path d="M -28 14 C -24 -8, 12 -12, 24 2 L 32 -4 L 28 14 Z" fill={fill} />;
      default: // Fish
        return <path d="M -38 4 Q 0 -18 36 4 Q 0 24 -38 4 Z" fill={fill} />;
    }
  };

  return (
    <g>
      <rect width="1280" height="720" fill="url(#storm-bg)" />
      {lightningFlash && <rect width="1280" height="720" fill="#F4A236" fillOpacity={0.24} />}

      <circle cx="910" cy="185" r="78" fill="#8C6D46" opacity={0.75} />

      <g fill="#2A241E" stroke="#7A6D5E" strokeWidth="3" filter={tornFilter}>
        <path d="M 110 135 Q 160 65 260 95 Q 340 45 430 105 Q 505 85 520 155 L 90 155 Z" />
        <path d="M 730 115 Q 800 45 900 75 Q 990 35 1080 95 Q 1165 75 1185 155 L 700 155 Z" />
      </g>

      {/* Slanted Multi-Depth Rain */}
      <g stroke="#B8AA96" strokeWidth="2" opacity={0.38}>
        {Array.from({ length: 34 }).map((_, i) => {
          const rx = ((i * 49 + t * 180) % 1360) - 40;
          const ry = ((i * 97 + t * 560) % 760) - 40;
          return <line key={i} x1={rx} y1={ry} x2={rx - 18} y2={ry + 46} />;
        })}
      </g>

      {/* Jagged Orange Lightning */}
      {lightningFlash && (
        <g stroke="#F59E2D" strokeWidth="7" fill="none" strokeLinejoin="round">
          <polyline points="260,150 220,245 275,260 200,395" />
          <polyline points="960,145 1015,240 945,265 1020,415" />
        </g>
      )}

      {/* Dying Hills */}
      <g filter={tornFilter}>
        <path d="M -20 490 Q 320 450 640 495 T 1300 480 L 1300 740 L -20 740 Z" fill="#464B37" stroke="#A69984" strokeWidth="4" />
        <path d="M -20 565 Q 380 530 780 570 T 1300 555 L 1300 740 L -20 740 Z" fill="#3B3E2E" stroke="#A69984" strokeWidth="4" />
      </g>

      {/* Dinosaurs turning ash grey & sinking into dust */}
      <g transform={`translate(0, ${extinctAmt * 46})`}>
        <PaperTriceratops
          x={375}
          y={545}
          scale={1.25}
          extinct={extinctAmt}
          showPins={layers.brassPins}
          showBorder={layers.whiteCutoutBorder}
        />
        <PaperTRex
          x={875}
          y={475}
          scale={1.42}
          flipX={true}
          jawOpen={extinctAmt > 0.4 ? 2 : 12}
          extinct={extinctAmt}
          showPins={layers.brassPins}
          showBorder={layers.whiteCutoutBorder}
        />
      </g>

      {/* Rising Sedimentary Earth Strata & Buried Fossils */}
      {strataRise > 0 && (
        <g transform={`translate(0, ${lerp(520, 0, strataRise)})`}>
          <g filter={tornFilter}>
            <path d="M -20 455 Q 320 435 640 455 T 1300 445 L 1300 740 L -20 740 Z" fill="#9E7344" stroke="#E7D8BE" strokeWidth="5" />
            <path d="M -20 540 Q 420 520 840 545 T 1300 530 L 1300 740 L -20 740 Z" fill="#7D562E" stroke="#E7D8BE" strokeWidth="4" />
          </g>
          <g opacity={0.88}>
            <circle cx="170" cy="595" r="24" fill="none" stroke="#D8C8AE" strokeWidth="5" strokeDasharray="8 4" />
            <path d="M 480 615 L 545 595" stroke="#EADCC5" strokeWidth="10" strokeLinecap="round" />
            <circle cx="476" cy="610" r="8" fill="#EADCC5" />
            <circle cx="482" cy="622" r="8" fill="#EADCC5" />
            <circle cx="548" cy="590" r="8" fill="#EADCC5" />
            <circle cx="544" cy="602" r="8" fill="#EADCC5" />
            <ellipse cx="320" cy="635" rx="46" ry="22" fill="#4E341A" />
            <ellipse cx="950" cy="620" rx="58" ry="26" fill="#4E341A" />
          </g>
        </g>
      )}

      {/* 3 DARI 4 Species Grid Overlay */}
      {gridOpacity > 0.01 && (
        <g opacity={gridOpacity}>
          <rect width="1280" height="720" fill="#1C1611" fillOpacity={0.55} />
          <CutoutTextWord
            text="3 DARI 4"
            cx={640}
            cy={80}
            t={t}
            startTime={15.75}
            stagger={0.05}
            letterWidth={58}
            letterHeight={72}
            fontSize={46}
            gap={7}
            seed={7}
            boil={boil}
          />
          {speciesLabels.map((label, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const cardX = 275 + col * 240;
            const cardY = 205 + row * 162;

            const isExtinctCard = idx < 9;
            const blackenP = isExtinctCard ? progressIn(t, 16.9 + idx * 0.05, 17.3 + idx * 0.05) : 0;
            const dropP = isExtinctCard
              ? easeInCubic(progressIn(t, 17.6 + idx * 0.05, 18.75 + idx * 0.05))
              : 0;
            const dropY = dropP * 580;
            const dropRot = dropP * ((idx % 2 === 0 ? 1 : -1) * 18);
            const cardPop = springPop(progressIn(t, 15.75 + idx * 0.03, 16.25 + idx * 0.03), 6, 13);

            return (
              <g
                key={label}
                transform={`translate(${cardX}, ${cardY + dropY}) rotate(${dropRot}) scale(${cardPop})`}
                filter="url(#paper-shadow)"
              >
                <rect
                  x="-96"
                  y="-62"
                  width="192"
                  height="124"
                  rx="4"
                  fill={blackenP > 0.5 ? '#26221E' : '#F3EDE0'}
                  stroke="#D9CEB8"
                  strokeWidth="3"
                />
                <circle cx="0" cy="-48" r="6" fill={isExtinctCard && blackenP > 0.5 ? '#CE3D33' : '#3B82A6'} />
                <g transform="translate(0, 4)">
                  {renderSpecimenSilhouette(idx, blackenP > 0.5 ? '#0E0C0A' : '#2E2924')}
                </g>
                <text
                  x="0"
                  y="48"
                  textAnchor="middle"
                  fill={blackenP > 0.5 ? '#A69D8E' : '#4A433B'}
                  fontSize="13.5"
                  fontWeight="700"
                  className="stage-font-mono"
                >
                  {label}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
}
