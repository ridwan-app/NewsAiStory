'use client';

import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ImagePlus,
  Loader2,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { FbAspectRatio, FbSlideStage } from '@/components/motion/FbSlideStage';
import { ALL_EMBLEM_ASSET_URLS } from '@/lib/emblems';
import { renderSvgElementToPngBlob } from '@/lib/fbImageExporter';
import { preloadStageImages } from '@/lib/stageImageCache';
import {
  CustomSceneVisual,
  DesignStyleId,
  StoryTheme,
  getFbFeedPostKit,
} from '@/lib/themes';
import { triggerBlobDownload } from '@/lib/videoExporter';

type FbFormatMode = 'carousel' | 'single';
type NarrativeStyle = 'chronology' | 'debate' | 'bullets';

function normalizeTag(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, '');
  if (!cleaned) return '';
  return cleaned.startsWith('#') ? cleaned : `#${cleaned}`;
}

export function FbPostStudio({
  theme,
  selectedTitle,
  designStyle,
  photoOverrides,
  sourceFooter,
  onChangeSourceFooter,
  kineticMode,
  onPickScenePhoto,
  onClearScenePhoto,
}: {
  theme: StoryTheme;
  selectedTitle: string;
  designStyle: DesignStyleId;
  photoOverrides: Record<number, string>;
  sourceFooter?: string;
  onChangeSourceFooter?: (next: string) => void;
  kineticMode?: boolean;
  onPickScenePhoto: (sceneIdx: number) => void;
  onClearScenePhoto: (sceneIdx: number) => void;
}) {
  const initialKit = useMemo(
    () => getFbFeedPostKit(theme, selectedTitle),
    [theme, selectedTitle]
  );

  const [ratio, setRatio] = useState<FbAspectRatio>('4:5');
  const [formatMode, setFormatMode] = useState<FbFormatMode>('carousel');
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);

  const [narrativeStyle, setNarrativeStyle] = useState<NarrativeStyle>('chronology');
  const [hookText, setHookText] = useState<string>(initialKit.hookAboveFold);
  const [bodyByStyle, setBodyByStyle] = useState<Record<NarrativeStyle, string>>({
    chronology: initialKit.narrativeChronology,
    debate: initialKit.narrativeDebate,
    bullets: initialKit.narrativeBullets,
  });
  const [closingCta, setClosingCta] = useState<string>(initialKit.closingCta);
  const [pinnedComment, setPinnedComment] = useState<string>(theme.publishKit.pinnedComment);

  const [selectedTags, setSelectedTags] = useState<string[]>(() =>
    Array.from(
      new Set([
        ...initialKit.hashtagsTopic,
        ...initialKit.hashtagsNational,
        ...initialKit.hashtagsBrand,
      ])
    )
  );
  const [customTagInput, setCustomTagInput] = useState<string>('');
  const [extraTags, setExtraTags] = useState<string[]>([]);

  const [isExportingPng, setIsExportingPng] = useState<boolean>(false);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showFullPreview, setShowFullPreview] = useState<boolean>(false);

  const slideSvgRef = useRef<SVGSVGElement | null>(null);

  const storyChapters = useMemo(
    () => theme.scenes.filter((s) => s.index !== '00'),
    [theme.scenes]
  );

  const sceneVisuals: CustomSceneVisual[] = useMemo(() => {
    if (theme.customVisual?.scenes && theme.customVisual.scenes.length > 0) {
      return storyChapters.map((_, idx) => {
        const match = theme.customVisual?.scenes.find(
          (sv) => sv.sceneIndex === idx + 1
        );
        return (
          match ?? {
            sceneIndex: idx + 1,
            headlineBadge: storyChapters[idx]?.shortTitle.toUpperCase() || 'FAKTA',
            heroProp: 'news_headline',
            statLabel: theme.category,
          }
        );
      });
    }
    return storyChapters.map((ch, idx) => ({
      sceneIndex: idx + 1,
      headlineBadge: ch.shortTitle.toUpperCase().slice(0, 16),
      heroProp: 'news_headline',
      statLabel: theme.category,
    }));
  }, [theme.customVisual, theme.category, storyChapters]);

  const safeSlideIdx =
    formatMode === 'single'
      ? 0
      : Math.max(0, Math.min(storyChapters.length - 1, activeSlideIdx));

  const currentChapter = storyChapters[safeSlideIdx] ?? theme.scenes[1] ?? theme.scenes[0];
  const currentVisual = sceneVisuals[safeSlideIdx] ?? {
    sceneIndex: 1 as const,
    headlineBadge: 'NEWS',
    heroProp: 'news_headline' as const,
  };
  const currentSceneNumber = safeSlideIdx + 1;

  const activeBody = bodyByStyle[narrativeStyle];

  const fullPostCaption = useMemo(() => {
    const parts = [hookText.trim(), activeBody.trim(), closingCta.trim()].filter(Boolean);
    const hashStr = selectedTags.join(' ').trim();
    return hashStr ? `${parts.join('\n\n')}\n\n${hashStr}` : parts.join('\n\n');
  }, [hookText, activeBody, closingCta, selectedTags]);

  const copyText = useCallback(async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  }, []);

  const toggleTag = useCallback((tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }, []);

  const handleAddCustomTag = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const tag = normalizeTag(customTagInput);
      if (!tag || tag.length < 2) return;
      setExtraTags((prev) => (prev.includes(tag) ? prev : [...prev, tag]));
      setSelectedTags((prev) => (prev.includes(tag) ? prev : [...prev, tag]));
      setCustomTagInput('');
    },
    [customTagInput]
  );

  const handleResetCopy = useCallback(() => {
    const fresh = getFbFeedPostKit(theme, selectedTitle);
    setHookText(fresh.hookAboveFold);
    setBodyByStyle({
      chronology: fresh.narrativeChronology,
      debate: fresh.narrativeDebate,
      bullets: fresh.narrativeBullets,
    });
    setClosingCta(fresh.closingCta);
    setPinnedComment(theme.publishKit.pinnedComment);
    setSelectedTags(
      Array.from(
        new Set([
          ...fresh.hashtagsTopic,
          ...fresh.hashtagsNational,
          ...fresh.hashtagsBrand,
        ])
      )
    );
    setExtraTags([]);
  }, [theme, selectedTitle]);

  const waitTwoFrames = () =>
    new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });

  const handleExportCurrentSlide = useCallback(async () => {
    if (isExportingPng) return;
    setIsExportingPng(true);
    setExportStatus('Menyiapkan PNG...');
    try {
      await preloadStageImages([
        ...(theme.customVisual?.scenes.map((s) => s.photoUrl) ?? []),
        ...Object.values(photoOverrides),
        ...ALL_EMBLEM_ASSET_URLS,
      ]);
      await waitTwoFrames();
      const svgEl = slideSvgRef.current;
      if (!svgEl) throw new Error('Kanvas slide tidak ditemukan.');
      const w = 1080;
      const h = ratio === '4:5' ? 1350 : 1080;
      const blob = await renderSvgElementToPngBlob(svgEl, w, h);
      const suffix = formatMode === 'single' ? 'Poster' : `Slide0${safeSlideIdx + 1}`;
      triggerBlobDownload(blob, `NewsAiStory_FB_${theme.id}_${suffix}_${w}x${h}.png`);
      setExportStatus(`Berhasil mengunduh ${suffix}.png`);
    } catch (err) {
      setExportStatus(err instanceof Error ? err.message : 'Gagal ekspor PNG.');
    } finally {
      setIsExportingPng(false);
    }
  }, [isExportingPng, theme, photoOverrides, ratio, formatMode, safeSlideIdx]);

  const handleExportAllSlides = useCallback(async () => {
    if (isExportingPng) return;
    setIsExportingPng(true);
    const prevIdx = safeSlideIdx;
    try {
      await preloadStageImages([
        ...(theme.customVisual?.scenes.map((s) => s.photoUrl) ?? []),
        ...Object.values(photoOverrides),
        ...ALL_EMBLEM_ASSET_URLS,
      ]);
      const w = 1080;
      const h = ratio === '4:5' ? 1350 : 1080;
      for (let i = 0; i < storyChapters.length; i++) {
        setExportStatus(`Merender Slide ${i + 1} / ${storyChapters.length}...`);
        setActiveSlideIdx(i);
        await waitTwoFrames();
        await new Promise((r) => setTimeout(r, 90));
        const svgEl = slideSvgRef.current;
        if (!svgEl) continue;
        const blob = await renderSvgElementToPngBlob(svgEl, w, h);
        triggerBlobDownload(
          blob,
          `NewsAiStory_FB_${theme.id}_Slide0${i + 1}_${w}x${h}.png`
        );
        await new Promise((r) => setTimeout(r, 180));
      }
      setActiveSlideIdx(prevIdx);
      setExportStatus(`${storyChapters.length} slide PNG berhasil diunduh.`);
    } catch (err) {
      setExportStatus(err instanceof Error ? err.message : 'Gagal ekspor semua slide.');
    } finally {
      setIsExportingPng(false);
    }
  }, [isExportingPng, safeSlideIdx, theme, photoOverrides, ratio, storyChapters.length]);

  const tierGroups = [
    { label: 'Topik', tags: initialKit.hashtagsTopic },
    { label: 'Nasional', tags: initialKit.hashtagsNational },
    {
      label: 'Akun & Tambahan',
      tags: Array.from(new Set([...initialKit.hashtagsBrand, ...extraTags])),
    },
  ];

  const previewTruncated =
    fullPostCaption.length > 135 && !showFullPreview
      ? `${fullPostCaption.slice(0, 135).trimEnd()}... `
      : fullPostCaption;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: Poster / Carousel Slide Generator */}
      <section
        aria-label="Desain Gambar Facebook"
        className="lg:col-span-5 lg:sticky lg:top-20 space-y-3"
      >
        <div className="mx-auto w-full max-w-[400px] rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] p-3.5 space-y-3">
          {/* Format & Aspect Ratio Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-lg border border-[#DFDAD0] bg-[#EFECE5] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setFormatMode('carousel')}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer whitespace-nowrap ${
                  formatMode === 'carousel'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E]'
                }`}
              >
                Carousel (5 Slide)
              </button>
              <button
                type="button"
                onClick={() => setFormatMode('single')}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer whitespace-nowrap ${
                  formatMode === 'single'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E]'
                }`}
              >
                Poster Tunggal
              </button>
            </div>

            <div className="inline-flex rounded-lg border border-[#DFDAD0] bg-[#EFECE5] p-0.5 text-xs">
              {(['4:5', '1:1'] as FbAspectRatio[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRatio(r)}
                  className={`px-2.5 py-1 rounded-md font-mono font-semibold cursor-pointer ${
                    ratio === r ? 'bg-white text-[#C2410C] shadow-xs' : 'text-[#57534E]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Live SVG Poster Canvas */}
          <div className="rounded-xl overflow-hidden border border-[#DED8CC] bg-[#090D14] shadow-sm relative">
            <FbSlideStage
              ratio={ratio}
              slideNumber={formatMode === 'single' ? 1 : safeSlideIdx + 1}
              totalSlides={formatMode === 'single' ? 1 : storyChapters.length}
              sceneChapter={currentChapter}
              sceneVisual={currentVisual}
              selectedTitle={selectedTitle}
              designStyle={designStyle}
              paletteId={theme.customVisual?.palette}
              newsMode={theme.customVisual?.newsMode ?? true}
              photoUrlOverride={photoOverrides[currentSceneNumber]}
              showHeroCoverTitle={safeSlideIdx === 0}
              sourceFooter={sourceFooter}
              kineticModeOverride={kineticMode}
              svgRef={slideSvgRef}
            />

            {formatMode === 'carousel' && storyChapters.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlideIdx((i) =>
                      i <= 0 ? storyChapters.length - 1 : i - 1
                    )
                  }
                  aria-label="Slide sebelumnya"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 text-white hover:bg-black/75 flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlideIdx((i) =>
                      i >= storyChapters.length - 1 ? 0 : i + 1
                    )
                  }
                  aria-label="Slide berikutnya"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 text-white hover:bg-black/75 flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Slide Dots / Photo Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {formatMode === 'carousel' ? (
              <div className="flex items-center gap-1">
                {storyChapters.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`px-2 py-1 rounded text-[11px] font-mono font-bold cursor-pointer ${
                      idx === safeSlideIdx
                        ? 'bg-[#1C1917] text-[#FAF8F4]'
                        : 'bg-white border border-[#DFDAD0] text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            ) : (
              <span className="text-xs font-mono text-[#57534E]">
                {ratio === '4:5' ? '1080×1350 px' : '1080×1080 px'}
              </span>
            )}

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onPickScenePhoto(currentSceneNumber)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#DFDAD0] bg-white hover:bg-[#EFECE5] text-xs font-medium text-[#1C1917] cursor-pointer whitespace-nowrap"
              >
                <ImagePlus className="w-3.5 h-3.5 text-[#C2410C]" />
                <span>Ganti Foto</span>
              </button>
              {photoOverrides[currentSceneNumber] && (
                <button
                  type="button"
                  onClick={() => onClearScenePhoto(currentSceneNumber)}
                  title="Kembalikan foto bawaan"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-[#DFDAD0] bg-white text-[#78716C] hover:text-[#DC2626] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Optional Editable Footer Source Attribution for FB Slides */}
          {onChangeSourceFooter && (
            <div className="pt-2 border-t border-[#E6E1D6] space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <label htmlFor="fb-source-footer" className="font-semibold text-[#57534E]">
                  Footer Sumber Berita
                </label>
                {sourceFooter && (
                  <button
                    type="button"
                    onClick={() => onChangeSourceFooter('')}
                    className="text-[#78716C] hover:text-[#DC2626] font-medium cursor-pointer"
                  >
                    Kosongkan
                  </button>
                )}
              </div>
              <input
                id="fb-source-footer"
                type="text"
                value={sourceFooter ?? ''}
                onChange={(e) => onChangeSourceFooter(e.target.value)}
                placeholder="Contoh: Sumber: CNN Indonesia, Kompas (kosongkan jika tanpa sumber)"
                className="w-full px-2.5 py-1.5 rounded-md border border-[#DFDAD0] bg-white text-xs text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#C2410C]"
              />
            </div>
          )}

          {/* Download PNG Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-[#E6E1D6]">
            <button
              type="button"
              disabled={isExportingPng}
              onClick={handleExportCurrentSlide}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#DFDAD0] bg-white hover:bg-[#F5F1E8] text-xs font-semibold text-[#1C1917] disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              {isExportingPng ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{formatMode === 'single' ? 'Unduh Poster PNG' : `Unduh Slide 0${safeSlideIdx + 1}`}</span>
            </button>

            {formatMode === 'carousel' && (
              <button
                type="button"
                disabled={isExportingPng}
                onClick={handleExportAllSlides}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#C2410C] hover:bg-[#9A3412] text-xs font-semibold text-white disabled:opacity-50 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh 5 Slide (.png)</span>
              </button>
            )}
          </div>

          {exportStatus && (
            <p className="text-[11px] font-medium text-[#57534E] text-center">
              {exportStatus}
            </p>
          )}
        </div>
      </section>

      {/* Right Column: Structured FB Long-Form Copywriter + Smart Hashtags + Live Preview */}
      <div className="lg:col-span-7 space-y-5">
        <section className="rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-[#1C1917]">
              Narasi Panjang &amp; Hashtags Facebook
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DFDAD0] bg-white text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={() => copyText('fb-full', fullPostCaption)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1C1917] text-[#FAF8F4] text-xs font-semibold hover:bg-[#332E2A] cursor-pointer whitespace-nowrap"
              >
                {copiedKey === 'fb-full' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedKey === 'fb-full' ? 'Tersalin' : 'Salin Narasi + Hashtag'}</span>
              </button>
            </div>
          </div>

          {/* 3 Narrative Style Switcher */}
          <div className="inline-flex flex-wrap rounded-lg border border-[#DFDAD0] bg-[#EFECE5] p-1 text-xs gap-1">
            {(
              [
                { id: 'chronology', label: 'Kronologi & Fakta' },
                { id: 'debate', label: 'Analisis & Debat' },
                { id: 'bullets', label: 'Ringkas & Poin' },
              ] as Array<{ id: NarrativeStyle; label: string }>
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setNarrativeStyle(item.id)}
                className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  narrativeStyle === item.id
                    ? 'bg-white text-[#C2410C] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Hook Above the Fold */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="fb-hook-input"
                className="text-xs font-bold text-[#1C1917]"
              >
                Hook Pembuka (Sebelum &ldquo;Lihat selengkapnya&rdquo;)
              </label>
              <span
                className={`text-[11px] font-mono tabular-nums ${
                  hookText.length > 130 ? 'text-[#C2410C] font-semibold' : 'text-[#78716C]'
                }`}
              >
                {hookText.length} / 125 karakter
              </span>
            </div>
            <textarea
              id="fb-hook-input"
              rows={2}
              value={hookText}
              onChange={(e) => setHookText(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E5E0D5] bg-white text-sm font-semibold text-[#1C1917] focus:outline-none focus:border-[#C2410C] resize-none"
            />
          </div>

          {/* Main Long-Form Body */}
          <div className="space-y-1.5">
            <label
              htmlFor="fb-body-input"
              className="text-xs font-bold text-[#1C1917] block"
            >
              Isi Narasi
            </label>
            <textarea
              id="fb-body-input"
              rows={8}
              value={activeBody}
              onChange={(e) =>
                setBodyByStyle((prev) => ({
                  ...prev,
                  [narrativeStyle]: e.target.value,
                }))
              }
              className="w-full px-3 py-2.5 rounded-lg border border-[#E5E0D5] bg-white text-sm text-[#292524] leading-relaxed focus:outline-none focus:border-[#C2410C] resize-y"
            />
          </div>

          {/* Comment Bait CTA */}
          <div className="space-y-1.5">
            <label
              htmlFor="fb-cta-input"
              className="text-xs font-bold text-[#1C1917] block"
            >
              Ajakan Komentar
            </label>
            <textarea
              id="fb-cta-input"
              rows={2}
              value={closingCta}
              onChange={(e) => setClosingCta(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E5E0D5] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#C2410C] resize-none"
            />
          </div>

          {/* 3-Tier Smart Hashtags */}
          <div className="space-y-3 pt-2 border-t border-[#E6E1D6]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#1C1917]">
                Hashtags Terstruktur
              </span>
              <span className="text-[11px] font-mono tabular-nums text-[#78716C]">
                {selectedTags.length} dipilih
              </span>
            </div>

            <div className="space-y-2.5">
              {tierGroups.map((group) => (
                <div key={group.label} className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-mono text-[#78716C] w-28 shrink-0">
                    {group.label}
                  </span>
                  {group.tags.map((tag) => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        aria-pressed={active}
                        className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-[#C2410C] bg-[#FFF7ED] text-[#9A3412]'
                            : 'border-[#E5E0D5] bg-white text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <form onSubmit={handleAddCustomTag} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={customTagInput}
                onChange={(e) => setCustomTagInput(e.target.value)}
                placeholder="Tambah #hashtag baru..."
                className="flex-1 px-3 py-1.5 rounded-lg border border-[#E5E0D5] bg-white text-xs text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#C2410C]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DFDAD0] bg-white hover:bg-[#EFECE5] text-xs font-semibold text-[#1C1917] cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah</span>
              </button>
            </form>
          </div>
        </section>

        {/* Pinned Comment & Live Feed Preview */}
        <section className="rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#1C1917]">
              Pratinjau Postingan Facebook
            </h3>
            <button
              type="button"
              onClick={() => copyText('fb-pin', pinnedComment)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DFDAD0] bg-white hover:bg-[#EFECE5] text-xs font-semibold text-[#1C1917] cursor-pointer whitespace-nowrap"
            >
              {copiedKey === 'fb-pin' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedKey === 'fb-pin' ? 'Pin Tersalin' : 'Salin Komentar Pin'}</span>
            </button>
          </div>

          {/* Authentic Minimal FB Feed Card */}
          <div className="rounded-lg border border-[#E5E0D5] bg-white p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div className="font-bold text-[#1C1917]">News AiStory</div>
              <span className="font-mono text-[#78716C]">
                {formatMode === 'carousel'
                  ? `Carousel ${storyChapters.length} Slide (${ratio})`
                  : `Poster ${ratio}`}
              </span>
            </div>

            <div className="text-sm text-[#292524] leading-relaxed whitespace-pre-line">
              {previewTruncated}
              {fullPostCaption.length > 135 && (
                <button
                  type="button"
                  onClick={() => setShowFullPreview((v) => !v)}
                  className="font-semibold text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                >
                  {showFullPreview ? ' Ringkas' : 'Lihat selengkapnya'}
                </button>
              )}
            </div>

            <div className="pt-2 border-t border-[#F0ECE3]">
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-[#78716C]">
                  Komentar Pertama (Pin)
                </span>
                <input
                  type="text"
                  value={pinnedComment}
                  onChange={(e) => setPinnedComment(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-md border border-[#E5E0D5] bg-[#FAF8F4] text-xs text-[#292524] focus:outline-none focus:border-[#C2410C]"
                />
              </label>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
