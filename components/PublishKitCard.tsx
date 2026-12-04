'use client';

import React, { useCallback, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { StoryTheme } from '@/lib/themes';

type PlatformTab = 'youtube' | 'facebook';

function buildDefaultYtTitleWithHashtags(
  selectedTitle: string,
  ytHashtags: string,
  suffix: string
): string {
  const cleanTitle = selectedTitle.trim();
  const rawTags = ytHashtags
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.startsWith('#'));
  const fallbackTags = suffix
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.startsWith('#'));

  const tags = rawTags.length > 0 ? rawTags : fallbackTags;
  let result = cleanTitle;

  for (const tag of tags) {
    const candidate = `${result} ${tag}`.trim();
    if (candidate.length <= 100) {
      result = candidate;
    } else if (result === cleanTitle) {
      break;
    }
  }

  return result;
}

function buildDefaultFbCaptionWithHashtags(caption: string, hashtags: string): string {
  return `${caption.trim()}\n\n${hashtags.trim()}`.trim();
}

export function PublishKitCard({
  theme,
  selectedTitle,
  onOpenFbPostMode,
}: {
  theme: StoryTheme;
  selectedTitle: string;
  onOpenFbPostMode?: () => void;
}) {
  const [platform, setPlatform] = useState<PlatformTab>('youtube');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Per-field manual edits (null = follow live theme/selectedTitle defaults)
  const [customYtTitle, setCustomYtTitle] = useState<string | null>(null);
  const [ytDescription, setYtDescription] = useState<string>(theme.publishKit.ytDescription);
  const [ytTags, setYtTags] = useState<string>(theme.publishKit.ytTags);

  const [fbCaptionWithHashtags, setFbCaptionWithHashtags] = useState<string>(() =>
    buildDefaultFbCaptionWithHashtags(
      theme.publishKit.fbReelsCaption,
      theme.publishKit.fbReelsHashtags
    )
  );

  const [coverText, setCoverText] = useState<string>(theme.publishKit.coverOverlayText);
  const [pinnedComment, setPinnedComment] = useState<string>(theme.publishKit.pinnedComment);

  const ytTitleWithHashtags =
    customYtTitle !== null
      ? customYtTitle
      : buildDefaultYtTitleWithHashtags(
          selectedTitle,
          theme.publishKit.ytHashtags,
          theme.publishKit.ytTitleSuffix
        );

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

  const handleResetDefaults = useCallback(() => {
    setCustomYtTitle(null);
    setYtDescription(theme.publishKit.ytDescription);
    setYtTags(theme.publishKit.ytTags);
    setFbCaptionWithHashtags(
      buildDefaultFbCaptionWithHashtags(
        theme.publishKit.fbReelsCaption,
        theme.publishKit.fbReelsHashtags
      )
    );
    setCoverText(theme.publishKit.coverOverlayText);
    setPinnedComment(theme.publishKit.pinnedComment);
  }, [theme]);

  const handleCopyFullBundle = useCallback(() => {
    if (platform === 'youtube') {
      const bundle = [
        `JUDUL + HASHTAGS YOUTUBE SHORTS:\n${ytTitleWithHashtags}`,
        `DESKRIPSI:\n${ytDescription}`,
        `TAGS (YT STUDIO):\n${ytTags}`,
        `TEKS COVER:\n${coverText}`,
        `KOMENTAR PERTAMA (PINNED):\n${pinnedComment}`,
      ].join('\n\n────────────────────────\n\n');
      copyText('bundle', bundle);
    } else {
      const bundle = [
        `CAPTION + HASHTAGS FACEBOOK REELS:\n${fbCaptionWithHashtags}`,
        `TEKS COVER REELS:\n${coverText}`,
        `KOMENTAR PERTAMA (PINNED):\n${pinnedComment}`,
      ].join('\n\n────────────────────────\n\n');
      copyText('bundle', bundle);
    }
  }, [
    platform,
    ytTitleWithHashtags,
    ytDescription,
    ytTags,
    fbCaptionWithHashtags,
    coverText,
    pinnedComment,
    copyText,
  ]);

  return (
    <section
      id="publish-kit"
      className="rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg font-bold text-[#1C1917]">
          Paket Publikasi
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DFDAD0] bg-white text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleCopyFullBundle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1C1917] text-[#FAF8F4] text-xs font-semibold hover:bg-[#332E2A] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedKey === 'bundle' ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedKey === 'bundle' ? 'Paket Tersalin' : 'Salin Semua Paket'}</span>
          </button>
        </div>
      </div>

      {/* Platform Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[#DFDAD0] bg-[#EFECE5] p-1 text-xs">
          <button
            type="button"
            onClick={() => setPlatform('youtube')}
            className={`px-3.5 py-1.5 rounded-md font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              platform === 'youtube'
                ? 'bg-white text-[#C2410C] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            YouTube Shorts
          </button>
          <button
            type="button"
            onClick={() => setPlatform('facebook')}
            className={`px-3.5 py-1.5 rounded-md font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              platform === 'facebook'
                ? 'bg-white text-[#C2410C] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Facebook Reels
          </button>
        </div>

        {onOpenFbPostMode && (
          <button
            type="button"
            onClick={onOpenFbPostMode}
            className="text-xs font-semibold text-[#C2410C] hover:text-[#9A3412] underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Buka Studio Post Gambar &amp; Narasi FB →
          </button>
        )}
      </div>

      {platform === 'youtube' ? (
        <div className="space-y-3.5">
          {/* YT Shorts Title + Merged Hashtags */}
          <div className="rounded-lg border border-[#E5E0D5] bg-white p-3.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#1C1917]">
                  Judul + Hashtags YouTube Shorts
                </span>
                <span
                  className={`text-[11px] font-mono tabular-nums ${
                    ytTitleWithHashtags.length > 100
                      ? 'text-[#DC2626] font-semibold'
                      : 'text-[#78716C]'
                  }`}
                >
                  {ytTitleWithHashtags.length} / 100 karakter
                </span>
              </div>
              <CopyMiniButton
                copied={copiedKey === 'yt-title'}
                onClick={() => copyText('yt-title', ytTitleWithHashtags)}
                label="Salin Judul + Hashtag"
              />
            </div>
            <textarea
              rows={2}
              value={ytTitleWithHashtags}
              onChange={(e) => setCustomYtTitle(e.target.value)}
              aria-label="Judul dan Hashtags YouTube Shorts"
              className="w-full px-3 py-2 rounded-md border border-[#E5E0D5] bg-[#FAF8F4] text-sm font-semibold text-[#1C1917] focus:outline-none focus:border-[#C2410C] resize-none"
            />
            {ytTitleWithHashtags.length > 100 && (
              <p className="text-[11px] text-[#DC2626]">
                Melebihi batas 100 karakter YouTube Shorts—kurangi 1 hashtag agar tidak terpotong saat unggah.
              </p>
            )}
          </div>

          {/* YT Shorts Description */}
          <div className="rounded-lg border border-[#E5E0D5] bg-white p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#1C1917]">
                Deskripsi YouTube Shorts
              </span>
              <CopyMiniButton
                copied={copiedKey === 'yt-desc'}
                onClick={() => copyText('yt-desc', ytDescription)}
                label="Salin Deskripsi"
              />
            </div>
            <textarea
              rows={6}
              value={ytDescription}
              onChange={(e) => setYtDescription(e.target.value)}
              aria-label="Deskripsi YouTube Shorts"
              className="w-full px-3 py-2 rounded-md border border-[#E5E0D5] bg-[#FAF8F4] text-xs sm:text-sm text-[#292524] leading-relaxed focus:outline-none focus:border-[#C2410C] resize-y"
            />
          </div>

          {/* YT Studio Tags */}
          <div className="rounded-lg border border-[#E5E0D5] bg-white p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#1C1917]">
                Tags YT Studio
              </span>
              <CopyMiniButton
                copied={copiedKey === 'yt-tags'}
                onClick={() => copyText('yt-tags', ytTags)}
              />
            </div>
            <textarea
              rows={2}
              value={ytTags}
              onChange={(e) => setYtTags(e.target.value)}
              aria-label="Tags YouTube Studio"
              className="w-full px-3 py-2 rounded-md border border-[#E5E0D5] bg-[#FAF8F4] text-xs text-[#44403C] focus:outline-none focus:border-[#C2410C] resize-none"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-3.5">
          {/* FB Reels Caption + Merged Hashtags */}
          <div className="rounded-lg border border-[#E5E0D5] bg-white p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#1C1917]">
                Caption &amp; Hashtags Facebook Reels
              </span>
              <CopyMiniButton
                copied={copiedKey === 'fb-cap'}
                onClick={() => copyText('fb-cap', fbCaptionWithHashtags)}
                label="Salin Caption + Hashtag"
              />
            </div>
            <textarea
              rows={7}
              value={fbCaptionWithHashtags}
              onChange={(e) => setFbCaptionWithHashtags(e.target.value)}
              aria-label="Caption dan Hashtags Facebook Reels"
              className="w-full px-3 py-2 rounded-md border border-[#E5E0D5] bg-[#FAF8F4] text-xs sm:text-sm text-[#292524] leading-relaxed focus:outline-none focus:border-[#C2410C] resize-y"
            />
          </div>
        </div>
      )}

      {/* Shared Extra Boxes: Cover Overlay Text & Pinned First Comment */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 border-t border-[#E5E0D5]">
        <div className="rounded-lg border border-[#E5E0D5] bg-white p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#1C1917]">Teks Cover / Sampul Reels</span>
            <CopyMiniButton
              copied={copiedKey === 'cover'}
              onClick={() => copyText('cover', coverText)}
            />
          </div>
          <input
            type="text"
            value={coverText}
            onChange={(e) => setCoverText(e.target.value)}
            aria-label="Teks Cover Sampul"
            className="w-full px-3 py-2 rounded-md border border-[#E5E0D5] bg-[#FAF8F4] text-xs font-bold text-[#1C1917] focus:outline-none focus:border-[#C2410C]"
          />
        </div>

        <div className="rounded-lg border border-[#E5E0D5] bg-white p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#1C1917]">
              Komentar Pertama (Pin Komentar)
            </span>
            <CopyMiniButton
              copied={copiedKey === 'pin'}
              onClick={() => copyText('pin', pinnedComment)}
            />
          </div>
          <input
            type="text"
            value={pinnedComment}
            onChange={(e) => setPinnedComment(e.target.value)}
            aria-label="Komentar Pertama Pinned"
            className="w-full px-3 py-2 rounded-md border border-[#E5E0D5] bg-[#FAF8F4] text-xs text-[#292524] focus:outline-none focus:border-[#C2410C]"
          />
        </div>
      </div>
    </section>
  );
}

function CopyMiniButton({
  copied,
  onClick,
  label = 'Salin',
}: {
  copied: boolean;
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
        copied
          ? 'border-emerald-600/40 bg-emerald-50 text-emerald-800'
          : 'border-[#DFDAD0] bg-[#FAF8F4] text-[#1C1917] hover:bg-[#EFECE5]'
      }`}
    >
      {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
      <span>{copied ? 'Tersalin' : label}</span>
    </button>
  );
}
