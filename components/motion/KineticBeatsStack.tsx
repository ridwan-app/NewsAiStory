'use client';

import React from 'react';
import { OutlinedStageText } from '@/components/motion/CutoutPrimitives';
import { Rupiah100kIcon, isMoneyText } from '@/components/motion/RupiahVisuals';
import { fitSvgTextLayout } from '@/lib/svgTextFit';
import { KineticBeat } from '@/lib/themes';
import { clamp01, progressIn, springPop } from '@/lib/timeline';

const VIDEO_SIZE_CONFIG: Record<
  NonNullable<KineticBeat['size']>,
  { baseFont: number; minFont: number; maxLines: number }
> = {
  xl: { baseFont: 78, minFont: 54, maxLines: 3 },
  lg: { baseFont: 68, minFont: 50, maxLines: 3 },
  md: { baseFont: 62, minFont: 46, maxLines: 3 },
  sm: { baseFont: 58, minFont: 44, maxLines: 3 },
};

const CENTER_VIDEO_SIZE_CONFIG: Record<
  NonNullable<KineticBeat['size']>,
  { baseFont: number; minFont: number; maxLines: number }
> = {
  xl: { baseFont: 88, minFont: 58, maxLines: 3 },
  lg: { baseFont: 78, minFont: 54, maxLines: 3 },
  md: { baseFont: 70, minFont: 50, maxLines: 3 },
  sm: { baseFont: 64, minFont: 48, maxLines: 3 },
};

const SETTLED_SIZE_CONFIG: Record<
  NonNullable<KineticBeat['size']>,
  { baseFont: number; minFont: number; maxLines: number; gapAfter: number }
> = {
  xl: { baseFont: 54, minFont: 40, maxLines: 3, gapAfter: 18 },
  lg: { baseFont: 48, minFont: 38, maxLines: 3, gapAfter: 16 },
  md: { baseFont: 44, minFont: 36, maxLines: 3, gapAfter: 16 },
  sm: { baseFont: 42, minFont: 36, maxLines: 3, gapAfter: 14 },
};

function renderChoiceCard({
  letter,
  text,
  yCenter,
  width,
  variant,
  compact = false,
}: {
  letter: 'A' | 'B';
  text: string;
  yCenter: number;
  width: number;
  variant: 'A' | 'B';
  compact?: boolean;
}) {
  const isA = variant === 'A';
  const cardBg = isA ? '#0F172A' : '#7F1D1D';
  const borderColor = isA ? '#38BDF8' : '#FACC15';
  const badgeFill = isA ? '#38BDF8' : '#FACC15';
  const cardH = compact ? 74 : 102;
  const badgeR = compact ? 21 : 28;
  const badgeX = -width / 2 + (compact ? 42 : 52);
  const textAreaMaxW = width - (compact ? 114 : 142);

  const choiceLayout = fitSvgTextLayout({
    text: text.toUpperCase(),
    maxWidth: textAreaMaxW,
    baseFontSize: compact ? 31 : 40,
    minFontSize: compact ? 24 : 29,
    maxLines: 2,
    charWidthRatio: 0.64,
    preferSingleLineUntilFontSize: compact ? 27 : 34,
  });
  const choiceLineStep = Math.round(choiceLayout.fontSize * 1.12);
  const textX = compact ? 20 : 26;

  return (
    <g transform={`translate(0, ${yCenter})`}>
      <rect
        x={-width / 2}
        y={-cardH / 2}
        width={width}
        height={cardH}
        rx={compact ? 14 : 18}
        fill={cardBg}
        fillOpacity={0.96}
        stroke={borderColor}
        strokeWidth={compact ? 3.5 : 4.5}
      />
      <circle cx={badgeX} cy={0} r={badgeR} fill={badgeFill} />
      <text
        x={badgeX}
        y={compact ? 9 : 11}
        textAnchor="middle"
        fill="#090D14"
        fontSize={compact ? 26 : 33}
        fontWeight="900"
        className="stage-font-display"
      >
        {letter}
      </text>
      {choiceLayout.lines.map((line, lIdx) => {
        const totalH = (choiceLayout.lines.length - 1) * choiceLineStep;
        const yPos = choiceLayout.fontSize * 0.34 - totalH / 2 + lIdx * choiceLineStep;
        return (
          <OutlinedStageText
            key={lIdx}
            text={line}
            x={textX}
            y={yPos}
            fill="#FFFFFF"
            outline="#05080E"
            outlineWidth={0}
            fontSize={choiceLayout.fontSize}
          />
        );
      })}
    </g>
  );
}

export function KineticBeatsStack({
  beats,
  p,
  t = 0,
  centerX = 540,
  centerY = 1360,
  maxWidth = 860,
  maxHeight = 320,
  scale = 1,
  settled = false,
  maxSettledBeats = 3,
  disableIcons = false,
  centerFocus = false,
}: {
  beats: KineticBeat[];
  p: number;
  t?: number;
  centerX?: number;
  centerY?: number;
  maxWidth?: number;
  maxHeight?: number;
  scale?: number;
  settled?: boolean;
  maxSettledBeats?: number;
  disableIcons?: boolean;
  centerFocus?: boolean;
}) {
  if (!beats || beats.length === 0) return null;

  // VIDEO MODE: Sequential Spotlight — show 1 bold beat (or Choice A/B board) synced to VO!
  if (!settled) {
    let activeIdx = 0;
    for (let i = 0; i < beats.length; i++) {
      if (p >= beats[i].at) {
        activeIdx = i;
      }
    }

    const activeBeat = beats[activeIdx];
    const nextAt = beats[activeIdx + 1]?.at ?? 1;
    const span = Math.max(0.08, nextAt - activeBeat.at);
    const localP = clamp01((p - activeBeat.at) / span);

    const enter =
      activeIdx === 0 && p < 0.01
        ? 1
        : springPop(progressIn(localP, 0, 0.2), 6.2, 13.0);
    const exitFade =
      activeIdx < beats.length - 1
        ? 1 - progressIn(localP, 0.89, 1.0)
        : 1;
    const opacity = Math.max(0, Math.min(1, enter * 1.18) * exitFade);
    const clampedEnter = Math.min(1.04, enter);
    const holdZoomDrift = activeIdx === 0 && p < 0.01 ? 1 : 1 + 0.045 * localP;
    const popScale =
      (activeIdx === 0 && p < 0.01 ? 1 : 0.8 + 0.2 * clampedEnter) *
      holdZoomDrift *
      scale;
    const slideY = activeIdx === 0 && p < 0.01 ? 0 : (1 - clampedEnter) * 26;

    const sizeKey = activeBeat.size ?? 'lg';
    const cfg = centerFocus
      ? CENTER_VIDEO_SIZE_CONFIG[sizeKey]
      : VIDEO_SIZE_CONFIG[sizeKey];

    const hasChoices = Boolean(activeBeat.choices && activeBeat.choices.length === 2);
    const isOpenCallout = !hasChoices && activeBeat.ctaStyle === 'open';
    const isPill = !hasChoices && (activeBeat.tone === 'pill-red' || activeBeat.tone === 'pill-gold');

    if (opacity <= 0.005) return null;

    // CASE 1: Boxed A / B Choice Cards for option-based CTAs
    if (hasChoices && activeBeat.choices) {
      const promptLayout = fitSvgTextLayout({
        text: activeBeat.label,
        maxWidth,
        baseFontSize: centerFocus ? 58 : 48,
        minFontSize: 36,
        maxLines: 2,
        charWidthRatio: 0.65,
        preferSingleLineUntilFontSize: 44,
      });
      const promptLineStep = Math.round(promptLayout.fontSize * 1.14);
      const promptH = promptLayout.lines.length * promptLineStep;
      const cardW = Math.min(maxWidth, 820);
      const cardH = 102;
      const gapAfterPrompt = 24;
      const gapBetweenCards = 16;
      const totalBlockH = promptH + gapAfterPrompt + cardH * 2 + gapBetweenCards;
      const fitScale =
        maxHeight > 0 && totalBlockH > maxHeight
          ? Math.max(0.76, maxHeight / totalBlockH)
          : 1;

      const topY = -totalBlockH / 2;
      const promptCenterY = topY + promptH / 2;
      const cardAY = topY + promptH + gapAfterPrompt + cardH / 2;
      const cardBY = cardAY + cardH + gapBetweenCards;

      return (
        <g
          transform={`translate(${centerX}, ${centerY + slideY}) scale(${popScale * fitScale})`}
          opacity={opacity}
          filter="url(#paper-shadow-deep)"
        >
          <g transform={`translate(0, ${promptCenterY})`}>
            {promptLayout.lines.map((line, lIdx) => {
              const totalH = (promptLayout.lines.length - 1) * promptLineStep;
              const yPos = promptLayout.fontSize * 0.32 - totalH / 2 + lIdx * promptLineStep;
              return (
                <OutlinedStageText
                  key={lIdx}
                  text={line}
                  x={0}
                  y={yPos}
                  fill="#FACC15"
                  outline="#05080E"
                  outlineWidth={10}
                  fontSize={promptLayout.fontSize}
                />
              );
            })}
          </g>
          {renderChoiceCard({
            letter: 'A',
            text: activeBeat.choices[0],
            yCenter: cardAY,
            width: cardW,
            variant: 'A',
          })}
          {renderChoiceCard({
            letter: 'B',
            text: activeBeat.choices[1],
            yCenter: cardBY,
            width: cardW,
            variant: 'B',
          })}
        </g>
      );
    }

    // CASE 2: Pill / Open CTA Callout / Standard Bold Headline Beat
    const layout = fitSvgTextLayout({
      text: activeBeat.label,
      maxWidth: isPill || isOpenCallout ? maxWidth - 88 : maxWidth,
      baseFontSize: isPill
        ? Math.min(cfg.baseFont, centerFocus ? 58 : 52)
        : isOpenCallout
        ? Math.min(cfg.baseFont, centerFocus ? 60 : 54)
        : cfg.baseFont,
      minFontSize: isPill || isOpenCallout ? 38 : cfg.minFont,
      maxLines: cfg.maxLines,
      charWidthRatio: isPill || isOpenCallout ? 0.65 : 0.67,
      preferSingleLineUntilFontSize: isPill || isOpenCallout ? 46 : cfg.minFont + 4,
    });

    const lineStep = Math.round(layout.fontSize * 1.16);
    const blockH =
      isPill || isOpenCallout
        ? layout.lines.length * lineStep + (isOpenCallout ? 52 : 38)
        : layout.lines.length * lineStep;
    const showRupiah =
      !disableIcons &&
      !activeBeat.hideIcon &&
      (activeBeat.icon === 'rupiah' || isMoneyText(activeBeat.label));

    const fitHeightScale =
      maxHeight > 0 && blockH > maxHeight
        ? Math.max(0.8, maxHeight / blockH)
        : 1;
    const iconY = -(blockH / 2 + 48);
    const textShiftY = showRupiah ? 20 : 0;

    return (
      <g
        transform={`translate(${centerX}, ${centerY + textShiftY + slideY}) scale(${popScale * fitHeightScale})`}
        opacity={opacity}
        filter="url(#paper-shadow-deep)"
      >
        {showRupiah && (
          <Rupiah100kIcon x={0} y={iconY} scale={centerFocus ? 1.08 : 0.96} t={t} />
        )}

        {isPill ? (
          (() => {
            const isGoldPill = activeBeat.tone === 'pill-gold';
            const pillW = Math.min(maxWidth, Math.max(480, layout.estimatedWidth + 88));
            return (
              <g>
                <rect
                  x={-pillW / 2}
                  y={-blockH / 2}
                  width={pillW}
                  height={blockH}
                  rx="20"
                  fill={isGoldPill ? '#FACC15' : '#DC2626'}
                  stroke={isGoldPill ? '#FEF08A' : '#FCA5A5'}
                  strokeOpacity={0.95}
                  strokeWidth="5"
                />
                {isOpenCallout && (
                  <rect
                    x={-pillW / 2 - 8}
                    y={-blockH / 2 - 8}
                    width={pillW + 16}
                    height={blockH + 16}
                    rx="25"
                    fill="none"
                    stroke={isGoldPill ? '#FACC15' : '#EF4444'}
                    strokeOpacity={0.45}
                    strokeWidth="2.5"
                  />
                )}
                {layout.lines.map((line, lineIdx) => {
                  const textTotalH = (layout.lines.length - 1) * lineStep;
                  const yPos =
                    layout.fontSize * 0.34 - textTotalH / 2 + lineIdx * lineStep;
                  return (
                    <OutlinedStageText
                      key={lineIdx}
                      text={line}
                      x={0}
                      y={yPos}
                      fill={isGoldPill ? '#090D14' : '#FFFFFF'}
                      outline={isGoldPill ? '#FACC15' : '#7F1D1D'}
                      outlineWidth={0}
                      fontSize={layout.fontSize}
                    />
                  );
                })}
              </g>
            );
          })()
        ) : isOpenCallout ? (
          (() => {
            const cardW = Math.min(maxWidth, Math.max(540, layout.estimatedWidth + 96));
            return (
              <g>
                <rect
                  x={-cardW / 2}
                  y={-blockH / 2}
                  width={cardW}
                  height={blockH}
                  rx="20"
                  fill="#0B1120"
                  fillOpacity={0.95}
                  stroke="#FACC15"
                  strokeWidth="4.5"
                />
                <rect
                  x={-cardW / 2 + 8}
                  y={-blockH / 2 + 8}
                  width={cardW - 16}
                  height={blockH - 16}
                  rx="14"
                  fill="none"
                  stroke="#FEF08A"
                  strokeOpacity={0.28}
                  strokeWidth="1.5"
                />
                {layout.lines.map((line, lineIdx) => {
                  const textTotalH = (layout.lines.length - 1) * lineStep;
                  const yPos =
                    layout.fontSize * 0.34 - textTotalH / 2 + lineIdx * lineStep;
                  return (
                    <OutlinedStageText
                      key={lineIdx}
                      text={line}
                      x={0}
                      y={yPos}
                      fill="#FACC15"
                      outline="#05080E"
                      outlineWidth={6}
                      fontSize={layout.fontSize}
                    />
                  );
                })}
              </g>
            );
          })()
        ) : (
          (() => {
            const textFill =
              activeBeat.tone === 'gold'
                ? '#FACC15'
                : activeBeat.tone === 'red'
                ? '#F87171'
                : activeBeat.tone === 'muted'
                ? '#F1F5F9'
                : '#FFFFFF';
            const outlineW = layout.fontSize >= 58 ? 13 : 10;
            const ruleProgress = activeIdx === 0 && p < 0.01 ? 1 : progressIn(localP, 0.04, 0.36);
            const ruleW = Math.round(Math.min(340, Math.max(150, layout.estimatedWidth * 0.45)) * ruleProgress);
            const ruleY =
              layout.fontSize * 0.32 +
              ((layout.lines.length - 1) * lineStep) / 2 +
              Math.round(layout.fontSize * 0.42);
            const ruleFill =
              activeBeat.tone === 'red'
                ? '#EF4444'
                : activeBeat.tone === 'gold'
                ? '#FACC15'
                : '#38BDF8';
            return (
              <g>
                {layout.lines.map((line, lineIdx) => {
                  const textTotalH = (layout.lines.length - 1) * lineStep;
                  const yPos =
                    layout.fontSize * 0.32 - textTotalH / 2 + lineIdx * lineStep;
                  return (
                    <OutlinedStageText
                      key={lineIdx}
                      text={line}
                      x={0}
                      y={yPos}
                      fill={textFill}
                      outline="#05080E"
                      outlineWidth={outlineW}
                      fontSize={layout.fontSize}
                    />
                  );
                })}
                {ruleW > 8 && (
                  <rect
                    x={-ruleW / 2}
                    y={ruleY}
                    width={ruleW}
                    height="5"
                    rx="2.5"
                    fill={ruleFill}
                    opacity={0.92}
                  />
                )}
              </g>
            );
          })()
        )}
      </g>
    );
  }

  // STATIC / FB CAROUSEL MODE: show concise large-font beats strictly inside maxWidth
  const visibleBeats =
    beats.length <= maxSettledBeats
      ? beats
      : [beats[0], beats[Math.floor(beats.length / 2)], beats[beats.length - 1]].slice(
          0,
          maxSettledBeats
        );

  const hasAnyMoney =
    !disableIcons &&
    visibleBeats.some(
      (b) => !b.hideIcon && (b.icon === 'rupiah' || isMoneyText(b.label))
    );

  const prepared = visibleBeats.map((beat) => {
    const sizeKey = beat.size ?? 'md';
    const cfg = SETTLED_SIZE_CONFIG[sizeKey];
    const hasChoices = Boolean(beat.choices && beat.choices.length === 2);
    const isOpenCallout = !hasChoices && beat.ctaStyle === 'open';
    const isPill = !hasChoices && (beat.tone === 'pill-red' || beat.tone === 'pill-gold');

    const layout = fitSvgTextLayout({
      text: beat.label,
      maxWidth: isPill || isOpenCallout ? maxWidth - 80 : maxWidth,
      baseFontSize: hasChoices
        ? 38
        : isPill || isOpenCallout
        ? Math.min(cfg.baseFont, 42)
        : centerFocus
        ? cfg.baseFont + 4
        : cfg.baseFont,
      minFontSize: hasChoices ? 30 : 34,
      maxLines: hasChoices ? 2 : cfg.maxLines,
      charWidthRatio: isPill || isOpenCallout ? 0.64 : 0.66,
      preferSingleLineUntilFontSize: 38,
    });
    const lineStep = Math.round(layout.fontSize * 1.14);
    const textH = layout.lines.length * lineStep;
    const choicesExtraH = hasChoices ? 18 + 74 * 2 + 12 : 0;
    const blockH =
      isPill || isOpenCallout
        ? textH + 26
        : hasChoices
        ? textH + choicesExtraH
        : textH;

    return {
      beat,
      layout,
      lineStep,
      textH,
      blockH,
      gapAfter: cfg.gapAfter,
      isPill,
      isOpenCallout,
      hasChoices,
    };
  });

  const totalHeight = prepared.reduce(
    (sum, item, idx) => sum + item.blockH + (idx < prepared.length - 1 ? item.gapAfter : 0),
    0
  );

  const fitScale =
    maxHeight > 0 && totalHeight > maxHeight
      ? Math.max(0.76, maxHeight / totalHeight)
      : 1;
  const finalScale = scale * fitScale;

  const positioned = prepared.reduce<
    Array<(typeof prepared)[number] & { beatCenterY: number }>
  >((acc, item, idx) => {
    const prevBottom =
      idx === 0
        ? -totalHeight / 2
        : acc[idx - 1].beatCenterY + acc[idx - 1].blockH / 2 + acc[idx - 1].gapAfter;
    const beatCenterY = prevBottom + item.blockH / 2;
    acc.push({ ...item, beatCenterY });
    return acc;
  }, []);

  return (
    <g
      transform={`translate(${centerX}, ${centerY}) scale(${finalScale})`}
      filter="url(#paper-shadow-deep)"
    >
      {hasAnyMoney && (
        <Rupiah100kIcon
          x={maxWidth / 2 - 58}
          y={-totalHeight / 2 - 22}
          scale={0.7}
          settled={true}
        />
      )}

      {positioned.map((item, idx) => {
        const beatCenterY = item.beatCenterY;

        if (item.hasChoices && item.beat.choices) {
          const topY = -item.blockH / 2;
          const promptCenterY = topY + item.textH / 2;
          const cardAY = topY + item.textH + 18 + 74 / 2;
          const cardBY = cardAY + 74 + 12;
          const cardW = Math.min(maxWidth, 800);
          return (
            <g key={idx} transform={`translate(0, ${beatCenterY})`}>
              <g transform={`translate(0, ${promptCenterY})`}>
                {item.layout.lines.map((line, lineIdx) => {
                  const textTotalH = (item.layout.lines.length - 1) * item.lineStep;
                  const yPos =
                    item.layout.fontSize * 0.32 - textTotalH / 2 + lineIdx * item.lineStep;
                  return (
                    <OutlinedStageText
                      key={lineIdx}
                      text={line}
                      x={0}
                      y={yPos}
                      fill="#FACC15"
                      outline="#05080E"
                      outlineWidth={8}
                      fontSize={item.layout.fontSize}
                    />
                  );
                })}
              </g>
              {renderChoiceCard({
                letter: 'A',
                text: item.beat.choices[0],
                yCenter: cardAY,
                width: cardW,
                variant: 'A',
                compact: true,
              })}
              {renderChoiceCard({
                letter: 'B',
                text: item.beat.choices[1],
                yCenter: cardBY,
                width: cardW,
                variant: 'B',
                compact: true,
              })}
            </g>
          );
        }

        if (item.isPill) {
          const isGoldPill = item.beat.tone === 'pill-gold';
          const pillW = Math.min(maxWidth, Math.max(400, item.layout.estimatedWidth + 76));
          const pillH = item.blockH;
          return (
            <g key={idx} transform={`translate(0, ${beatCenterY})`}>
              <rect
                x={-pillW / 2}
                y={-pillH / 2}
                width={pillW}
                height={pillH}
                rx="14"
                fill={isGoldPill ? '#FACC15' : '#DC2626'}
                stroke={isGoldPill ? '#FEF08A' : '#FCA5A5'}
                strokeOpacity={0.85}
                strokeWidth="3.5"
              />
              {item.layout.lines.map((line, lineIdx) => {
                const textTotalH = (item.layout.lines.length - 1) * item.lineStep;
                const yPos =
                  item.layout.fontSize * 0.34 - textTotalH / 2 + lineIdx * item.lineStep;
                return (
                  <OutlinedStageText
                    key={lineIdx}
                    text={line}
                    x={0}
                    y={yPos}
                    fill={isGoldPill ? '#090D14' : '#FFFFFF'}
                    outline={isGoldPill ? '#FACC15' : '#7F1D1D'}
                    outlineWidth={0}
                    fontSize={item.layout.fontSize}
                  />
                );
              })}
            </g>
          );
        }

        if (item.isOpenCallout) {
          const cardW = Math.min(maxWidth, Math.max(440, item.layout.estimatedWidth + 80));
          const cardH = item.blockH;
          return (
            <g key={idx} transform={`translate(0, ${beatCenterY})`}>
              <rect
                x={-cardW / 2}
                y={-cardH / 2}
                width={cardW}
                height={cardH}
                rx="14"
                fill="#0B1120"
                fillOpacity={0.94}
                stroke="#FACC15"
                strokeWidth="3.5"
              />
              {item.layout.lines.map((line, lineIdx) => {
                const textTotalH = (item.layout.lines.length - 1) * item.lineStep;
                const yPos =
                  item.layout.fontSize * 0.34 - textTotalH / 2 + lineIdx * item.lineStep;
                return (
                  <OutlinedStageText
                    key={lineIdx}
                    text={line}
                    x={0}
                    y={yPos}
                    fill="#FACC15"
                    outline="#05080E"
                    outlineWidth={5}
                    fontSize={item.layout.fontSize}
                  />
                );
              })}
            </g>
          );
        }

        const textFill =
          item.beat.tone === 'gold'
            ? '#FACC15'
            : item.beat.tone === 'red'
            ? '#F87171'
            : item.beat.tone === 'muted'
            ? '#F1F5F9'
            : '#FFFFFF';
        const outlineW = item.layout.fontSize >= 46 ? 10 : 8;

        return (
          <g key={idx} transform={`translate(0, ${beatCenterY})`}>
            {item.layout.lines.map((line, lineIdx) => {
              const textTotalH = (item.layout.lines.length - 1) * item.lineStep;
              const yPos =
                item.layout.fontSize * 0.32 - textTotalH / 2 + lineIdx * item.lineStep;
              return (
                <OutlinedStageText
                  key={lineIdx}
                  text={line}
                  x={0}
                  y={yPos}
                  fill={textFill}
                  outline="#05080E"
                  outlineWidth={outlineW}
                  fontSize={item.layout.fontSize}
                />
              );
            })}
          </g>
        );
      })}
    </g>
  );
}
