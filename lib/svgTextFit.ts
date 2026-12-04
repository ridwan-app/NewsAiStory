export interface FittedTextLayout {
  lines: string[];
  fontSize: number;
  lineHeight: number;
  longestLineChars: number;
  estimatedWidth: number;
}

/**
 * Cleanly trims a string at word boundaries without cutting words mid-letter.
 */
export function trimAtWordBoundary(text: string, maxChars: number): string {
  const clean = text.trim().replace(/\s+/g, ' ');
  if (clean.length <= maxChars) return clean;
  const sliced = clean.slice(0, maxChars + 1);
  const lastSpace = sliced.lastIndexOf(' ');
  if (lastSpace > Math.floor(maxChars * 0.45)) {
    return sliced.slice(0, lastSpace).trim();
  }
  return clean;
}

function greedyWrapWords(words: string[], maxCharsPerLine: number): string[] {
  const lines: string[] = [];
  let current = '';

  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length > maxCharsPerLine && current) {
      lines.push(current);
      current = w;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function splitBalancedTwoLines(words: string[]): [string, string] | null {
  if (words.length < 2) return null;
  const full = words.join(' ');
  const mid = full.length / 2;

  let bestIdx = 1;
  let bestScore = Infinity;
  let runningLen = 0;

  for (let i = 0; i < words.length - 1; i++) {
    runningLen += words[i].length + (i > 0 ? 1 : 0);
    const leftLen = runningLen;
    const rightLen = full.length - runningLen - 1;
    const diff = Math.abs(leftLen - mid) + Math.abs(leftLen - rightLen) * 0.35;
    if (diff < bestScore) {
      bestScore = diff;
      bestIdx = i + 1;
    }
  }

  return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
}

function splitBalancedMultiLines(words: string[], targetLines: number): string[] {
  if (targetLines <= 1 || words.length <= 1) return [words.join(' ')];
  if (targetLines === 2) {
    const two = splitBalancedTwoLines(words);
    return two ?? [words.join(' ')];
  }
  const totalChars = words.join(' ').length;
  const approxPerLine = Math.max(8, Math.ceil(totalChars / targetLines));
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const candidate = current ? `${current} ${w}` : w;
    if (
      lines.length < targetLines - 1 &&
      current &&
      candidate.length > approxPerLine
    ) {
      lines.push(current);
      current = w;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Fits text cleanly into an SVG container width & maxLines budget.
 * Never truncates words mid-letter; automatically wraps at word boundaries
 * and scales font size smoothly when needed.
 */
export function fitSvgTextLayout({
  text,
  maxWidth,
  baseFontSize,
  minFontSize,
  maxLines = 2,
  charWidthRatio = 0.58,
  preferSingleLineUntilFontSize,
}: {
  text: string;
  maxWidth: number;
  baseFontSize: number;
  minFontSize: number;
  maxLines?: number;
  charWidthRatio?: number;
  preferSingleLineUntilFontSize?: number;
}): FittedTextLayout {
  if (text.includes('\n')) {
    const explicitLines = text
      .split('\n')
      .map((l) => l.trim().replace(/\s+/g, ' '))
      .filter(Boolean);
    if (explicitLines.length > 0) {
      const longest = Math.max(...explicitLines.map((l) => l.length));
      for (let fs = baseFontSize; fs >= minFontSize; fs -= 1) {
        const estWidth = longest * fs * charWidthRatio;
        if (estWidth <= maxWidth) {
          return {
            lines: explicitLines,
            fontSize: fs,
            lineHeight: Math.round(fs * 1.24),
            longestLineChars: longest,
            estimatedWidth: Math.ceil(estWidth),
          };
        }
      }
      const safeFontSize = Math.max(
        12,
        Math.min(
          minFontSize,
          Math.floor(maxWidth / Math.max(1, longest * charWidthRatio))
        )
      );
      return {
        lines: explicitLines,
        fontSize: safeFontSize,
        lineHeight: Math.round(safeFontSize * 1.24),
        longestLineChars: longest,
        estimatedWidth: Math.ceil(longest * safeFontSize * charWidthRatio),
      };
    }
  }

  const clean = text.trim().replace(/\s+/g, ' ');
  if (!clean) {
    return {
      lines: [''],
      fontSize: baseFontSize,
      lineHeight: Math.round(baseFontSize * 1.24),
      longestLineChars: 0,
      estimatedWidth: 0,
    };
  }

  const words = clean.split(' ').filter(Boolean);
  const singleThreshold = preferSingleLineUntilFontSize ?? minFontSize;

  // 1. Try single line first down to preferSingleLineUntilFontSize
  for (let fs = baseFontSize; fs >= singleThreshold; fs -= 1) {
    const estWidth = clean.length * fs * charWidthRatio;
    if (estWidth <= maxWidth) {
      return {
        lines: [clean],
        fontSize: fs,
        lineHeight: Math.round(fs * 1.24),
        longestLineChars: clean.length,
        estimatedWidth: Math.ceil(estWidth),
      };
    }
  }

  // 2. Try balanced 2-line layout before falling back to 3+ lines when font size remains large
  const twoLineMinFs =
    maxLines > 2
      ? Math.max(minFontSize, Math.round(baseFontSize * 0.6))
      : minFontSize;
  if (maxLines >= 2 && words.length >= 2) {
    const balanced = splitBalancedTwoLines(words);
    if (balanced) {
      const longest = Math.max(balanced[0].length, balanced[1].length);
      for (let fs = baseFontSize; fs >= twoLineMinFs; fs -= 1) {
        const estWidth = longest * fs * charWidthRatio;
        if (estWidth <= maxWidth) {
          return {
            lines: balanced,
            fontSize: fs,
            lineHeight: Math.round(fs * 1.24),
            longestLineChars: longest,
            estimatedWidth: Math.ceil(estWidth),
          };
        }
      }
    }
  }

  // 3. Try multi-line (2..maxLines) with word boundaries, stepping font size down smoothly
  if (maxLines >= 2 && words.length >= 2) {
    for (let fs = baseFontSize; fs >= minFontSize; fs -= 1) {
      const maxChars = Math.max(6, Math.floor(maxWidth / (fs * charWidthRatio)));

      const wrapped = greedyWrapWords(words, maxChars);
      if (wrapped.length <= maxLines) {
        const longest = Math.max(...wrapped.map((l) => l.length));
        const estWidth = longest * fs * charWidthRatio;
        if (estWidth <= maxWidth) {
          return {
            lines: wrapped,
            fontSize: fs,
            lineHeight: Math.round(fs * 1.24),
            longestLineChars: longest,
            estimatedWidth: Math.ceil(estWidth),
          };
        }
      }
    }
  }

  // 3. Final safety net: keep ALL words in <= maxLines and scale font size to guarantee fit
  const fallbackLines =
    maxLines <= 1 ? [clean] : splitBalancedMultiLines(words, maxLines);
  const longest = Math.max(...fallbackLines.map((l) => l.length));
  const safeFontSize = Math.max(
    12,
    Math.min(
      minFontSize,
      Math.floor(maxWidth / Math.max(1, longest * charWidthRatio))
    )
  );
  return {
    lines: fallbackLines,
    fontSize: safeFontSize,
    lineHeight: Math.round(safeFontSize * 1.24),
    longestLineChars: longest,
    estimatedWidth: Math.ceil(longest * safeFontSize * charWidthRatio),
  };
}
