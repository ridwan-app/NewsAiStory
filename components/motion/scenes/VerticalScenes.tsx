'use client';

import React from 'react';
import {
  BrassPin,
  CutoutTextWord,
  OutlinedStageText,
  PaperArchaeopteryx,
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

export function VerticalScene0Title({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const platePop = springPop(progressIn(t, 0.0, 0.55), 5.6, 13);
  const drumPop = springPop(progressIn(t, 0.12, 0.72), 5.0, 12);
  const trexPeek = easeOutCubic(progressIn(t, 0.95, 2.0));
  const outroPush = easeInCubic(progressIn(t, 2.75, 3.15));
  const camScale = lerp(1.0, 1.09, outroPush);

  const squash =
    drumPop > 0.45 && drumPop < 0.92
      ? -Math.sin(((drumPop - 0.45) / 0.47) * Math.PI) * 0.14
      : 0;
  const { sx, sy } = squashStretch(squash);

  return (
    <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
      <rect width="1080" height="1920" fill="url(#parchment-bg)" />
      <rect width="1080" height="1920" fill="url(#studio-spotlight)" />

      {/* Subtle Paper Sunburst Rays behind Centerpiece */}
      <g transform={`translate(540, 1170) rotate(${t * 8})`} opacity={0.14}>
        {Array.from({ length: 14 }).map((_, i) => (
          <polygon
            key={i}
            points="-55,-950 55,-950 0,0"
            fill="#8D5E2A"
            transform={`rotate(${i * (360 / 14)})`}
          />
        ))}
      </g>

      {/* Subtle Table Strip at Bottom */}
      <g transform="translate(0, 1285)">
        <rect x="0" y="0" width="1080" height="635" fill="url(#gingham-red)" opacity={0.92} />
        <rect x="0" y="0" width="1080" height="12" fill="#E6DAC2" opacity={0.9} />
      </g>

      {/* Looming T-Rex Silhouette Behind Plate */}
      <g
        transform={`translate(545, ${lerp(1195, 1020, trexPeek)}) scale(${lerp(1.45, 2.15, trexPeek)})`}
        opacity={trexPeek * 0.3}
      >
        <PaperTRex
          x={0}
          y={0}
          scale={1}
          jawOpen={8 + Math.abs(Math.sin(t * 6)) * 22}
          tailSway={Math.sin(t * 4) * 6}
          silhouetteOnly={true}
          silhouetteFill="#2A1D12"
          showPins={false}
          showBorder={false}
        />
      </g>

      {/* White Porcelain Plate */}
      <g transform={`translate(540, 1370) scale(${platePop})`} filter="url(#paper-shadow)">
        <ellipse cx="0" cy="0" rx="335" ry="155" fill="#FAF6EE" stroke="#E5DEC9" strokeWidth="5" />
        <ellipse cx="0" cy="5" rx="255" ry="104" fill="#EFE8D7" stroke="#DFD6C0" strokeWidth="3" />
      </g>

      {/* Crispy Fried Drumstick Hero */}
      <g transform={`translate(540, 1320) scale(${1.48 * drumPop * sx}, ${1.48 * drumPop * sy})`} filter="url(#paper-shadow)">
        {layers.whiteCutoutBorder && (
          <path
            d="M -145 -8 C -155 -55, -80 -95, 5 -72 C 45 -60, 75 -32, 118 -24 L 152 -32 C 170 -36, 178 -14, 164 -4 C 176 8, 168 28, 148 22 L 114 14 C 72 24, 30 56, -35 58 C -105 60, -138 30, -145 -8 Z"
            fill="#F5EFE3"
            stroke="#F5EFE3"
            strokeWidth="12"
            strokeLinejoin="round"
          />
        )}
        <path d="M 88 -12 L 148 -24 C 164 -28, 172 -10, 158 -2 C 170 6, 162 24, 146 18 L 88 8 Z" fill="#EDE3CF" />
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
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#9D531B" opacity={0.68} />
        ))}
      </g>

      {/* Rising Steam / Sizzle Wisps */}
      {[0, 1, 2].map((i) => {
        const steamP = (t * 0.8 + i * 0.33) % 1;
        return (
          <path
            key={i}
            d={`M ${460 + i * 75} ${1180 - steamP * 110} Q ${480 + i * 75} ${1140 - steamP * 110} ${455 + i * 75} ${1100 - steamP * 110}`}
            fill="none"
            stroke="#FAF6EE"
            strokeWidth="7"
            strokeLinecap="round"
            opacity={(1 - steamP) * 0.65}
          />
        );
      })}

      {/* Stacked Assertive Title Card Words */}
      <CutoutTextWord
        text="YANG ADA DI"
        cx={540}
        cy={260}
        t={t}
        startTime={0.05}
        stagger={0.025}
        letterWidth={62}
        letterHeight={78}
        fontSize={48}
        gap={6}
        seed={1}
        boil={boil}
      />
      <CutoutTextWord
        text="PIRINGMU"
        cx={540}
        cy={375}
        t={t}
        startTime={0.42}
        stagger={0.032}
        letterWidth={78}
        letterHeight={94}
        fontSize={60}
        gap={8}
        seed={4}
        boil={boil}
      />
      <CutoutTextWord
        text="ITU"
        cx={540}
        cy={490}
        t={t}
        startTime={0.9}
        stagger={0.04}
        letterWidth={72}
        letterHeight={86}
        fontSize={56}
        gap={8}
        seed={7}
        boil={boil}
      />
      <CutoutTextWord
        text="DINOSAURUS?!"
        cx={540}
        cy={620}
        t={t}
        startTime={1.25}
        stagger={0.035}
        letterWidth={72}
        letterHeight={92}
        fontSize={56}
        gap={7}
        seed={10}
        boil={boil}
        highlightColors={[
          { bg: '#D1463B', text: '#FAF6EE' },
          { bg: '#EAB844', text: '#1C1815' },
          { bg: '#FAF5E8', text: '#1C1815' },
        ]}
      />
    </g>
  );
}

export function VerticalScene1Hook({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const arrowP = easeOutCubic(progressIn(t, 4.35, 5.15));
  const drumDrop = progressIn(t, 3.18, 3.85);
  const drumScale = springPop(drumDrop, 5.2, 13);
  const drumY = lerp(920, 1345, easeOutCubic(drumDrop));

  const chickenIn = progressIn(t, 5.1, 5.9);
  const chickenScale = springPop(chickenIn, 5.2, 12);
  const landingBounce =
    chickenIn > 0.35 && chickenIn < 0.95
      ? -Math.sin(((chickenIn - 0.35) / 0.6) * Math.PI) * 0.24
      : 0;
  const { sx: chSx, sy: chSy } = squashStretch(landingBounce);

  // "Serius." punch-in zoom right at 8.15s
  const punchP = easeOutCubic(progressIn(t, 8.08, 8.32));
  const camScale = lerp(1.0, 1.24, punchP);
  const camTx = lerp(0, -135, punchP);
  const camTy = lerp(0, -45, punchP);

  const secFrac = t - Math.floor(t);
  const tickSpring = springPop(Math.min(1, secFrac * 6), 7, 16);
  const clockSecAngle = (Math.floor(t) - 1 + tickSpring) * 6 + 36;

  return (
    <g>
      <rect width="1080" height="1920" fill="url(#parchment-bg)" />
      <rect width="1080" height="1920" fill="url(#studio-spotlight)" />

      <g transform={`translate(540, 960) scale(${camScale}) translate(${-540 + camTx}, ${-960 + camTy})`}>
        {/* Wall Wainscoting */}
        <rect x="0" y="1095" width="1080" height="65" fill="#CEBA95" />
        <line x1="0" y1="1095" x2="1080" y2="1095" stroke="#B59F78" strokeWidth="4" />

        {/* Kitchen Window Top-Left */}
        <g transform="translate(48, 95)" filter="url(#paper-shadow-soft)">
          <rect x="0" y="0" width="240" height="260" fill="#F5EFE3" rx="4" />
          <rect x="16" y="16" width="98" height="106" fill="#B2D4DA" />
          <rect x="126" y="16" width="98" height="106" fill="#B2D4DA" />
          <rect x="16" y="138" width="98" height="106" fill="#B2D4DA" />
          <rect x="126" y="138" width="98" height="106" fill="#B2D4DA" />
          <ellipse cx={68 + (t - 3.15) * 4} cy={62} rx="28" ry="12" fill="#FAF6EE" opacity={0.85} />
          <rect x="-14" y="252" width="268" height="22" fill="#E8DEC8" rx="3" />
        </g>

        {/* Ticking Wall Clock Top-Right */}
        <g transform="translate(885, 220)" filter="url(#paper-shadow-soft)">
          <circle cx="0" cy="0" r="102" fill="#3B3530" />
          <circle cx="0" cy="0" r="86" fill="#F6F1E6" />
          {Array.from({ length: 12 }).map((_, idx) => {
            const a = (idx * 30 * Math.PI) / 180;
            return (
              <line
                key={idx}
                x1={Math.sin(a) * 66}
                y1={-Math.cos(a) * 66}
                x2={Math.sin(a) * 77}
                y2={-Math.cos(a) * 77}
                stroke="#3B3530"
                strokeWidth={idx % 3 === 0 ? 4.5 : 2.5}
                strokeLinecap="round"
              />
            );
          })}
          <line x1="0" y1="0" x2="-32" y2="-25" stroke="#3B3530" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="0" y1="0" x2="40" y2="-44" stroke="#3B3530" strokeWidth="4" strokeLinecap="round" />
          <g transform={`rotate(${clockSecAngle})`}>
            <line x1="0" y1="16" x2="0" y2="-68" stroke="#CE3D33" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          <circle cx="0" cy="0" r="6" fill="#CE3D33" />
        </g>

        {/* Red Gingham Tablecloth */}
        <g transform="translate(0, 1160)">
          <rect x="0" y="0" width="1080" height="760" fill="url(#gingham-red)" />
          <rect x="0" y="0" width="1080" height="12" fill="#E6DAC2" opacity={0.85} />
        </g>

        {/* Orange Juice Glass */}
        <g transform="translate(135, 1140)" filter="url(#paper-shadow)">
          <polygon points="-44,-82 44,-82 32,110 -32,110" fill="#DCE9EB" fillOpacity={0.68} stroke="#F5EFE3" strokeWidth="6" />
          <polygon points="-36,-22 36,-22 27,100 -27,100" fill="#E69A28" />
          <ellipse cx="0" cy="-22" rx="36" ry="7" fill="#F2B84B" />
        </g>

        {/* Fork & Knife Flanking Plate */}
        <g transform="translate(150, 1380)" filter="url(#paper-shadow)">
          <rect x="-9" y="10" width="18" height="165" rx="8" fill="#D5D7D9" stroke="#F5EFE3" strokeWidth="5" />
          <path
            d="M -25 -85 L -25 -14 C -25 10, 25 10, 25 -14 L 25 -85 L 16 -85 L 16 -28 L 7 -28 L 7 -85 L -5 -85 L -5 -28 L -16 -28 L -16 -85 Z"
            fill="#D5D7D9"
            stroke="#F5EFE3"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </g>

        <g transform="translate(930, 1380)" filter="url(#paper-shadow)">
          <rect x="-9" y="20" width="18" height="150" rx="7" fill="#8C5832" stroke="#F5EFE3" strokeWidth="5" />
          <path d="M -10 25 L -10 -96 C 14 -82, 16 -26, 12 25 Z" fill="#D5D7D9" stroke="#F5EFE3" strokeWidth="5" strokeLinejoin="round" />
        </g>

        {/* White Oval Plate */}
        <g transform="translate(540, 1380)" filter="url(#paper-shadow)">
          <ellipse cx="0" cy="0" rx="310" ry="145" fill="#FAF6EE" stroke="#E5DEC9" strokeWidth="5" />
          <ellipse cx="0" cy="5" rx="235" ry="96" fill="#EFE8D7" stroke="#DFD6C0" strokeWidth="3" />
        </g>

        {/* Crispy Fried Drumstick */}
        <g transform={`translate(540, ${drumY}) scale(${1.35 * drumScale})`} filter="url(#paper-shadow)">
          {layers.whiteCutoutBorder && (
            <path
              d="M -145 -8 C -155 -55, -80 -95, 5 -72 C 45 -60, 75 -32, 118 -24 L 152 -32 C 170 -36, 178 -14, 164 -4 C 176 8, 168 28, 148 22 L 114 14 C 72 24, 30 56, -35 58 C -105 60, -138 30, -145 -8 Z"
              fill="#F5EFE3"
              stroke="#F5EFE3"
              strokeWidth="12"
              strokeLinejoin="round"
            />
          )}
          <path d="M 88 -12 L 148 -24 C 164 -28, 172 -10, 158 -2 C 170 6, 162 24, 146 18 L 88 8 Z" fill="#EDE3CF" />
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
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#9D531B" opacity={0.68} />
          ))}
        </g>

        {/* Curved Red Arrow */}
        {arrowP > 0 && t < 8.15 && (
          <g filter="url(#paper-shadow-soft)">
            <path
              d="M 380 650 C 260 815, 310 1015, 445 1175"
              fill="none"
              stroke="#C93B32"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="620"
              strokeDashoffset={620 * (1 - arrowP)}
            />
            {arrowP > 0.8 && (
              <path
                d="M 405 1152 L 450 1180 L 464 1126"
                fill="none"
                stroke="#C93B32"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        )}

        {/* Paper Chicken popping in on right */}
        {chickenScale > 0.01 && (
          <PaperChicken
            x={795}
            y={1045}
            scale={1.95 * chickenScale}
            squashX={chSx}
            squashY={chSy}
            flipX={true}
            headTilt={t >= 8.15 ? 16 : Math.sin(t * 5.2) * 8}
            wingAngle={Math.sin(t * 7.5 - 0.7) * 12}
            tailLag={Math.sin(t * 5.2 - 1.1) * 10}
            combWobble={Math.sin(t * 5.2 - 0.4) * 8}
            beakOpen={t >= 8.15 ? 12 : 0}
            blink={(t % 2.1) > 1.95}
            bobY={Math.sin(t * 7.2) * 4}
            showPins={layers.brassPins}
            showBorder={layers.whiteCutoutBorder}
          />
        )}
      </g>

      {/* Stacked Stage Text (switches cleanly at 8.15s for "Serius.") */}
      {t < 8.12 ? (
        <g>
          <CutoutTextWord
            text="MINGGU INI"
            cx={540}
            cy={440}
            t={t}
            startTime={3.65}
            stagger={0.04}
            letterWidth={74}
            letterHeight={90}
            fontSize={56}
            gap={7}
            seed={2}
            boil={boil}
          />
          <CutoutTextWord
            text="DINOSAURUS?"
            cx={540}
            cy={565}
            t={t}
            startTime={5.45}
            stagger={0.04}
            letterWidth={74}
            letterHeight={90}
            fontSize={58}
            gap={7}
            seed={5}
            boil={boil}
          />
        </g>
      ) : (
        <CutoutTextWord
          text="SERIUS?!"
          cx={540}
          cy={410}
          t={t}
          startTime={8.15}
          stagger={0.03}
          letterWidth={96}
          letterHeight={116}
          fontSize={74}
          gap={10}
          seed={12}
          boil={boil}
          highlightColors={[
            { bg: '#D1463B', text: '#FAF6EE' },
            { bg: '#EAB844', text: '#1C1815' },
          ]}
        />
      )}
    </g>
  );
}

export function VerticalScene2Impact({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const tornFilter = layers.whiteCutoutBorder ? 'url(#torn-paper)' : undefined;

  // 9.35 - 12.10: Prehistoric valley + Asteroid dive
  if (t < 12.1) {
    const zoomOutP = easeInOutCubic(progressIn(t, 9.35, 10.6));
    const camScale = lerp(1.82, 1.0, zoomOutP);
    const camTy = lerp(-160, 0, zoomOutP);

    const astP = easeInCubic(progressIn(t, 11.35, 12.1));
    const astX = lerp(-120, 980, astP);
    const astY = lerp(-120, 1280, astP);
    const sunRot = (t - 9.35) * 22;

    return (
      <g>
        <rect width="1080" height="1920" fill="url(#parchment-bg)" />
        <rect width="1080" height="1920" fill="url(#studio-spotlight)" />

        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, ${-960 + camTy})`}>
          {/* Spinning Sun */}
          <g transform={`translate(880, 320) rotate(${sunRot})`} filter="url(#paper-shadow-soft)">
            {Array.from({ length: 12 }).map((_, i) => (
              <polygon key={i} points="-18,-115 18,-115 0,-168" fill="#EAB338" transform={`rotate(${i * 30})`} />
            ))}
            <circle cx="0" cy="0" r="105" fill="#F2C344" stroke="#FAF6EE" strokeWidth="7" />
          </g>

          {/* Purple Volcano */}
          <g transform="translate(270, 960)" filter="url(#paper-shadow)">
            {[0, 1].map((pIdx) => {
              const rise = (t * 40 + pIdx * 35) % 90;
              return (
                <ellipse
                  key={pIdx}
                  cx={Math.sin(t * 3 + pIdx) * 10}
                  cy={-210 - rise}
                  rx={54 - rise * 0.25}
                  ry={28 - rise * 0.12}
                  fill="#B6ADA0"
                  opacity={1 - rise / 95}
                />
              );
            })}
            <polygon points="-220,160 -65,-165 65,-165 220,160" fill="#6E4F6B" stroke="#F5EFE3" strokeWidth="7" strokeLinejoin="round" />
            <polygon points="-65,-165 65,-165 34,-105 -28,-122" fill="#C94A38" />
          </g>

          {/* Torn-Paper Hills */}
          <g filter={tornFilter}>
            <path d="M -20 1120 Q 260 1020 560 1120 T 1100 1080 L 1100 1940 L -20 1940 Z" fill="#668D47" stroke="#F5EFE3" strokeWidth="6" />
            <path d="M -20 1280 Q 380 1200 760 1280 T 1100 1250 L 1100 1940 L -20 1940 Z" fill="#4F7334" stroke="#F5EFE3" strokeWidth="6" />
          </g>

          {/* Triceratops & T-Rex */}
          <PaperTriceratops
            x={290}
            y={1280}
            scale={1.45}
            headBob={Math.sin(t * 4.5) * 6}
            showPins={layers.brassPins}
            showBorder={layers.whiteCutoutBorder}
          />
          <PaperTRex
            x={730}
            y={1140}
            scale={1.72}
            flipX={true}
            jawOpen={10 + Math.abs(Math.sin(t * 8)) * 22}
            armAngle={Math.sin(t * 7) * 14}
            tailSway={Math.sin(t * 4) * 7}
            showPins={layers.brassPins}
            showBorder={layers.whiteCutoutBorder}
          />
        </g>

        <CutoutTextWord
          text="66 JUTA"
          cx={540}
          cy={260}
          t={t}
          startTime={9.4}
          stagger={0.04}
          letterWidth={74}
          letterHeight={90}
          fontSize={58}
          gap={8}
          seed={4}
          boil={boil}
        />
        <CutoutTextWord
          text="TAHUN LALU"
          cx={540}
          cy={370}
          t={t}
          startTime={9.85}
          stagger={0.035}
          letterWidth={68}
          letterHeight={84}
          fontSize={52}
          gap={6}
          seed={8}
          boil={boil}
        />

        {/* Diving Asteroid */}
        {astP > 0 && (
          <g transform={`translate(${astX}, ${astY}) rotate(48)`} filter="url(#paper-shadow)">
            <polygon points="-980,-115 0,-75 0,75 -980,115" fill="#E04E39" opacity={0.85} />
            <polygon points="-780,-78 0,-52 0,52 -780,78" fill="#E88B38" opacity={0.92} />
            <polygon points="-580,-40 0,-28 0,28 -580,40" fill="#F4CC52" />
            <circle cx="0" cy="0" r="88" fill="#595048" stroke="#F5EFE3" strokeWidth="8" />
            <circle cx="-24" cy="-22" r="18" fill="#3F3832" />
            <circle cx="28" cy="18" r="22" fill="#3F3832" />
          </g>
        )}
      </g>
    );
  }

  // 12.10 - 13.30: Space Earth Impact right at 12.60s!
  if (t < 13.3) {
    const impactP = easeOutCubic(progressIn(t, 12.1, 12.6));
    const pulse = progressIn(t, 12.58, 13.3);
    const labelPop = springPop(progressIn(t, 12.68, 13.1), 5.5, 13);
    const decay = pulse > 0 ? Math.max(0, 1 - pulse * 1.45) : 0;
    const shakeX = Math.sin(t * 72) * 20 * decay;
    const shakeY = Math.cos(t * 64) * 16 * decay;

    return (
      <g transform={`translate(${shakeX}, ${shakeY})`}>
        <rect width="1080" height="1920" fill="#132034" />

        {[
          [140, 220], [880, 180], [220, 480], [920, 520], [160, 1380], [890, 1420], [540, 1620], [320, 1680],
        ].map(([sx, sy], i) => (
          <circle
            key={i}
            cx={sx}
            cy={sy}
            r={i % 2 === 0 ? 5.5 : 3.5}
            fill="#F6F1E4"
            opacity={0.45 + 0.55 * Math.abs(Math.sin(t * 4 + i))}
          />
        ))}

        <g transform="translate(540, 920)" filter="url(#paper-shadow)">
          <circle cx="0" cy="0" r="355" fill="url(#earth-ocean)" stroke="#F5EFE3" strokeWidth="10" />
          <path
            d="M -310 -150 C -230 -280, -60 -325, 65 -260 C 45 -165, -50 -100, -15 -15 C 18 45, -50 72, -98 36 C -130 12, -138 65, -80 108 C -25 150, -36 260, -122 310 C -210 275, -305 138, -325 -22 Z"
            fill="#639649"
          />
          <path d="M 15 135 C 80 122, 165 180, 158 265 C 122 310, 36 330, -28 310 Z" fill="#73A355" />

          {pulse > 0 && (
            <g transform="translate(-52, 18)">
              <ellipse
                cx="0"
                cy="0"
                rx={78 + Math.sin(t * 10) * 12}
                ry={48 + Math.sin(t * 10) * 8}
                fill="#E64A33"
                fillOpacity={0.42}
                stroke="#F46036"
                strokeWidth="8"
              />
              {[0, 0.45].map((offset, rIdx) => {
                const ringP = (pulse * 2.2 + offset) % 1;
                return (
                  <ellipse
                    key={rIdx}
                    cx="0"
                    cy="0"
                    rx={36 + ringP * 185}
                    ry={22 + ringP * 120}
                    fill="none"
                    stroke="#F7C948"
                    strokeWidth="6"
                    opacity={1 - ringP}
                  />
                );
              })}
              <circle cx="0" cy="0" r="26" fill="#FCE068" />
            </g>
          )}

          {impactP < 1 && (
            <g transform={`translate(${lerp(-420, -52, impactP)}, ${lerp(-580, 18, impactP)})`}>
              <circle cx="0" cy="0" r="76" fill="#595048" stroke="#F5EFE3" strokeWidth="7" />
            </g>
          )}
        </g>

        {labelPop > 0.01 && (
          <g transform={`translate(540, 420) scale(${labelPop}) rotate(-4)`} filter="url(#paper-shadow)">
            <OutlinedStageText text="YUKATAN, MEKSIKO" x={0} y={0} fill="#F7CE46" outline="#132034" outlineWidth={9} fontSize={48} />
          </g>
        )}
      </g>
    );
  }

  // 13.30 - 15.65: 3 DARI 4 LENYAP Vertical 3x4 Grid
  if (t < 15.65) {
    const lightningFlash = (t >= 13.3 && t <= 13.55) || (t >= 14.25 && t <= 14.5);
    const speciesLabels = [
      'T-REX', 'TRICERATOPS', 'SAUROPOD',
      'ANKYLOSAUR', 'BUAYA', 'PTEROSAUR',
      'AMONIT', 'KURA-KURA', 'PLESIOSAUR',
      'RAPTOR', 'MAMALIA', 'IKAN',
    ];

    return (
      <g>
        <rect width="1080" height="1920" fill="url(#storm-bg)" />
        {lightningFlash && <rect width="1080" height="1920" fill="#F4A236" fillOpacity={0.25} />}

        {lightningFlash && (
          <g stroke="#F59E2D" strokeWidth="9" fill="none" strokeLinejoin="round">
            <polyline points="220,40 165,240 240,275 140,480" />
            <polyline points="860,60 925,260 845,295 935,510" />
          </g>
        )}

        <CutoutTextWord
          text="3 DARI 4"
          cx={540}
          cy={260}
          t={t}
          startTime={13.35}
          stagger={0.04}
          letterWidth={76}
          letterHeight={94}
          fontSize={60}
          gap={9}
          seed={7}
          boil={boil}
        />
        <CutoutTextWord
          text="LENYAP!"
          cx={540}
          cy={375}
          t={t}
          startTime={13.75}
          stagger={0.04}
          letterWidth={74}
          letterHeight={88}
          fontSize={56}
          gap={8}
          seed={11}
          boil={boil}
        />

        {/* 3x4 Vertical Grid */}
        {speciesLabels.map((label, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const cardX = 240 + col * 300;
          const cardY = 610 + row * 235;
          const isExtinctCard = idx < 9;
          const blackenP = isExtinctCard ? progressIn(t, 14.2 + idx * 0.04, 14.55 + idx * 0.04) : 0;
          const dropP = isExtinctCard
            ? easeInCubic(progressIn(t, 14.65 + idx * 0.03, 15.5 + idx * 0.03))
            : 0;
          const dropY = dropP * 980;
          const dropRot = dropP * ((idx % 2 === 0 ? 1 : -1) * 20);
          const cardPop = springPop(progressIn(t, 13.3 + idx * 0.025, 13.75 + idx * 0.025), 6, 13);

          return (
            <g
              key={label}
              transform={`translate(${cardX}, ${cardY + dropY}) rotate(${dropRot}) scale(${cardPop})`}
              filter="url(#paper-shadow)"
            >
              <rect
                x="-122"
                y="-92"
                width="244"
                height="184"
                rx="6"
                fill={blackenP > 0.5 ? '#26221E' : '#F3EDE0'}
                stroke="#D9CEB8"
                strokeWidth="4"
              />
              <circle cx="0" cy="-72" r="8" fill={isExtinctCard && blackenP > 0.5 ? '#CE3D33' : '#3B82A6'} />
              <path
                d="M -48 18 L -20 -26 L 26 -30 L 46 -12 L 22 2 L 16 30 L -34 30 Z"
                fill={blackenP > 0.5 ? '#0E0C0A' : '#2E2924'}
              />
              <text
                x="0"
                y="66"
                textAnchor="middle"
                fill={blackenP > 0.5 ? '#A69D8E' : '#4A433B'}
                fontSize="18"
                fontWeight="700"
                className="stage-font-mono"
              >
                {label}
              </text>
            </g>
          );
        })}
      </g>
    );
  }

  // 15.65 - 17.60: "...termasuk Tyrannosaurus."
  const trexPop = springPop(progressIn(t, 15.65, 16.1), 5.6, 12);
  const extinctP = progressIn(t, 16.05, 16.5);
  const sinkY = easeInCubic(progressIn(t, 16.4, 17.55)) * 220;
  const punahStamp = springPop(progressIn(t, 16.55, 16.95), 5.4, 14);

  return (
    <g>
      <rect width="1080" height="1920" fill="url(#storm-bg)" />

      {/* Ash particles drifting */}
      {[
        [180, 420], [380, 680], [720, 520], [880, 840], [260, 1080], [640, 1260],
      ].map(([ax, ay], i) => (
        <circle
          key={i}
          cx={ax + Math.sin(t * 2 + i) * 18}
          cy={(ay + (t - 15.65) * 65) % 1920}
          r={4 + (i % 3) * 2}
          fill="#BFB4A4"
          opacity={0.45}
        />
      ))}

      <CutoutTextWord
        text="TERMASUK"
        cx={540}
        cy={300}
        t={t}
        startTime={15.68}
        stagger={0.03}
        letterWidth={70}
        letterHeight={86}
        fontSize={52}
        gap={7}
        seed={4}
        boil={boil}
      />
      <CutoutTextWord
        text="TYRANNOSAURUS"
        cx={540}
        cy={410}
        t={t}
        startTime={15.98}
        stagger={0.025}
        letterWidth={66}
        letterHeight={84}
        fontSize={50}
        gap={6}
        seed={9}
        boil={boil}
      />

      {/* Sinking Ash-Grey T-Rex */}
      <g transform={`translate(550, ${1140 + sinkY}) scale(${trexPop})`}>
        <PaperTRex
          x={0}
          y={0}
          scale={2.45}
          jawOpen={Math.max(2, 16 * (1 - extinctP))}
          armAngle={10 * (1 - extinctP)}
          tailSway={Math.sin(t * 3) * 4 * (1 - extinctP)}
          extinct={extinctP > 0.45 ? 1 : 0}
          blink={extinctP > 0.65}
          showPins={layers.brassPins}
          showBorder={layers.whiteCutoutBorder}
        />
      </g>

      {/* Foreground Ash Mound */}
      <g filter={tornFilter}>
        <path
          d="M -20 1320 Q 280 1240 560 1330 T 1100 1275 L 1100 1940 L -20 1940 Z"
          fill="#352D26"
          stroke="#594E43"
          strokeWidth="6"
        />
      </g>

      {/* Bold Red Stamp Over Fallen King */}
      {punahStamp > 0.01 && (
        <g transform={`translate(540, 1080) rotate(-9) scale(${punahStamp})`} filter="url(#paper-shadow)">
          <rect
            x="-230"
            y="-64"
            width="460"
            height="128"
            rx="10"
            fill="none"
            stroke="#D6453A"
            strokeWidth="12"
          />
          <OutlinedStageText
            text="PUNAH"
            x={0}
            y={28}
            fill="#D6453A"
            outline="#1C1510"
            outlineWidth={8}
            fontSize={76}
          />
        </g>
      )}
    </g>
  );
}

export function VerticalScene3Survivor({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const tornFilter = layers.whiteCutoutBorder ? 'url(#torn-paper)' : undefined;

  // 17.60 - 21.75: "Tapi, satu cabang dinosaurus kecil berbulu selamat!"
  if (t < 21.75) {
    const growP = easeOutCubic(progressIn(t, 17.6, 18.7));
    const scissorSweep = progressIn(t, 18.7, 20.3);
    const survivorShoot = easeOutCubic(progressIn(t, 20.15, 21.25));
    const birdsPop = springPop(progressIn(t, 20.65, 21.45), 5.5, 13);

    const snipCycle = Math.abs(Math.sin(t * 28));
    const bladeAngle = lerp(4, 24, snipCycle);

    const branches = [
      { xEnd: 170, label: 'SAUROPOD', cutAt: 18.8 },
      { xEnd: 355, label: 'TRICERATOPS', cutAt: 19.25 },
      { xEnd: 540, label: 'STEGOSAUR', cutAt: 19.7 },
      { xEnd: 725, label: 'T-REX', cutAt: 20.15 },
    ];

    return (
      <g>
        <rect width="1080" height="1920" fill="#6F4C28" />
        <g filter={tornFilter}>
          <path d="M -20 0 L 1100 0 L 1100 720 Q 540 745 -20 720 Z" fill="#C9A875" />
          <path d="M -20 720 Q 540 745 1100 720 L 1100 1120 Q 540 1145 -20 1120 Z" fill="#9D7344" stroke="#E8DEC8" strokeWidth="5" />
          <path d="M -20 1120 Q 540 1145 1100 1120 L 1100 1520 Q 540 1545 -20 1520 Z" fill="#7D562E" stroke="#E8DEC8" strokeWidth="5" />
        </g>

        <CutoutTextWord
          text="1 CABANG"
          cx={540}
          cy={215}
          t={t}
          startTime={17.7}
          stagger={0.04}
          letterWidth={70}
          letterHeight={86}
          fontSize={54}
          gap={7}
          seed={3}
          boil={boil}
        />
        <CutoutTextWord
          text="SELAMAT!"
          cx={540}
          cy={320}
          t={t}
          startTime={18.35}
          stagger={0.04}
          letterWidth={70}
          letterHeight={86}
          fontSize={54}
          gap={7}
          seed={6}
          boil={boil}
        />

        {/* Extinction Boundary Line */}
        <line x1="0" y1="730" x2="1080" y2="730" stroke="#221910" strokeWidth="7" strokeDasharray="16 10" />
        <OutlinedStageText text="66 JUTA TAHUN LALU" x={190} y={705} fill="#FAF6EE" outline="#221910" outlineWidth={7} fontSize={22} />

        {/* 4 Non-Avian Branches */}
        {branches.map((b, i) => {
          const isCut = t >= b.cutAt;
          const cutP = isCut ? progressIn(t, b.cutAt, b.cutAt + 0.65) : 0;
          const dropY = easeInCubic(cutP) * 760;
          const cutRot = cutP * ((i % 2 === 0 ? -1 : 1) * 18);
          const fadeOp = isCut ? 1 - progressIn(t, b.cutAt + 0.15, b.cutAt + 0.65) : 1;
          const pathD = `M 540 1860 C 540 1280, ${b.xEnd} 1200, ${b.xEnd} 570`;

          return (
            <g
              key={b.label}
              opacity={fadeOp}
              transform={`translate(${b.xEnd}, 730) rotate(${cutRot}) translate(${-b.xEnd}, ${-730 + dropY})`}
            >
              <path
                d={pathD}
                fill="none"
                stroke="#FAF6EE"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray="1450"
                strokeDashoffset={1450 * (1 - growP)}
              />
              {growP > 0.72 && (
                <g transform={`translate(${b.xEnd}, 545)`} filter="url(#paper-shadow)">
                  <circle cx="0" cy="0" r="64" fill="#F4EFE4" stroke="#4D3D2D" strokeWidth="5" />
                  <path d="M -30 14 L -12 -18 L 24 -20 L 36 -4 L 14 10 L 10 26 L -22 26 Z" fill="#3B342D" />
                  <text x="0" y="48" textAnchor="middle" fill="#4D3D2D" fontSize="13" fontWeight="700" className="stage-font-mono">
                    {b.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Surviving Golden-Yellow Avian Branch */}
        <g>
          <path
            d="M 540 1860 C 570 1240, 895 1180, 895 570"
            fill="none"
            stroke="#F2C144"
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray="1520"
            strokeDashoffset={1520 * (1 - growP)}
          />
          {growP > 0.72 && (
            <g transform="translate(895, 730)">
              <circle cx="0" cy="0" r="48" fill="#5CB2BD" stroke="#FAF6EE" strokeWidth="6" />
              <path d="M -22 8 Q 0 -24 24 -6 Q 8 16 -22 8 Z" fill="#1F3A40" />
            </g>
          )}

          {survivorShoot > 0 && (
            <g>
              <path
                d="M 895 570 L 895 455"
                fill="none"
                stroke="#F2C144"
                strokeWidth="18"
                strokeLinecap="round"
                strokeDasharray="140"
                strokeDashoffset={140 * (1 - survivorShoot)}
              />
              {birdsPop > 0.01 &&
                [
                  { dx: -115, dy: -45, bg: '#FAF6EE', bird: '#4A5568' },
                  { dx: 0, dy: -85, bg: '#659B5E', bird: '#FAF6EE' },
                  { dx: 105, dy: -35, bg: '#D65143', bird: '#FAF6EE' },
                ].map((item, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${895 + item.dx}, ${470 + item.dy + Math.sin(t * 7 + idx) * 4}) scale(${birdsPop})`}
                  >
                    <circle cx="0" cy="0" r="44" fill={item.bg} stroke="#FAF6EE" strokeWidth="5" filter="url(#paper-shadow)" />
                    <path d="M -18 8 Q -2 -18 18 -8 L 28 -10 L 18 3 Q 2 18 -18 8 Z" fill={item.bird} />
                  </g>
                ))}
            </g>
          )}
        </g>

        {/* Articulated Scissors */}
        {scissorSweep > 0 && scissorSweep < 1 && (
          <g transform={`translate(${lerp(90, 800, scissorSweep)}, 730)`} filter="url(#paper-shadow)">
            <g transform={`rotate(${-bladeAngle})`}>
              <polygon points="0,0 -82,-18 -90,0" fill="#DCE0E5" stroke="#525860" strokeWidth="3" />
              <circle cx="40" cy="18" r="22" fill="none" stroke="#CE3D33" strokeWidth="12" />
            </g>
            <g transform={`rotate(${bladeAngle})`}>
              <polygon points="0,0 -82,18 -90,0" fill="#BFC5CD" stroke="#525860" strokeWidth="3" />
              <circle cx="40" cy="-18" r="22" fill="none" stroke="#CE3D33" strokeWidth="12" />
            </g>
            <circle cx="0" cy="0" r="6" fill="#D6A438" stroke="#6E4909" strokeWidth="1.5" />
          </g>
        )}
      </g>
    );
  }

  // 21.75 - 27.85: Archaeopteryx Fossil Proof & Exact Word-Synced Callouts
  const slabPop = springPop(progressIn(t, 21.8, 22.4), 5.6, 13);
  const archPop = springPop(progressIn(t, 22.25, 22.9), 5.5, 12);

  const callouts = [
    { label: 'GIGI', color: '#CE3D33', x1: 715, y1: 1120, x2: 865, y2: 1005, at: 24.0 },
    { label: 'CAKAR', color: '#CE3D33', x1: 690, y1: 1285, x2: 855, y2: 1320, at: 24.8 },
    { label: 'SAYAP', color: '#4B8B46', x1: 615, y1: 1345, x2: 705, y2: 1500, at: 25.85 },
    { label: 'BULU', color: '#4B8B46', x1: 270, y1: 1200, x2: 155, y2: 1045, at: 26.65 },
  ];

  return (
    <g>
      <rect width="1080" height="1920" fill="url(#parchment-bg)" />
      <rect width="1080" height="1920" fill="url(#studio-spotlight)" />

      {/* Pinned Fossil Slab Card at Top */}
      <g transform={`translate(540, 485) scale(${slabPop * 0.95})`} filter="url(#paper-shadow)">
        <rect x="-250" y="-295" width="500" height="590" fill="#F7F2E6" rx="5" />
        <rect x="-215" y="-260" width="430" height="450" fill="#C4AD87" />
        <g stroke="#7A6141" strokeWidth="7" strokeLinecap="round" fill="none" opacity={0.88}>
          <path d="M -150 105 Q -50 28 28 -38 Q 72 -105 50 -160 L 92 -178" />
          <path d="M 10 -48 L -105 -135 L -50 -195" />
          <path d="M 30 -44 L 148 -110 L 115 -180" />
          <path d="M -32 28 L -50 115 L -22 155" />
        </g>
        <circle cx="0" cy="-275" r="12" fill="#CE3D33" />
        <rect x="-215" y="205" width="380" height="68" fill="#F4EFE4" stroke="#C9B99B" strokeWidth="2.5" transform="rotate(-1.5)" />
        <text x="-190" y="235" fill="#2A241E" fontSize="26" fontWeight="800" className="stage-font-display">
          Archaeopteryx
        </text>
        <text x="-190" y="261" fill="#CE3D33" fontSize="17" fontWeight="700" className="stage-font-mono">
          ±150 juta tahun lalu
        </text>
      </g>

      {/* Magnifying Glass Top-Right */}
      <g transform={`translate(${905 + Math.sin(t * 1.4) * 14}, ${260 + Math.cos(t * 1.2) * 12}) rotate(20)`} filter="url(#paper-shadow)">
        <rect x="-12" y="75" width="24" height="90" rx="10" fill="#598A54" />
        <circle cx="0" cy="0" r="76" fill="#D4E8EC" fillOpacity={0.55} stroke="#598A54" strokeWidth="16" />
      </g>

      {/* Articulated Archaeopteryx Center */}
      {archPop > 0.01 && (
        <PaperArchaeopteryx
          x={525}
          y={1240}
          scale={2.05 * archPop}
          wingFlap={Math.sin(t * 5.5) * 10}
          headNod={Math.sin(t * 4.5) * 6}
          tailWag={Math.sin(t * 4.5 - 0.8) * 6}
          showPins={layers.brassPins}
          showBorder={layers.whiteCutoutBorder}
        />
      )}

      {/* Outlined Anatomical Callouts */}
      {callouts.map((c) => {
        const p = easeOutCubic(progressIn(t, c.at, c.at + 0.35));
        if (p <= 0.01) return null;
        const labelScale = springPop(progressIn(p, 0.5, 1), 5.5, 13);
        return (
          <g key={c.label}>
            <line
              x1={c.x1}
              y1={c.y1}
              x2={lerp(c.x1, c.x2, p)}
              y2={lerp(c.y1, c.y2, p)}
              stroke={c.color}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx={c.x1} cy={c.y1} r={8 + Math.sin(t * 8) * 1.5} fill={c.color} />
            {p > 0.5 && (
              <g transform={`translate(${c.x2}, ${c.y2}) scale(${labelScale})`} filter="url(#paper-shadow-soft)">
                <OutlinedStageText
                  text={c.label}
                  x={0}
                  y={0}
                  fill={c.color}
                  outline="#FAF6EE"
                  outlineWidth={10}
                  fontSize={40}
                  textAnchor={c.x2 > 540 ? 'middle' : 'start'}
                />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

export function VerticalScene4Reveal({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);

  // 27.85 - 32.65: Spotlight Shadow Morph ("Jadi burung bukan sekadar kerabat, burung adalah dinosaurus!")
  if (t < 32.65) {
    const lampOn = t >= 27.9;
    const flicker = t >= 27.9 && t < 28.15 ? (Math.floor(t * 24) % 2 === 0 ? 0.35 : 1) : 1;
    const strikeP = easeOutCubic(progressIn(t, 29.45, 29.95));
    const showFinal = t >= 30.35;
    const morphP = easeInOutCubic(progressIn(t, 30.3, 31.35));
    const jawSnap = morphP > 0.45 ? 10 + Math.abs(Math.sin(t * 8.5)) * 22 : 0;

    return (
      <g>
        <rect width="1080" height="1920" fill="#3B2918" />
        <rect x="0" y="1380" width="1080" height="540" fill="#2A1C10" />

        {lampOn && (
          <g opacity={flicker}>
            <polygon points="180,620 1080,460 1080,1520 180,735" fill="url(#lamp-cone)" />
            {[
              [340, 740], [520, 660], [720, 820], [450, 960], [820, 1040], [610, 1140],
            ].map(([dx, dy], i) => (
              <circle
                key={i}
                cx={dx + Math.sin(t * 1.6 + i) * 16}
                cy={dy + Math.cos(t * 1.2 + i * 2) * 14}
                r={3 + (i % 2)}
                fill="#FFF7D6"
                opacity={0.48 + 0.35 * Math.sin(t * 3 + i)}
              />
            ))}
          </g>
        )}

        {/* Articulated Desk Lamp on Left */}
        <g transform="translate(135, 1410)" filter="url(#paper-shadow)">
          <ellipse cx="0" cy="0" rx="85" ry="18" fill="#2B5B63" />
          <rect x="-15" y="-360" width="22" height="360" rx="7" fill="#36717B" transform="rotate(-10)" />
          <rect x="-55" y="-700" width="20" height="340" rx="7" fill="#36717B" transform="rotate(24)" />
          <g transform="translate(45, -735) rotate(18)">
            <path d="M -24 -34 L 54 -48 L 68 54 L -20 34 Z" fill="#2B5B63" stroke="#F5EFE3" strokeWidth="5" strokeLinejoin="round" />
            {lampOn && <ellipse cx="60" cy="2" rx="11" ry="34" fill="#FFF7C2" opacity={flicker} />}
          </g>
          <BrassPin cx={-2} cy={-16} r={6} visible={layers.brassPins} />
          <BrassPin cx={-56} cy={-355} r={6} visible={layers.brassPins} />
          <BrassPin cx={25} cy={-710} r={6} visible={layers.brassPins} />
        </g>

        {/* Towering Wall Shadow Behind Chicken */}
        {lampOn && (
          <g opacity={0.86 * flicker}>
            {morphP < 0.52 && (
              <g
                opacity={1 - Math.max(0, (morphP - 0.35) / 0.17)}
                transform={`translate(690, 1020) scale(${lerp(2.7, 2.0, morphP * 2)})`}
              >
                <PaperChicken
                  x={0}
                  y={0}
                  scale={1}
                  headTilt={Math.sin(t * 4) * 5}
                  silhouetteOnly={true}
                  silhouetteFill="#1D1209"
                  showPins={false}
                  showBorder={false}
                />
              </g>
            )}
            {morphP >= 0.38 && (
              <g
                opacity={Math.min(1, (morphP - 0.38) / 0.22)}
                transform={`translate(665, 985) scale(${lerp(1.5, 2.35, (morphP - 0.38) / 0.62)})`}
              >
                <PaperTRex
                  x={0}
                  y={0}
                  scale={1}
                  jawOpen={jawSnap}
                  tailSway={Math.sin(t * 4) * 6}
                  silhouetteOnly={true}
                  silhouetteFill="#1D1209"
                  showPins={false}
                  showBorder={false}
                />
              </g>
            )}
          </g>
        )}

        {/* Spotlighted Chicken */}
        <PaperChicken
          x={405}
          y={1285}
          scale={1.75}
          headTilt={Math.sin(t * 5) * 6}
          wingAngle={Math.sin(t * 6.8 - 0.5) * 9}
          tailLag={Math.sin(t * 5 - 1) * 8}
          showPins={layers.brassPins}
          showBorder={layers.whiteCutoutBorder}
        />

        {!showFinal && (
          <g>
            <CutoutTextWord
              text="KERABAT?"
              cx={540}
              cy={320}
              t={t}
              startTime={28.5}
              stagger={0.04}
              letterWidth={76}
              letterHeight={94}
              fontSize={58}
              gap={8}
              seed={9}
              boil={boil}
            />
            {strikeP > 0 && (
              <line
                x1="150"
                y1="320"
                x2={lerp(150, 930, strikeP)}
                y2="320"
                stroke="#E03E36"
                strokeWidth="16"
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {showFinal && (
          <g>
            <CutoutTextWord
              text="BURUNG ="
              cx={540}
              cy={265}
              t={t}
              startTime={30.35}
              stagger={0.03}
              letterWidth={72}
              letterHeight={88}
              fontSize={56}
              gap={7}
              seed={11}
              boil={boil}
            />
            <CutoutTextWord
              text="DINOSAURUS"
              cx={540}
              cy={375}
              t={t}
              startTime={30.75}
              stagger={0.03}
              letterWidth={72}
              letterHeight={88}
              fontSize={56}
              gap={7}
              seed={13}
              boil={boil}
            />
          </g>
        )}
      </g>
    );
  }

  // 32.65 - 36.60: Flock Wipe into Side-by-Side Tall Species Jars ("Kini ada 11.000 spesiesnya, mengalahkan mamalia.")
  const flockProgress = progressIn(t, 32.65, 33.35);
  const jarsPop = springPop(progressIn(t, 32.85, 33.45), 5.8, 13);
  const birdFillP = easeOutCubic(progressIn(t, 33.3, 34.65));
  const mammalFillP = easeOutCubic(progressIn(t, 34.8, 36.15));

  const birdCount = Math.round(birdFillP * 11) * 1000;
  const mammalCount = Math.round(mammalFillP * 68) * 100;
  const birdColors = ['#CE4A40', '#2E86AB', '#E8B238', '#578355', '#8C5E96', '#D97236'];

  return (
    <g>
      <rect width="1080" height="1920" fill="url(#parchment-bg)" />
      <rect width="1080" height="1920" fill="url(#studio-spotlight)" />

      {/* Header Callout */}
      <CutoutTextWord
        text="SPESIES HIDUP"
        cx={540}
        cy={265}
        t={t}
        startTime={32.9}
        stagger={0.03}
        letterWidth={64}
        letterHeight={78}
        fontSize={48}
        gap={6}
        seed={6}
        boil={boil}
      />

      {/* Left Jar: SPESIES BURUNG */}
      <g transform={`translate(295, 1030) scale(${jarsPop})`} filter="url(#paper-shadow)">
        <rect x="-160" y="-420" width="320" height="86" rx="6" fill="#FAF6EE" stroke="#2A241E" strokeWidth="5" />
        <text x="0" y="-362" textAnchor="middle" fill="#C93B32" fontSize="48" fontWeight="800" className="stage-font-mono">
          ±{birdCount.toLocaleString('id-ID')}
        </text>
        <rect x="-180" y="-260" width="360" height="540" rx="40" fill="#EAE2D0" fillOpacity={0.62} stroke="#F8F4EA" strokeWidth="10" />
        <rect x="-140" y="-305" width="280" height="48" rx="10" fill="#D5C8B0" stroke="#A6957A" strokeWidth="5" />

        {Array.from({ length: Math.floor(birdFillP * 32) }).map((_, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const bx = -115 + col * 76 + (row % 2 === 0 ? 8 : -8);
          const by = 235 - row * 60;
          return (
            <path
              key={i}
              d="M -22 10 Q -10 -20 18 -8 L 30 -10 L 20 5 Q 0 22 -22 10 Z"
              fill={birdColors[i % birdColors.length]}
              transform={`translate(${bx}, ${by}) rotate(${((i * 19) % 24) - 12})`}
            />
          );
        })}

        <OutlinedStageText text="BURUNG" x={0} y={355} fill="#1F1914" outline="#FAF6EE" outlineWidth={9} fontSize={44} />
      </g>

      {/* Right Jar: SPESIES MAMALIA */}
      <g transform={`translate(785, 1030) scale(${jarsPop})`} filter="url(#paper-shadow)">
        <rect x="-160" y="-420" width="320" height="86" rx="6" fill="#FAF6EE" stroke="#2A241E" strokeWidth="5" />
        <text x="0" y="-362" textAnchor="middle" fill="#1F1914" fontSize="48" fontWeight="800" className="stage-font-mono">
          ±{mammalCount.toLocaleString('id-ID')}
        </text>
        <rect x="-180" y="-260" width="360" height="540" rx="40" fill="#EAE2D0" fillOpacity={0.62} stroke="#F8F4EA" strokeWidth="10" />
        <rect x="-140" y="-305" width="280" height="48" rx="10" fill="#D5C8B0" stroke="#A6957A" strokeWidth="5" />

        {Array.from({ length: Math.floor(mammalFillP * 20) }).map((_, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const mx = -115 + col * 76 + (row % 2 === 0 ? -6 : 6);
          const my = 235 - row * 60;
          const mammalPalette = ['#7D5E46', '#9E7F64', '#5A4A3D', '#B3987E'];
          return (
            <g key={i} transform={`translate(${mx}, ${my}) scale(1.15)`}>
              <ellipse cx="0" cy="4" rx="18" ry="11" fill={mammalPalette[i % 4]} />
              <circle cx="14" cy="-4" r="8" fill={mammalPalette[i % 4]} />
              <polygon points="10,-10 14,-20 18,-10" fill={mammalPalette[i % 4]} />
            </g>
          );
        })}

        <OutlinedStageText text="MAMALIA" x={0} y={355} fill="#1F1914" outline="#FAF6EE" outlineWidth={9} fontSize={44} />
      </g>

      {/* Flock Wipe */}
      {flockProgress > 0 && flockProgress < 1 && (
        <g transform={`translate(${lerp(1220, -680, flockProgress)}, 0)`}>
          {Array.from({ length: 26 }).map((_, i) => {
            const fy = 120 + (i * 68) % 1660;
            const fx = (i * 83) % 580;
            const wingDip = Math.sin(t * 28 + i) * 20;
            return (
              <g key={i} transform={`translate(${fx}, ${fy}) scale(${0.95 + (i % 3) * 0.4})`}>
                <path d="M -50 0 Q -15 -30 22 -8 L 48 -12 L 26 8 Q -10 26 -50 0 Z" fill="#1D1712" />
                <path d={`M -10 -5 Q 10 ${-45 + wingDip} 32 -12`} fill="#1D1712" />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
}

export function VerticalScene5Loop({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boil = paperBoilFrame(t, layers.stopMotionCadence, 8);
  const tornFilter = layers.whiteCutoutBorder ? 'url(#torn-paper)' : undefined;

  const sunRise = easeOutCubic(progressIn(t, 36.6, 39.2));
  const hopP = progressIn(t, 36.7, 37.65);
  const hopArcY = hopP > 0 && hopP < 1 ? -Math.sin(hopP * Math.PI) * 195 : 0;
  const chickenX = lerp(430, 680, easeInOutCubic(hopP));
  const chickenY = lerp(650, 1020, easeInOutCubic(hopP)) + hopArcY;

  const jumpStretch =
    hopP > 0.05 && hopP < 0.85
      ? Math.sin(hopP * Math.PI) * 0.24
      : hopP >= 0.85 && hopP < 1
      ? -Math.sin(((hopP - 0.85) / 0.15) * Math.PI) * 0.26
      : 0;
  const { sx: chSx, sy: chSy } = squashStretch(jumpStretch);

  const punahFade = t < 37.8 ? 0 : t < 38.85 ? 1 : 1 - progressIn(t, 38.85, 39.25);
  const strikePunah = easeOutCubic(progressIn(t, 38.25, 38.65));

  // Crow windup (39.5..41.0) -> Big Crow Blast (41.05..42.1)
  const windupP = easeInOutCubic(progressIn(t, 39.6, 40.95));
  const crowBlast = progressIn(t, 41.02, 42.15);
  const crowCycle = crowBlast > 0 && crowBlast < 1 ? Math.sin(crowBlast * Math.PI) : 0;
  const headThrow = -windupP * 14 - crowCycle * 30;

  // Seamless loop wipe at 42.15 - 43.72 ("Yang ujung-ujungnya...") back to plate!
  const loopBlend = easeInOutCubic(progressIn(t, 42.15, 43.55));

  return (
    <g>
      <rect width="1080" height="1920" fill="url(#parchment-bg)" />
      <rect width="1080" height="1920" fill="url(#studio-spotlight)" />

      {/* Rising Sun Top-Right */}
      <g transform={`translate(830, ${lerp(560, 410, sunRise)}) rotate(${(t - 36.6) * 14})`} filter="url(#paper-shadow-soft)">
        {Array.from({ length: 16 }).map((_, i) => (
          <polygon key={i} points="-20,-155 20,-155 0,-215" fill="#E8B238" transform={`rotate(${i * 22.5})`} />
        ))}
        <circle cx="0" cy="0" r="148" fill="#F2C344" stroke="#FAF6EE" strokeWidth="9" />
      </g>

      {/* Rolling Green Torn-Paper Hills */}
      <g filter={tornFilter}>
        <path d="M -20 1080 Q 280 960 580 1080 T 1100 1020 L 1100 1940 L -20 1940 Z" fill="#709B4B" stroke="#F5EFE3" strokeWidth="7" />
        <path d="M -20 1290 Q 380 1210 780 1290 T 1100 1245 L 1100 1940 L -20 1940 Z" fill="#577E39" stroke="#F5EFE3" strokeWidth="6" />
      </g>

      {/* Red Wooden Barn with Roaring T-Rex Shadow */}
      <g transform="translate(300, 995)" filter="url(#paper-shadow)">
        <polygon points="-245,-10 0,-195 245,-10 220,245 -220,245" fill="#9E312B" stroke="#F5EFE3" strokeWidth="8" strokeLinejoin="round" />
        <polyline points="-260,-2 0,-205 260,-2" fill="none" stroke="#FAF6EE" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="-66" y="55" width="132" height="190" fill="#822520" stroke="#FAF6EE" strokeWidth="7" />
        <line x1="-66" y1="55" x2="66" y2="245" stroke="#FAF6EE" strokeWidth="7" />
        <line x1="66" y1="55" x2="-66" y2="245" stroke="#FAF6EE" strokeWidth="7" />

        <g transform="translate(-15, 110) scale(1.12)" opacity={0.5 + crowCycle * 0.36}>
          <PaperTRex
            x={0}
            y={0}
            scale={1}
            jawOpen={10 + crowCycle * 32}
            tailSway={Math.sin(t * 4) * 5}
            silhouetteOnly={true}
            silhouetteFill="#2A0C0A"
            showPins={false}
            showBorder={false}
          />
        </g>
      </g>

      {/* Foreground Wooden Fence */}
      <g transform="translate(710, 1210)" filter="url(#paper-shadow)">
        <rect x="-320" y="-42" width="660" height="32" rx="4" fill="#8E5F34" stroke="#F5EFE3" strokeWidth="5" />
        <rect x="-320" y="38" width="660" height="32" rx="4" fill="#7D522B" stroke="#F5EFE3" strokeWidth="5" />
        {[-240, -100, 40, 180, 320].map((px) => (
          <g key={px} transform={`translate(${px}, 0)`}>
            <polygon points="-26,-80 0,-105 26,-80 26,130 -26,130" fill="#9E6C3E" stroke="#F5EFE3" strokeWidth="5" />
          </g>
        ))}
      </g>

      {/* Chicken Perched on Fence */}
      <PaperChicken
        x={chickenX}
        y={chickenY}
        scale={1.65 * (1 + crowCycle * 0.1)}
        squashX={chSx}
        squashY={chSy}
        flipX={false}
        headTilt={headThrow + Math.sin(t * 6) * 4}
        wingAngle={-crowCycle * 32 + Math.sin(t * 8 - 0.5) * 7}
        tailLag={crowCycle * 20 + Math.sin(t * 6 - 1) * 6}
        combWobble={crowCycle * 15}
        beakOpen={crowCycle * 28}
        blink={(t % 2.8) > 2.65}
        showPins={layers.brassPins}
        showBorder={layers.whiteCutoutBorder}
      />

      {crowCycle > 0.15 && (
        <g transform="translate(795, 895)" stroke="#FAF6EE" strokeWidth="7" fill="none" strokeLinecap="round" opacity={crowCycle}>
          <path d="M 18 -20 Q 36 0 18 20" />
          <path d="M 42 -36 Q 68 0 42 36" />
          <path d="M 68 -50 Q 98 0 68 50" />
        </g>
      )}

      {punahFade > 0.01 && (
        <g opacity={punahFade}>
          <CutoutTextWord
            text="PUNAH?"
            cx={540}
            cy={310}
            t={t}
            startTime={37.85}
            stagger={0.04}
            letterWidth={82}
            letterHeight={102}
            fontSize={64}
            gap={9}
            seed={14}
            boil={boil}
          />
          {strikePunah > 0 && (
            <line
              x1="210"
              y1="310"
              x2={lerp(210, 870, strikePunah)}
              y2="310"
              stroke="#E03E36"
              strokeWidth="16"
              strokeLinecap="round"
            />
          )}
        </g>
      )}

      {t >= 41.0 && loopBlend < 0.72 && (
        <CutoutTextWord
          text="KUKURUYUK!"
          cx={540}
          cy={285}
          t={t}
          startTime={41.05}
          stagger={0.028}
          letterWidth={76}
          letterHeight={94}
          fontSize={58}
          gap={7}
          seed={19}
          boil={boil}
          highlightColors={[
            { bg: '#EAB844', text: '#1C1815' },
            { bg: '#D1463B', text: '#FAF6EE' },
            { bg: '#FAF5E8', text: '#1C1815' },
          ]}
        />
      )}

      {/* Seamless Loop Reset Into Scene 00 Title Plate */}
      {loopBlend > 0 && (
        <g opacity={loopBlend}>
          <rect width="1080" height="1920" fill="url(#parchment-bg)" />
          <rect width="1080" height="1920" fill="url(#studio-spotlight)" />
          <g transform="translate(0, 1285)">
            <rect x="0" y="0" width="1080" height="635" fill="url(#gingham-red)" opacity={0.92} />
            <rect x="0" y="0" width="1080" height="12" fill="#E6DAC2" opacity={0.9} />
          </g>
          <g transform="translate(540, 1370)" filter="url(#paper-shadow)">
            <ellipse cx="0" cy="0" rx="335" ry="155" fill="#FAF6EE" stroke="#E5DEC9" strokeWidth="5" />
            <ellipse cx="0" cy="5" rx="255" ry="104" fill="#EFE8D7" stroke="#DFD6C0" strokeWidth="3" />
          </g>
        </g>
      )}
    </g>
  );
}
