'use client';

import React from 'react';

export function isMoneyText(text: string): boolean {
  return /(\bRP\.?\s*\d|\bRP\b|RUPIAH|MILIAR|MILJAR|JUTA|TRILIUN|ANGGARAN|DANA\b|APBN|UANG|DUIT|BIAYA)/i.test(
    text
  );
}

/**
 * Crisp Indonesian Rp 100.000 banknote fan + gold coin vector illustration.
 * Pure SVG (safe for MP4 canvas export and static PNG renders).
 */
export function Rupiah100kIcon({
  x = 0,
  y = 0,
  scale = 1,
  t = 0,
  settled = false,
}: {
  x?: number;
  y?: number;
  scale?: number;
  t?: number;
  settled?: boolean;
}) {
  const floatY = settled ? 0 : Math.sin(t * 4.4) * 3.5;
  const tilt = settled ? 0 : Math.sin(t * 2.8) * 2.2;

  return (
    <g
      transform={`translate(${x}, ${y + floatY}) rotate(${tilt}) scale(${scale})`}
      filter="url(#paper-shadow-deep)"
    >
      {/* Back fanned Rp 100.000 banknote */}
      <g transform="translate(-14, -10) rotate(-13)">
        <rect
          x="-82"
          y="-42"
          width="164"
          height="84"
          rx="8"
          fill="#9F1239"
          stroke="#FFE4E6"
          strokeWidth="3"
        />
        <rect
          x="-74"
          y="-34"
          width="148"
          height="68"
          rx="4"
          fill="none"
          stroke="#FDA4AF"
          strokeOpacity={0.55}
          strokeWidth="1.5"
        />
        <rect x="-18" y="-40" width="9" height="80" fill="#FACC15" fillOpacity={0.45} />
      </g>

      {/* Front primary Rp 100.000 Indonesian Banknote */}
      <g transform="translate(8, 2) rotate(5)">
        <rect
          x="-86"
          y="-44"
          width="172"
          height="88"
          rx="9"
          fill="#E11D48"
          stroke="#FFF1F2"
          strokeWidth="3.2"
        />
        {/* Classic cream/pink right watermark strip */}
        <rect x="34" y="-39" width="47" height="78" rx="4" fill="#FFE4E6" fillOpacity={0.92} />
        {/* Inner decorative guilloche frame */}
        <rect
          x="-79"
          y="-37"
          width="158"
          height="74"
          rx="5"
          fill="none"
          stroke="#FECDD3"
          strokeOpacity={0.75}
          strokeWidth="1.6"
        />
        {/* Golden holographic security ribbon */}
        <rect x="-14" y="-42" width="11" height="84" fill="#FACC15" fillOpacity={0.86} />
        <line
          x1="-8.5"
          y1="-40"
          x2="-8.5"
          y2="40"
          stroke="#FEF08A"
          strokeWidth="2"
          strokeDasharray="6 4"
        />

        {/* Subtle national emblem & dual proclamation silhouette circle */}
        <circle cx="-42" cy="4" r="22" fill="#BE123C" stroke="#FDA4AF" strokeWidth="1.5" />
        <circle cx="-46" cy="-1" r="6" fill="#FFE4E6" fillOpacity={0.88} />
        <path
          d="M -56 17 C -56 8, -36 8, -36 17 Z"
          fill="#FFE4E6"
          fillOpacity={0.85}
        />
        <circle cx="-31" cy="2" r="5" fill="#FECDD3" fillOpacity={0.85} />
        <path
          d="M -39 17 C -39 10, -23 10, -23 17 Z"
          fill="#FECDD3"
          fillOpacity={0.82}
        />

        {/* Top header BANK INDONESIA */}
        <text
          x="-70"
          y="-22"
          fill="#FFF1F2"
          fontSize="9.5"
          fontWeight="800"
          letterSpacing="0.8"
          className="stage-font-mono"
        >
          BANK INDONESIA
        </text>

        {/* Bold 100.000 numerals */}
        <text
          x="39"
          y="7"
          textAnchor="middle"
          fill="#9F1239"
          fontSize="24"
          fontWeight="900"
          letterSpacing="-0.8"
          className="stage-font-display"
        >
          100.000
        </text>
        <text
          x="39"
          y="25"
          textAnchor="middle"
          fill="#BE123C"
          fontSize="9"
          fontWeight="800"
          letterSpacing="0.6"
          className="stage-font-mono"
        >
          SERATUS RIBU RUPIAH
        </text>

        {/* Top-left bright gold Rp badge */}
        <rect x="-72" y="-12" width="32" height="18" rx="4" fill="#FACC15" />
        <text
          x="-56"
          y="1"
          textAnchor="middle"
          fill="#7F1D1D"
          fontSize="11.5"
          fontWeight="900"
          className="stage-font-mono"
        >
          Rp
        </text>
      </g>

      {/* Foreground gleaming gold coin */}
      <g transform="translate(74, 24)">
        <circle cx="0" cy="0" r="20" fill="#FACC15" stroke="#FEF08A" strokeWidth="3" />
        <circle cx="0" cy="0" r="14.5" fill="none" stroke="#B45309" strokeWidth="1.8" />
        <text
          x="0"
          y="5.5"
          textAnchor="middle"
          fill="#78350F"
          fontSize="14.5"
          fontWeight="900"
          className="stage-font-mono"
        >
          Rp
        </text>
      </g>
    </g>
  );
}
