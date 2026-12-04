'use client';

import React from 'react';
import { OutlinedStageText, SvgDefs } from '@/components/motion/CutoutPrimitives';
import { RichVectorDefs } from '@/components/motion/RichVectorScenes';
import { useStageImageDataUrl } from '@/lib/stageImageCache';
import { fitSvgTextLayout } from '@/lib/svgTextFit';
import { CustomPaletteId, DesignStyleId } from '@/lib/themes';

export function CoverPosterStage({
  coverText,
  subText,
  photoUrl,
  secondaryPhotoUrl,
  photoFit = 'cover',
  photoFocusX,
  photoFocusY,
  photoBoxW,
  photoBoxH,
  paletteId = 'crimson-news',
  newsMode = true,
  designStyle = 'cinematic-dark',
  sourceFooter,
  svgRef,
}: {
  coverText: string;
  subText?: string;
  photoUrl?: string;
  secondaryPhotoUrl?: string;
  photoFit?: 'cover' | 'contain-wide' | 'portrait-focus' | 'duo-split';
  photoFocusX?: number;
  photoFocusY?: number;
  photoBoxW?: number;
  photoBoxH?: number;
  paletteId?: CustomPaletteId;
  newsMode?: boolean;
  designStyle?: DesignStyleId;
  sourceFooter?: string;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}) {
  const resolvedHref = useStageImageDataUrl(photoUrl);
  const resolvedSecondaryHref = useStageImageDataUrl(secondaryPhotoUrl);
  const titleLayout = fitSvgTextLayout({
    text: (coverText || 'BREAKING NEWS').toUpperCase(),
    maxWidth: 910,
    baseFontSize: 122,
    minFontSize: 68,
    maxLines: 3,
    charWidthRatio: 0.65,
    preferSingleLineUntilFontSize: 94,
  });

  const subLayout = subText?.trim()
    ? fitSvgTextLayout({
        text: subText.trim(),
        maxWidth: 860,
        baseFontSize: 40,
        minFontSize: 30,
        maxLines: 2,
        charWidthRatio: 0.63,
        preferSingleLineUntilFontSize: 32,
      })
    : null;

  const bgFill =
    paletteId === 'crimson-news'
      ? 'url(#style-crimson-news-bg)'
      : paletteId === 'slate-news'
      ? 'url(#style-slate-news-bg)'
      : designStyle === 'kurzgesagt-vector'
      ? 'url(#style-kurzgesagt-bg)'
      : 'url(#style-cinematic-bg)';

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Cover 9:16 ${coverText}`}
    >
      <SvgDefs />
      <RichVectorDefs />
      <defs>
        <linearGradient id="cover-scrim-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05080E" stopOpacity="0.95" />
          <stop offset="58%" stopColor="#05080E" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#05080E" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cover-scrim-bottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05080E" stopOpacity="0" />
          <stop offset="45%" stopColor="#05080E" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#05080E" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      <rect width="1080" height="1920" fill={bgFill} />

      {resolvedHref &&
        (photoFit === 'contain-wide' ? (
          <g>
            <image
              href={resolvedHref}
              x="0"
              y="0"
              width="1080"
              height="1920"
              preserveAspectRatio="xMidYMid slice"
              opacity={0.2}
            />
            <rect width="1080" height="1920" fill="#090D14" fillOpacity={0.55} />
            <image
              href={resolvedHref}
              x="-150"
              y="340"
              width="1380"
              height="855"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
        ) : photoFit === 'portrait-focus' ? (
          (() => {
            const fx = Math.min(0.82, Math.max(0.18, photoFocusX ?? 0.5));
            const focusW = photoBoxW ?? 2650;
            const focusH = photoBoxH ?? 1480;
            const focusYPos = photoFocusY ?? 335;
            const focusXPos = Math.round(540 - fx * focusW);
            const featherH = focusYPos < 300 ? 190 : 120;
            return (
              <g>
                <defs>
                  <linearGradient id="cover-portrait-feather" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#090D14" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#090D14" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <image
                  href={resolvedHref}
                  x="0"
                  y="0"
                  width="1080"
                  height="1920"
                  preserveAspectRatio="xMidYMid slice"
                  opacity={0.22}
                />
                <rect width="1080" height="1920" fill="#090D14" fillOpacity={0.58} />
                <image
                  href={resolvedHref}
                  x={focusXPos}
                  y={focusYPos}
                  width={focusW}
                  height={focusH}
                  preserveAspectRatio="xMidYMid slice"
                />
                <rect x="0" y={focusYPos - 10} width="1080" height={featherH} fill="url(#cover-portrait-feather)" />
              </g>
            );
          })()
        ) : photoFit === 'duo-split' && resolvedSecondaryHref ? (
          <g>
            <defs>
              <clipPath id="cover-duo-left">
                <rect x="0" y="445" width="536" height="760" />
              </clipPath>
              <clipPath id="cover-duo-right">
                <rect x="544" y="445" width="536" height="760" />
              </clipPath>
              <linearGradient id="cover-duo-top-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090D14" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#090D14" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="cover-duo-bot-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090D14" stopOpacity="0" />
                <stop offset="100%" stopColor="#090D14" stopOpacity="0.96" />
              </linearGradient>
            </defs>
            <rect width="1080" height="1920" fill="#090D14" />
            <g clipPath="url(#cover-duo-left)">
              <image
                href={resolvedHref}
                x="-22"
                y="440"
                width="580"
                height="792"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
            <g clipPath="url(#cover-duo-right)">
              <image
                href={resolvedSecondaryHref}
                x="544"
                y="445"
                width="536"
                height="760"
                preserveAspectRatio="xMidYMid slice"
                opacity={0.24}
              />
              <rect x="544" y="445" width="536" height="760" fill="#090D14" fillOpacity={0.56} />
              <image
                href={resolvedSecondaryHref}
                x="508"
                y="505"
                width="840"
                height="472"
                preserveAspectRatio="xMidYMid slice"
              />
              <rect x="544" y="495" width="536" height="70" fill="url(#cover-duo-top-fade)" />
              <rect x="544" y="885" width="536" height="100" fill="url(#cover-duo-bot-fade)" />
            </g>
            <rect x="0" y="440" width="1080" height="80" fill="url(#cover-duo-top-fade)" />
            <rect x="0" y="1095" width="1080" height="115" fill="url(#cover-duo-bot-fade)" />
            <rect x="536" y="455" width="8" height="740" fill="#090D14" />
            <line x1="540" y1="470" x2="540" y2="1175" stroke="#FACC15" strokeOpacity={0.48} strokeWidth="2" />
          </g>
        ) : (
          <image
            href={resolvedHref}
            x="0"
            y="0"
            width="1080"
            height="1920"
            preserveAspectRatio="xMidYMid slice"
          />
        ))}

      <rect x="0" y="0" width="1080" height="640" fill="url(#cover-scrim-top)" />
      <rect x="0" y="1040" width="1080" height="880" fill="url(#cover-scrim-bottom)" />

      {/* Subtle Editorial Frame Lines */}
      <g stroke="#FFFFFF" strokeOpacity={0.26} strokeWidth="3" fill="none">
        <path d="M 52 540 L 52 504 L 88 504" />
        <path d="M 1028 540 L 1028 504 L 992 504" />
        <path d="M 52 1460 L 52 1496 L 88 1496" />
        <path d="M 1028 1460 L 1028 1496 L 992 1496" />
      </g>

      {/* Top Masthead */}
      <g transform="translate(540, 142)" filter="url(#paper-shadow)">
        <rect
          x="-210"
          y="-26"
          width="420"
          height="52"
          rx="10"
          fill={newsMode ? '#991B1B' : '#111827'}
          stroke="#FAF6EE"
          strokeWidth="3"
        />
        <circle cx="-168" cy="0" r="7.5" fill="#FACC15" />
        <text
          x="12"
          y="8"
          textAnchor="middle"
          fill="#FAF6EE"
          fontSize="23"
          fontWeight="800"
          letterSpacing="2.4"
          className="stage-font-mono"
        >
          NEWS AISTORY
        </text>
      </g>

      {/* Main Cover Hook Title */}
      <g
        transform={`translate(540, ${titleLayout.lines.length >= 3 ? 356 : titleLayout.lines.length === 2 ? 326 : 330})`}
        filter="url(#paper-shadow-deep)"
      >
        {titleLayout.lines.map((line, idx) => (
          <OutlinedStageText
            key={idx}
            text={line}
            x={0}
            y={
              titleLayout.fontSize * 0.3 -
              ((titleLayout.lines.length - 1) * titleLayout.fontSize * 1.08) / 2 +
              idx * titleLayout.fontSize * 1.08
            }
            fill="#FACC15"
            outline="#06090F"
            outlineWidth={titleLayout.lines.length > 1 ? 15 : 18}
            fontSize={titleLayout.fontSize}
          />
        ))}
      </g>

      {/* Clean Bottom Hook Subtitle */}
      {subLayout && (
        <g transform="translate(540, 1390)" filter="url(#paper-shadow)">
          {subLayout.lines.map((line, idx) => (
            <OutlinedStageText
              key={idx}
              text={line}
              x={0}
              y={idx * subLayout.lineHeight}
              fill="#FAF6EE"
              outline="#06090F"
              outlineWidth={9}
              fontSize={subLayout.fontSize}
            />
          ))}
        </g>
      )}

      {/* Optional Footer Source Attribution (safely above Shorts/Reels bottom UI) */}
      {sourceFooter && sourceFooter.trim() && (
        <g transform="translate(540, 1545)">
          <OutlinedStageText
            text={sourceFooter.trim()}
            x={0}
            y={0}
            fill="#E2E8F0"
            outline="#05080E"
            outlineWidth={4}
            fontSize={20}
            mono={true}
          />
        </g>
      )}

      <rect
        width="1080"
        height="1920"
        fill="none"
        stroke="#1C140C"
        strokeOpacity={0.14}
        strokeWidth="22"
      />
    </svg>
  );
}
