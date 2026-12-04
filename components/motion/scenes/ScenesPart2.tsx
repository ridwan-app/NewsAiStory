'use client';

import React from 'react';
import { OutlinedStageText, PaperArchaeopteryx } from '@/components/motion/CutoutPrimitives';
import {
  StageLayersConfig,
  easeInCubic,
  easeInOutCubic,
  easeOutCubic,
  lerp,
  progressIn,
  springPop,
} from '@/lib/timeline';

export function Scene4EvolutionTree({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const growP = easeOutCubic(progressIn(t, 23.1, 24.6));
  const scissorSweep = progressIn(t, 24.75, 26.35);
  const zoomSurvivor = easeInOutCubic(progressIn(t, 26.5, 27.7));
  const tornFilter = layers.whiteCutoutBorder ? 'url(#torn-paper)' : undefined;

  const branches = [
    { xEnd: 230, label: 'Sauropod', cutAt: 24.85 },
    { xEnd: 375, label: 'Ankylosaur', cutAt: 25.15 },
    { xEnd: 520, label: 'Triceratops', cutAt: 25.45 },
    { xEnd: 665, label: 'Stegosaur', cutAt: 25.75 },
    { xEnd: 810, label: 'T-Rex', cutAt: 26.05 },
  ];

  const survivorGrowth = easeOutCubic(progressIn(t, 26.8, 28.5));
  const birdsPop = springPop(progressIn(t, 28.35, 29.2), 5.5, 13);

  const camScale = lerp(1, 1.38, zoomSurvivor);
  const camTx = lerp(0, -275, zoomSurvivor);
  const camTy = lerp(0, 88, zoomSurvivor);

  // Scissor blade snapping angle
  const snipCycle = Math.abs(Math.sin(t * 28));
  const bladeAngle = lerp(4, 24, snipCycle);

  return (
    <g>
      {/* Stratified Earth Backdrop */}
      <rect width="1280" height="720" fill="#6F4C28" />
      <rect width="1280" height="720" fill="url(#studio-spotlight)" />
      <g filter={tornFilter}>
        <path d="M -20 0 L 1300 0 L 1300 265 Q 640 280 -20 265 Z" fill="#C9A875" />
        <path d="M -20 265 Q 640 280 1300 265 L 1300 410 Q 640 425 -20 410 Z" fill="#9D7344" stroke="#E8DEC8" strokeWidth="4" />
        <path d="M -20 410 Q 640 425 1300 410 L 1300 560 Q 640 575 -20 560 Z" fill="#7D562E" stroke="#E8DEC8" strokeWidth="4" />
      </g>

      <g transform={`translate(640, 360) scale(${camScale}) translate(${camTx - 640}, ${camTy - 360})`}>
        {/* 66 JUTA TAHUN LALU Extinction Boundary */}
        <line x1="0" y1="270" x2="1280" y2="270" stroke="#221910" strokeWidth="5" strokeDasharray="12 8" />
        <OutlinedStageText
          text="66 JUTA TAHUN LALU"
          x={135}
          y={255}
          fill="#FAF6EE"
          outline="#221910"
          outlineWidth={6}
          fontSize={18}
        />

        {/* 5 Non-Avian Branches */}
        {branches.map((b, i) => {
          const isCut = t >= b.cutAt;
          const cutP = isCut ? progressIn(t, b.cutAt, b.cutAt + 0.72) : 0;
          const dropY = easeInCubic(cutP) * 440;
          const cutRot = cutP * ((i % 2 === 0 ? -1 : 1) * 16);
          const fadeOp = isCut ? 1 - progressIn(t, b.cutAt + 0.18, b.cutAt + 0.75) : 1;
          const pathD = `M 590 700 C 590 480, ${b.xEnd} 460, ${b.xEnd} 175`;

          return (
            <g
              key={b.label}
              opacity={fadeOp}
              transform={`translate(${b.xEnd}, 270) rotate(${cutRot}) translate(${-b.xEnd}, ${-270 + dropY})`}
            >
              <path
                d={pathD}
                fill="none"
                stroke="#FAF6EE"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray="650"
                strokeDashoffset={650 * (1 - growP)}
              />
              {growP > 0.72 && (
                <g transform={`translate(${b.xEnd}, 158)`} filter="url(#paper-shadow)">
                  <circle cx="0" cy="0" r="46" fill="#F4EFE4" stroke="#4D3D2D" strokeWidth="4" />
                  <path d="M -22 10 L -8 -12 L 18 -14 L 26 -2 L 10 8 L 8 20 L -16 20 Z" fill="#3B342D" />
                  <text x="0" y="36" textAnchor="middle" fill="#4D3D2D" fontSize="10" fontWeight="700" className="stage-font-mono">
                    {b.label.toUpperCase()}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Surviving Golden-Yellow Avian Branch */}
        <g>
          <path
            d="M 590 700 C 610 470, 960 440, 960 175"
            fill="none"
            stroke="#F2C144"
            strokeWidth="15"
            strokeLinecap="round"
            strokeDasharray="720"
            strokeDashoffset={720 * (1 - growP)}
          />
          {growP > 0.72 && (
            <g transform="translate(960, 270)">
              <circle cx="0" cy="0" r="38" fill="#5CB2BD" stroke="#FAF6EE" strokeWidth="5" />
              <path d="M -16 6 Q 0 -18 18 -4 Q 6 12 -16 6 Z" fill="#1F3A40" />
            </g>
          )}

          {survivorGrowth > 0 && (
            <>
              <path
                d="M 960 180 L 960 55"
                fill="none"
                stroke="#F2C144"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray="140"
                strokeDashoffset={140 * (1 - survivorGrowth)}
              />
              {birdsPop > 0.01 &&
                [
                  { dx: -115, dy: -65, bg: '#FAF6EE', bird: '#4A5568' },
                  { dx: 0, dy: -85, bg: '#659B5E', bird: '#FAF6EE' },
                  { dx: 115, dy: -65, bg: '#D65143', bird: '#FAF6EE' },
                ].map((item, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${960 + item.dx}, ${125 + item.dy + Math.sin(t * 7 + idx) * 3}) scale(${birdsPop})`}
                  >
                    <line x1={-item.dx * 0.8} y1={65} x2={0} y2={0} stroke="#F2C144" strokeWidth="8" />
                    <circle cx="0" cy="0" r="36" fill={item.bg} stroke="#FAF6EE" strokeWidth="4" filter="url(#paper-shadow)" />
                    <path d="M -14 6 Q -2 -14 14 -6 L 22 -8 L 14 2 Q 2 14 -14 6 Z" fill={item.bird} />
                  </g>
                ))}
            </>
          )}
        </g>

        {/* Feathered Small Dinosaur on surviving branch */}
        {survivorGrowth > 0.25 && (
          <g transform={`translate(918, 175) scale(${springPop(progressIn(t, 27.05, 27.65), 5.5, 13) * 0.74})`}>
            <PaperArchaeopteryx
              x={0}
              y={0}
              scale={0.8}
              wingFlap={Math.sin(t * 11) * 16}
              tailWag={Math.sin(t * 8 - 0.8) * 6}
              showPins={layers.brassPins}
              showBorder={layers.whiteCutoutBorder}
            />
          </g>
        )}

        {/* Articulated 2-Blade Steel Scissors */}
        {scissorSweep > 0 && scissorSweep < 1 && (
          <g transform={`translate(${lerp(180, 860, scissorSweep)}, 270)`} filter="url(#paper-shadow)">
            <g transform={`rotate(${-bladeAngle})`}>
              <polygon points="0,0 -60,-13 -66,0" fill="#DCE0E5" stroke="#525860" strokeWidth="2" />
              <circle cx="30" cy="14" r="16" fill="none" stroke="#CE3D33" strokeWidth="9" />
            </g>
            <g transform={`rotate(${bladeAngle})`}>
              <polygon points="0,0 -60,13 -66,0" fill="#BFC5CD" stroke="#525860" strokeWidth="2" />
              <circle cx="30" cy="-14" r="16" fill="none" stroke="#CE3D33" strokeWidth="9" />
            </g>
            <circle cx="0" cy="0" r="4.5" fill="#D6A438" stroke="#6E4909" strokeWidth="1" />
          </g>
        )}
      </g>
    </g>
  );
}

export function Scene5Archaeopteryx({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const slideZoom = easeInOutCubic(progressIn(t, 34.0, 35.1));
  const slabScale = springPop(progressIn(t, 30.2, 30.85), 5.8, 13);
  const archPop = springPop(progressIn(t, 32.3, 33.0), 5.5, 12);

  const callouts = [
    { label: 'GIGI', color: '#CE3D33', x1: 682, y1: 235, x2: 790, y2: 185, at: 35.0 },
    { label: 'CAKAR', color: '#CE3D33', x1: 660, y1: 392, x2: 790, y2: 375, at: 35.75 },
    { label: 'EKOR BERTULANG', color: '#CE3D33', x1: 380, y1: 335, x2: 265, y2: 455, at: 36.45 },
    { label: 'SAYAP', color: '#4B8B46', x1: 615, y1: 428, x2: 755, y2: 525, at: 37.15 },
    { label: 'BULU', color: '#4B8B46', x1: 310, y1: 270, x2: 205, y2: 195, at: 37.85 },
  ];

  const sceneShiftX = lerp(0, -345, slideZoom);
  const sceneZoom = lerp(1.0, 1.28, slideZoom);

  return (
    <g>
      <rect width="1280" height="720" fill="url(#parchment-bg)" />
      <rect width="1280" height="720" fill="url(#studio-spotlight)" />

      <g transform={`translate(640, 360) scale(${sceneZoom}) translate(${sceneShiftX - 640}, -360)`}>
        {/* Yellow Pencil top-left */}
        <g transform="translate(85, 70) rotate(28)" filter="url(#paper-shadow)">
          <rect x="0" y="-12" width="165" height="24" fill="#F2C144" rx="2" />
          <rect x="-20" y="-12" width="22" height="24" fill="#D97268" rx="3" />
          <polygon points="165,-12 198,0 165,12" fill="#E8DEC8" />
          <polygon points="186,-4 198,0 186,4" fill="#2A2622" />
        </g>

        {/* Pinned Fossil Slab Photo with Masking Tape */}
        <g transform={`translate(405, 340) scale(${slabScale})`} filter="url(#paper-shadow)">
          <rect x="-215" y="-275" width="430" height="550" fill="#F7F2E6" rx="4" />
          <rect x="-185" y="-245" width="370" height="430" fill="#C4AD87" />
          {/* Masking tape corners */}
          <rect x="-230" y="-268" width="64" height="20" fill="#E9DFC6" opacity={0.85} transform="rotate(-35 -198 -258)" />
          <rect x="166" y="-268" width="64" height="20" fill="#E9DFC6" opacity={0.85} transform="rotate(35 198 -258)" />

          {/* Engraved Fossil Skeleton */}
          <g stroke="#7A6141" strokeWidth="6" strokeLinecap="round" fill="none" opacity={0.88}>
            <path d="M -135 95 Q -45 25 25 -35 Q 65 -95 45 -145 L 82 -162" />
            {[-25, -10, 5, 20].map((o, i) => (
              <path key={i} d={`M ${o} ${-20 - o * 0.4} Q ${o - 25} ${5 - o * 0.4} ${o - 15} ${32 - o * 0.4}`} strokeWidth="4" />
            ))}
            <path d="M 10 -45 L -95 -125 L -45 -180" />
            <path d="M 28 -40 L 135 -100 L 105 -165" />
            <path d="M -30 25 L -45 105 L -20 140" />
            <path d="M -15 35 L 15 112 L 42 142" />
          </g>
          <g stroke="#A68C64" strokeWidth="2.5" opacity={0.6}>
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={i} x1={-125 + i * 16} y1={-160 + i * 10} x2={-150 + i * 15} y2={-95 + i * 10} />
            ))}
          </g>
          <circle cx="0" cy="-258" r="10" fill="#CE3D33" />
          <rect x="-195" y="198" width="335" height="62" fill="#F4EFE4" stroke="#C9B99B" strokeWidth="2" transform="rotate(-1.5)" />
          <text x="-175" y="224" fill="#2A241E" fontSize="22" fontWeight="800" className="stage-font-display">
            Archaeopteryx
          </text>
          <text x="-175" y="247" fill="#CE3D33" fontSize="15" fontWeight="700" className="stage-font-mono">
            ±150 juta tahun lalu
          </text>
        </g>

        {/* Green Magnifying Glass top-right */}
        <g transform="translate(1110, 145) rotate(20)" filter="url(#paper-shadow)">
          <rect x="-10" y="68" width="20" height="82" rx="8" fill="#598A54" />
          <circle cx="0" cy="0" r="68" fill="#D4E8EC" fillOpacity={0.55} stroke="#598A54" strokeWidth="14" />
          <path d="M -35 -25 Q -15 -45 12 -38" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity={0.8} />
        </g>

        {/* Articulated Paper Archaeopteryx */}
        {archPop > 0.01 && (
          <PaperArchaeopteryx
            x={940}
            y={385}
            scale={1.58 * archPop}
            wingFlap={Math.sin(t * 5.2) * 9}
            headNod={Math.sin(t * 4.2) * 6}
            tailWag={Math.sin(t * 4.2 - 0.8) * 5}
            showPins={layers.brassPins}
            showBorder={layers.whiteCutoutBorder}
          />
        )}
      </g>

      {/* Sequential Callout Lines & Labels */}
      {slideZoom > 0.7 &&
        callouts.map((c) => {
          const p = easeOutCubic(progressIn(t, c.at, c.at + 0.45));
          if (p <= 0.01) return null;
          const labelScale = springPop(progressIn(p, 0.6, 1), 5.5, 13);
          return (
            <g key={c.label}>
              <line
                x1={c.x1}
                y1={c.y1}
                x2={lerp(c.x1, c.x2, p)}
                y2={lerp(c.y1, c.y2, p)}
                stroke={c.color}
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx={c.x1} cy={c.y1} r={6 + Math.sin(t * 8) * 1.2} fill={c.color} />
              {p > 0.55 && (
                <g transform={`translate(${c.x2}, ${c.y2}) scale(${labelScale})`} filter="url(#paper-shadow-soft)">
                  <OutlinedStageText
                    text={c.label}
                    x={c.x2 > 500 ? 12 : -12}
                    y={10}
                    fill={c.color}
                    outline="#FAF6EE"
                    outlineWidth={8}
                    fontSize={30}
                    textAnchor={c.x2 > 500 ? 'start' : 'end'}
                  />
                </g>
              )}
            </g>
          );
        })}
    </g>
  );
}

export function Scene6AnatomyTable({ t, layers }: { t: number; layers: StageLayersConfig }) {
  const boardPop = springPop(progressIn(t, 39.0, 39.6), 6.2, 13);

  const rows = [
    { label: 'Tulang Berongga', checkAt: 41.1 },
    { label: 'Tulang Garpu', checkAt: 41.75 },
    { label: 'Bulu', checkAt: 42.4 },
    { label: 'Mengerami Telur', checkAt: 43.05 },
  ];

  return (
    <g>
      <rect width="1280" height="720" fill="url(#parchment-bg)" />
      <rect width="1280" height="720" fill="url(#studio-spotlight)" />

      <g transform={`translate(640, 360) scale(${boardPop}) translate(-640, -360)`} filter="url(#paper-shadow)">
        <rect x="135" y="42" width="1010" height="636" rx="10" fill="url(#wood-frame)" />
        {/* Brass Corner Brackets */}
        {[
          [150, 57],
          [1130, 57],
          [150, 663],
          [1130, 663],
        ].map(([bx, by], i) => (
          <circle key={i} cx={bx} cy={by} r="6" fill="#D6A438" stroke="#6E4909" strokeWidth="1.5" />
        ))}
        <rect x="165" y="72" width="950" height="576" rx="4" fill="#EFE8D8" />

        {/* Header Row */}
        <g transform="translate(0, 80)">
          <rect x="185" y="8" width="415" height="62" fill="#F8F4EA" stroke="#8C6239" strokeWidth="2.5" />
          <path d="M 225 52 L 245 26 L 285 22 L 296 32 L 274 38 L 265 56 L 238 56 Z" fill="#2A221B" />
          <text x="415" y="51" textAnchor="middle" fill="#2A221B" fontSize="34" fontWeight="800" className="stage-font-display">
            DINOSAURUS
          </text>

          <rect x="680" y="8" width="415" height="62" fill="#F8F4EA" stroke="#8C6239" strokeWidth="2.5" />
          <path d="M 730 48 Q 748 22 775 28 L 788 26 L 778 36 Q 762 56 730 48 Z" fill="#2A221B" />
          <text x="895" y="51" textAnchor="middle" fill="#2A221B" fontSize="34" fontWeight="800" className="stage-font-display">
            BURUNG
          </text>
        </g>

        {/* 4 Comparison Rows */}
        {rows.map((row, idx) => {
          const y = 175 + idx * 116;
          const rowReveal = easeOutCubic(progressIn(t, 39.4 + idx * 0.35, 39.95 + idx * 0.35));
          const checkScale = springPop(progressIn(t, row.checkAt, row.checkAt + 0.4), 5.0, 14);

          return (
            <g key={row.label} opacity={rowReveal}>
              <rect x="185" y={y} width="415" height="98" fill="#E6DBC4" stroke="#8C6239" strokeWidth="2" />
              <rect x="680" y={y} width="415" height="98" fill="#E6DBC4" stroke="#8C6239" strokeWidth="2" />

              <rect x="622" y={y + 36} width="36" height="9" rx="2" fill="#E4B143" />
              <rect x="622" y={y + 52} width="36" height="9" rx="2" fill="#E4B143" />

              {idx === 0 && (
                <>
                  <g transform={`translate(335, ${y + 49})`}>
                    <circle cx="0" cy="0" r="32" fill="#6D5031" stroke="#3E2A16" strokeWidth="3" />
                    <polygon points="0,-24 22,10 -22,10" fill="none" stroke="#E8DEC8" strokeWidth="3" />
                    <line x1="-22" y1="-8" x2="22" y2="-8" stroke="#E8DEC8" strokeWidth="2.5" />
                    <rect x="52" y="-10" width="95" height="20" rx="6" fill="#C9A875" />
                    <circle cx="52" cy="-10" r="9" fill="#C9A875" />
                    <circle cx="52" cy="10" r="9" fill="#C9A875" />
                    <circle cx="147" cy="-10" r="9" fill="#C9A875" />
                    <circle cx="147" cy="10" r="9" fill="#C9A875" />
                  </g>
                  <g transform={`translate(830, ${y + 49})`}>
                    <circle cx="0" cy="0" r="32" fill="#A6A6A6" stroke="#4D4D4D" strokeWidth="3" />
                    <polygon points="0,-24 22,10 -22,10" fill="none" stroke="#FAF6EE" strokeWidth="3" />
                    <line x1="-22" y1="-8" x2="22" y2="-8" stroke="#FAF6EE" strokeWidth="2.5" />
                    <rect x="52" y="-10" width="95" height="20" rx="6" fill="#FAF6EE" />
                    <circle cx="52" cy="-10" r="9" fill="#FAF6EE" />
                    <circle cx="52" cy="10" r="9" fill="#FAF6EE" />
                    <circle cx="147" cy="-10" r="9" fill="#FAF6EE" />
                    <circle cx="147" cy="10" r="9" fill="#FAF6EE" />
                  </g>
                </>
              )}

              {idx === 1 && (
                <>
                  <g transform={`translate(392, ${y + 49})`}>
                    <path d="M -38 -30 Q -25 32 0 34 Q 25 32 38 -30" fill="none" stroke="#C9A875" strokeWidth="14" strokeLinecap="round" />
                  </g>
                  <g transform={`translate(888, ${y + 49})`}>
                    <path d="M -38 -30 Q -25 32 0 34 Q 25 32 38 -30" fill="none" stroke="#FAF6EE" strokeWidth="14" strokeLinecap="round" />
                  </g>
                </>
              )}

              {idx === 2 && (
                <>
                  <g transform={`translate(392, ${y + 72})`}>
                    {[-40, -24, -8, 8, 24, 40].map((a, k) => (
                      <line key={k} x1="0" y1="0" x2={a} y2="-52" stroke="#D9A83B" strokeWidth="5" strokeLinecap="round" />
                    ))}
                  </g>
                  <g transform={`translate(888, ${y + 49})`}>
                    <ellipse cx="0" cy="-4" rx="18" ry="36" fill="#D95E38" />
                    <line x1="0" y1="-40" x2="0" y2="42" stroke="#FAF6EE" strokeWidth="4" strokeLinecap="round" />
                  </g>
                </>
              )}

              {idx === 3 && (
                <>
                  <g transform={`translate(392, ${y + 68})`}>
                    <ellipse cx="0" cy="8" rx="68" ry="16" fill="#6E4926" />
                    <ellipse cx="-24" cy="0" rx="11" ry="14" fill="#FAF6EE" />
                    <ellipse cx="24" cy="0" rx="11" ry="14" fill="#FAF6EE" />
                    <path d="M -42 -12 Q 0 -48 36 -18 L 58 -24 L 46 -6 Q 10 8 -42 -12 Z" fill="#2A7A8C" />
                  </g>
                  <g transform={`translate(888, ${y + 68})`}>
                    <ellipse cx="0" cy="8" rx="68" ry="16" fill="#6E4926" />
                    <ellipse cx="-24" cy="0" rx="11" ry="14" fill="#FAF6EE" />
                    <ellipse cx="24" cy="0" rx="11" ry="14" fill="#FAF6EE" />
                    <path d="M -38 -8 Q 0 -44 34 -18 L 46 -22 L 38 -6 Q 10 8 -38 -8 Z" fill="#A64D2D" />
                  </g>
                </>
              )}

              <text x="202" y={y + 24} fill="#5C442B" fontSize="13" fontWeight="700" className="stage-font-mono">
                {row.label}
              </text>

              {checkScale > 0.01 && (
                <g transform={`translate(232, ${y + 58}) scale(${checkScale})`}>
                  <path
                    d="M -18 2 L -4 16 L 22 -16"
                    fill="none"
                    stroke="#CE3D33"
                    strokeWidth="9.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              )}
            </g>
          );
        })}
      </g>
    </g>
  );
}
