'use client';

import React from 'react';
import { OutlinedStageText, SvgDefs } from '@/components/motion/CutoutPrimitives';
import { EntityBadgesStrip, RichVectorDefs, RichVectorSceneProp } from '@/components/motion/RichVectorScenes';
import { KineticBeatsStack } from '@/components/motion/KineticBeatsStack';
import { useStageImageDataUrl } from '@/lib/stageImageCache';
import { fitSvgTextLayout } from '@/lib/svgTextFit';
import {
  CustomPaletteId,
  CustomSceneVisual,
  DesignStyleId,
} from '@/lib/themes';
import { SceneChapter, StageLayersConfig } from '@/lib/timeline';

export type FbAspectRatio = '4:5' | '1:1';

const POSTER_LAYERS: StageLayersConfig = {
  paperGrain: false,
  whiteCutoutBorder: true,
  brassPins: false,
  stopMotionCadence: false,
  subtitles: false,
};

export function FbSlideStage({
  ratio,
  slideNumber,
  totalSlides,
  sceneChapter,
  sceneVisual,
  selectedTitle,
  designStyle,
  paletteId = 'slate-news',
  newsMode = true,
  photoUrlOverride,
  showHeroCoverTitle = false,
  sourceFooter,
  kineticModeOverride,
  svgRef,
}: {
  ratio: FbAspectRatio;
  slideNumber: number;
  totalSlides: number;
  sceneChapter: SceneChapter;
  sceneVisual: CustomSceneVisual;
  selectedTitle: string;
  designStyle: DesignStyleId;
  paletteId?: CustomPaletteId;
  newsMode?: boolean;
  photoUrlOverride?: string;
  showHeroCoverTitle?: boolean;
  sourceFooter?: string;
  kineticModeOverride?: boolean;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}) {
  const width = 1080;
  const height = ratio === '4:5' ? 1350 : 1080;
  const effectivePhotoUrl = photoUrlOverride ?? sceneVisual.photoUrl;
  const resolvedPhotoHref = useStageImageDataUrl(effectivePhotoUrl);
  const resolvedSecondaryHref = useStageImageDataUrl(sceneVisual.secondaryPhotoUrl);
  const hasPhoto = Boolean(resolvedPhotoHref);
  const hasSourceFooter = Boolean(sourceFooter && sourceFooter.trim().length > 0);
  const useKineticSlide =
    (kineticModeOverride ?? true) &&
    Boolean(sceneVisual.kineticBeats && sceneVisual.kineticBeats.length > 0);

  const sceneSpan = Math.max(1, sceneChapter.end - sceneChapter.start);
  const settledLocalT = sceneSpan * 0.9;
  const settledT = sceneChapter.start + settledLocalT;

  const isCinematic = designStyle === 'cinematic-dark';
  const isKurz = designStyle === 'kurzgesagt-vector';
  const accentColor = newsMode ? '#DC2626' : isKurz ? '#38BDF8' : '#F59E0B';

  const bgFill =
    paletteId === 'crimson-news'
      ? 'url(#style-crimson-news-bg)'
      : paletteId === 'slate-news'
      ? 'url(#style-slate-news-bg)'
      : isCinematic
      ? 'url(#style-cinematic-bg)'
      : isKurz
      ? 'url(#style-kurzgesagt-bg)'
      : 'url(#style-slate-news-bg)';

  const isCenterFocus = Boolean(sceneVisual.centerFocus);

  const pointRaw = (sceneVisual.headlineBadge || sceneChapter.shortTitle).toUpperCase();
  const pointLayout = fitSvgTextLayout({
    text: pointRaw,
    maxWidth: 910,
    baseFontSize: 112,
    minFontSize: 62,
    maxLines: 2,
    charWidthRatio: 0.65,
    preferSingleLineUntilFontSize: 86,
  });
  const pointFill = slideNumber % 2 === 1 ? '#FACC15' : '#FFFFFF';

  const subTextRaw = showHeroCoverTitle ? selectedTitle : sceneChapter.shortTitle;
  const subLayout = fitSvgTextLayout({
    text: subTextRaw,
    maxWidth: 860,
    baseFontSize: showHeroCoverTitle ? 38 : 36,
    minFontSize: 28,
    maxLines: showHeroCoverTitle ? 3 : 2,
    charWidthRatio: 0.63,
    preferSingleLineUntilFontSize: 32,
  });

  const centerY =
    ratio === '4:5'
      ? hasPhoto
        ? 675
        : 690
      : hasPhoto
      ? 550
      : 565;

  const vectorScale =
    ratio === '4:5' ? (hasPhoto ? 0.94 : 1.06) : hasPhoto ? 0.78 : 0.86;

  const statY =
    ratio === '4:5'
      ? hasSourceFooter
        ? 1216
        : 1235
      : hasSourceFooter
      ? 962
      : 978;

  const statTextRaw = sceneVisual.statLabel?.trim()
    ? sceneVisual.statLabel.trim().toUpperCase()
    : '';
  const statLayout = statTextRaw
    ? fitSvgTextLayout({
        text: statTextRaw,
        maxWidth: 820,
        baseFontSize: 26,
        minFontSize: 19,
        maxLines: 2,
        charWidthRatio: 0.63,
        preferSingleLineUntilFontSize: 21,
      })
    : null;

  return (
    <div
      className={`relative w-full ${
        ratio === '4:5' ? 'aspect-[4/5]' : 'aspect-square'
      } bg-[#090D14] overflow-hidden select-none`}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        role="img"
        aria-label={`Slide ${slideNumber} Facebook ${selectedTitle}`}
      >
        <SvgDefs />
        <RichVectorDefs />
        <defs>
          <linearGradient id="fb-scrim-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#05080E" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#05080E" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#05080E" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="fb-scrim-bottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#05080E" stopOpacity="0" />
            <stop offset="45%" stopColor="#05080E" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#05080E" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Backdrop: Full-bleed Photo OR Editorial Vector Backdrop */}
        {hasPhoto && resolvedPhotoHref ? (
          sceneVisual.photoFit === 'contain-wide' ? (
            <g>
              <rect x="0" y="0" width={width} height={height} fill="#090D14" />
              <image
                href={resolvedPhotoHref}
                x="0"
                y="0"
                width={width}
                height={height}
                preserveAspectRatio="xMidYMid slice"
                opacity={0.2}
              />
              <rect x="0" y="0" width={width} height={height} fill="#090D14" fillOpacity={0.55} />
              {(() => {
                const wideY =
                  ratio === '4:5'
                    ? useKineticSlide
                      ? pointLayout.lines.length > 1
                        ? 275
                        : 250
                      : 280
                    : useKineticSlide
                    ? pointLayout.lines.length > 1
                      ? 235
                      : 215
                    : 225;
                const wideH =
                  ratio === '4:5'
                    ? useKineticSlide
                      ? 630
                      : 690
                    : useKineticSlide
                    ? 500
                    : 555;
                const wideX = ratio === '4:5' ? -40 : -20;
                const wideW = ratio === '4:5' ? width + 80 : width + 40;
                return (
                  <image
                    href={resolvedPhotoHref}
                    x={wideX}
                    y={wideY}
                    width={wideW}
                    height={wideH}
                    preserveAspectRatio="xMidYMid slice"
                  />
                );
              })()}
              <rect x="0" y="0" width={width} height={460} fill="url(#fb-scrim-top)" />
              <rect
                x="0"
                y={height - 500}
                width={width}
                height={500}
                fill="url(#fb-scrim-bottom)"
              />
            </g>
          ) : sceneVisual.photoFit === 'portrait-focus' ? (
            (() => {
              const fx = Math.min(0.82, Math.max(0.18, sceneVisual.photoFocusX ?? 0.5));
              const hasCustomBox = Boolean(sceneVisual.photoBoxW && sceneVisual.photoBoxH);
              const focusH = hasCustomBox
                ? Math.round((sceneVisual.photoBoxH ?? 1240) * 0.87)
                : ratio === '4:5'
                ? 1020
                : 860;
              const focusW = hasCustomBox
                ? Math.round((sceneVisual.photoBoxW ?? 1860) * 0.87)
                : Math.round(focusH * 1.8);
              const focusXPos = Math.round(width / 2 - fx * focusW);
              const focusYPos = hasCustomBox
                ? ratio === '4:5'
                  ? 155
                  : 120
                : ratio === '4:5'
                ? 210
                : 165;
              return (
                <g>
                  <rect x="0" y="0" width={width} height={height} fill="#090D14" />
                  <image
                    href={resolvedPhotoHref}
                    x="0"
                    y="0"
                    width={width}
                    height={height}
                    preserveAspectRatio="xMidYMid slice"
                    opacity={0.22}
                  />
                  <rect x="0" y="0" width={width} height={height} fill="#090D14" fillOpacity={0.58} />
                  <image
                    href={resolvedPhotoHref}
                    x={focusXPos}
                    y={focusYPos}
                    width={focusW}
                    height={focusH}
                    preserveAspectRatio="xMidYMid slice"
                  />
                  <rect x="0" y="0" width={width} height={460} fill="url(#fb-scrim-top)" />
                  <rect
                    x="0"
                    y={height - 500}
                    width={width}
                    height={500}
                    fill="url(#fb-scrim-bottom)"
                  />
                </g>
              );
            })()
          ) : sceneVisual.photoFit === 'duo-split' && resolvedSecondaryHref ? (
            (() => {
              const splitY = ratio === '4:5' ? 270 : 210;
              const splitH = ratio === '4:5' ? 620 : 500;
              const rightW = ratio === '4:5' ? 810 : 750;
              const rightH = Math.round((rightW * 9) / 16);
              const rightY = splitY + Math.round((splitH - rightH) / 2);
              return (
                <g>
                  <defs>
                    <clipPath id={`fb-duo-left-${ratio}`}>
                      <rect x="0" y={splitY} width="536" height={splitH} />
                    </clipPath>
                    <clipPath id={`fb-duo-right-${ratio}`}>
                      <rect x="544" y={splitY} width="536" height={splitH} />
                    </clipPath>
                  </defs>
                  <rect x="0" y="0" width={width} height={height} fill="#090D14" />
                  <g clipPath={`url(#fb-duo-left-${ratio})`}>
                    <image
                      href={resolvedPhotoHref}
                      x="-20"
                      y={splitY - 10}
                      width="576"
                      height={splitH + 40}
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </g>
                  <g clipPath={`url(#fb-duo-right-${ratio})`}>
                    <image
                      href={resolvedSecondaryHref}
                      x="544"
                      y={splitY}
                      width="536"
                      height={splitH}
                      preserveAspectRatio="xMidYMid slice"
                      opacity={0.22}
                    />
                    <rect x="544" y={splitY} width="536" height={splitH} fill="#090D14" fillOpacity={0.58} />
                    <image
                      href={resolvedSecondaryHref}
                      x="514"
                      y={rightY}
                      width={rightW}
                      height={rightH}
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </g>
                  <rect x="536" y={splitY} width="8" height={splitH} fill="#090D14" />
                  <rect x="0" y="0" width={width} height={460} fill="url(#fb-scrim-top)" />
                  <rect
                    x="0"
                    y={height - 500}
                    width={width}
                    height={500}
                    fill="url(#fb-scrim-bottom)"
                  />
                </g>
              );
            })()
          ) : (
            <g>
              <rect x="0" y="0" width={width} height={height} fill="#090D14" />
              <image
                href={resolvedPhotoHref}
                x="0"
                y="0"
                width={width}
                height={height}
                preserveAspectRatio="xMidYMid slice"
              />
              <rect x="0" y="0" width={width} height={460} fill="url(#fb-scrim-top)" />
              <rect
                x="0"
                y={height - 500}
                width={width}
                height={500}
                fill="url(#fb-scrim-bottom)"
              />
            </g>
          )
        ) : (
          <g>
            <rect x="0" y="0" width={width} height={height} fill={bgFill} />
            <polygon
              points={`220,0 860,0 1020,${height} 60,${height}`}
              fill={newsMode ? '#EF4444' : isKurz ? '#38BDF8' : '#F2C344'}
              fillOpacity={0.075}
            />
            <circle
              cx="140"
              cy="280"
              r="340"
              fill="url(#siren-red-glow)"
              opacity={0.28}
            />
            <circle
              cx="940"
              cy={height - 260}
              r="340"
              fill="url(#siren-blue-glow)"
              opacity={0.26}
            />
            <g transform={`translate(540, ${centerY})`} fill="none">
              <circle
                r={ratio === '4:5' ? 290 : 240}
                stroke="#F59E0B"
                strokeOpacity={0.16}
                strokeWidth="2.5"
                strokeDasharray="16 14"
              />
            </g>
          </g>
        )}

        {/* Center Vector Infographic / Overlay */}
        {(!hasPhoto || sceneVisual.overlayProp) && (
          <g transform={`translate(540, ${centerY}) scale(${vectorScale})`}>
            <RichVectorSceneProp
              prop={
                hasPhoto && sceneVisual.overlayProp
                  ? sceneVisual.overlayProp
                  : sceneVisual.heroProp
              }
              t={settledT}
              localT={settledLocalT}
              sceneSpan={sceneSpan}
              designStyle={designStyle}
              layers={POSTER_LAYERS}
            />
          </g>
        )}

        {/* Optional Reusable Entity Emblem / Flag Strip */}
        {sceneVisual.entityBadges &&
          sceneVisual.entityBadges.length > 0 &&
          !sceneVisual.overlayProp && (
            <g
              transform={`translate(540, ${
                ratio === '4:5' ? 1055 : 835
              }) scale(${ratio === '4:5' ? 0.94 : 0.8})`}
            >
              <EntityBadgesStrip
                badges={sceneVisual.entityBadges}
                localT={settledLocalT}
                sceneSpan={sceneSpan}
              />
            </g>
          )}

        {/* Top Masthead Ribbon + Slide Counter */}
        <g transform="translate(64, 58)" filter="url(#paper-shadow)">
          <rect
            x="0"
            y="-22"
            width="285"
            height="46"
            rx="9"
            fill={newsMode ? '#991B1B' : '#111827'}
            stroke="#FAF6EE"
            strokeWidth="2.5"
          />
          <circle cx="28" cy="1" r="6.5" fill="#FACC15" />
          <text
            x="156"
            y="8"
            textAnchor="middle"
            fill="#FAF6EE"
            fontSize="20"
            fontWeight="800"
            letterSpacing="2"
            className="stage-font-mono"
          >
            NEWS AISTORY
          </text>
        </g>

        {totalSlides > 1 && (
          <g transform={`translate(${width - 64}, 58)`} filter="url(#paper-shadow)">
            <rect
              x="-146"
              y="-20"
              width="146"
              height="42"
              rx="8"
              fill="#090D14"
              fillOpacity={0.86}
              stroke="#FFFFFF"
              strokeOpacity={0.28}
              strokeWidth="2"
            />
            <text
              x="-73"
              y="7"
              textAnchor="middle"
              fill="#FDE047"
              fontSize="19"
              fontWeight="800"
              letterSpacing="1.6"
              className="stage-font-mono"
            >
              {`${String(slideNumber).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`}
            </text>
          </g>
        )}

        {/* Bold Box-Free Headline (Always preserved at top) */}
        <g
          transform={`translate(540, ${pointLayout.lines.length > 1 ? 172 : 178})`}
          filter="url(#paper-shadow-deep)"
        >
          {pointLayout.lines.map((line, idx) => (
            <OutlinedStageText
              key={idx}
              text={line}
              x={0}
              y={
                pointLayout.fontSize * 0.25 -
                ((pointLayout.lines.length - 1) * pointLayout.fontSize * 1.06) / 2 +
                idx * pointLayout.fontSize * 1.06
              }
              fill={pointFill}
              outline="#06090F"
              outlineWidth={pointLayout.lines.length > 1 ? 13 : 16}
              fontSize={pointLayout.fontSize}
            />
          ))}
        </g>

        {/* Sub-headline / Cover Hook */}
        <g
          transform={`translate(540, ${pointLayout.lines.length > 1 ? 286 : 258})`}
          filter="url(#paper-shadow)"
        >
          {subLayout.lines.map((line, i) => (
            <OutlinedStageText
              key={i}
              text={line}
              x={0}
              y={i * subLayout.lineHeight}
              fill="#FAF6EE"
              outline="#06090F"
              outlineWidth={8}
              fontSize={subLayout.fontSize}
            />
          ))}
        </g>

        {useKineticSlide && sceneVisual.kineticBeats ? (
          <g>
            <defs>
              <linearGradient id="fb-kinetic-lower-scrim" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#05080E" stopOpacity="0" />
                <stop offset="22%" stopColor="#05080E" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#05080E" stopOpacity="0.97" />
              </linearGradient>
              <linearGradient id="fb-kinetic-center-scrim" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#05080E" stopOpacity="0" />
                <stop offset="18%" stopColor="#05080E" stopOpacity="0.72" />
                <stop offset="70%" stopColor="#05080E" stopOpacity="0.86" />
                <stop offset="100%" stopColor="#05080E" stopOpacity="0.97" />
              </linearGradient>
            </defs>
            <rect
              x="0"
              y={
                isCenterFocus
                  ? ratio === '4:5'
                    ? 360
                    : 300
                  : ratio === '4:5'
                  ? 850
                  : 695
              }
              width={width}
              height={
                isCenterFocus
                  ? height - (ratio === '4:5' ? 360 : 300)
                  : ratio === '4:5'
                  ? 500
                  : 385
              }
              fill={isCenterFocus ? 'url(#fb-kinetic-center-scrim)' : 'url(#fb-kinetic-lower-scrim)'}
              pointerEvents="none"
            />
            <KineticBeatsStack
              beats={sceneVisual.kineticBeats}
              p={1}
              settled={true}
              centerX={540}
              centerY={
                isCenterFocus
                  ? ratio === '4:5'
                    ? 835
                    : 695
                  : ratio === '4:5'
                  ? 1095
                  : 880
              }
              maxWidth={860}
              maxHeight={
                isCenterFocus
                  ? ratio === '4:5'
                    ? 620
                    : 460
                  : ratio === '4:5'
                  ? 350
                  : 250
              }
              scale={ratio === '4:5' ? 0.94 : 0.86}
              maxSettledBeats={ratio === '4:5' ? 3 : 2}
              disableIcons={sceneChapter.index === '01'}
              centerFocus={isCenterFocus}
            />
          </g>
        ) : (
          statLayout &&
          (() => {
            const boxW = Math.min(900, Math.max(460, statLayout.estimatedWidth + 84));
            const isMulti = statLayout.lines.length > 1;
            const boxH = isMulti ? 96 : 68;
            const boxY = -boxH / 2;
            return (
              <g transform={`translate(540, ${isMulti ? statY - 6 : statY})`} filter="url(#paper-shadow)">
                <rect
                  x={-boxW / 2}
                  y={boxY}
                  width={boxW}
                  height={boxH}
                  rx="12"
                  fill="#111827"
                  stroke={accentColor}
                  strokeWidth="3.5"
                />
                {statLayout.lines.map((line, idx) => {
                  const totalTextH = (statLayout.lines.length - 1) * statLayout.lineHeight;
                  const yPos =
                    statLayout.fontSize * 0.36 - totalTextH / 2 + idx * statLayout.lineHeight;
                  return (
                    <OutlinedStageText
                      key={idx}
                      text={line}
                      x={0}
                      y={yPos}
                      fill="#FDE047"
                      outline="#090D14"
                      outlineWidth={0}
                      fontSize={statLayout.fontSize}
                      mono={true}
                    />
                  );
                })}
              </g>
            );
          })()
        )}

        {/* Optional Footer News Source Attribution */}
        {hasSourceFooter && sourceFooter && (
          <g transform={`translate(540, ${height - 24})`}>
            <OutlinedStageText
              text={sourceFooter.trim()}
              x={0}
              y={0}
              fill="#E2E8F0"
              outline="#05080E"
              outlineWidth={4}
              fontSize={19}
              mono={true}
            />
          </g>
        )}
      </svg>
    </div>
  );
}
