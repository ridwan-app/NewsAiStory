import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import { detectEntityEmblemsFromText } from '@/lib/emblems';
import { isPrivateOrUnsafeHost } from '@/lib/urlSafety';
import { ScheduledSoundCue, SoundCueType } from '@/lib/soundFx';
import { trimAtWordBoundary } from '@/lib/svgTextFit';
import {
  CustomBumperEmblem,
  CustomPaletteId,
  CustomPropType,
  KineticBeat,
  StoryTheme,
} from '@/lib/themes';
import { SceneChapter, SubtitleCue, formatTimecode } from '@/lib/timeline';

const MONEY_RE = /(\bRP\.?\s*\d|\bRP\b|RUPIAH|MILIAR|MILJAR|JUTA|TRILIUN|ANGGARAN|DANA\b|APBN|BIAYA|UANG)/i;
const NUMBER_RE = /\d+/;

function buildKineticBeatsFromVo(
  voLine: string,
  sceneNum: number,
  headlineBadge: string
): KineticBeat[] {
  const clean = voLine.replace(/^\.\.\.\s*/, '').replace(/—karena\.\.\.$/i, '').trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length <= 5) {
    const label = (clean || headlineBadge).toUpperCase();
    const isMoney = MONEY_RE.test(label);
    return [
      {
        at: 0,
        label,
        tone: isMoney ? 'gold' : 'white',
        size: 'xl',
        icon: isMoney ? 'rupiah' : undefined,
        sfx: isMoney ? 'cash_kaching' : 'news_hit',
      },
    ];
  }

  const chunkCount = 3;
  const perChunk = Math.ceil(words.length / chunkCount);
  const timings = [0, 0.35, 0.7];
  const tones: Array<KineticBeat['tone']> =
    sceneNum === 5 ? ['gold', 'red', 'pill-gold'] : ['gold', 'white', 'red'];

  let detectedChoices: [string, string] | undefined;
  if (sceneNum === 5) {
    const choiceMatch = clean.match(
      /(?:menurutmu|apakah|setuju|pilih)?\s*([^,.?!;]{3,34}?)\s+atau\s+([^,.?!;—]{3,34}?)(?:[?,.!—]|$)/i
    );
    if (choiceMatch?.[1] && choiceMatch?.[2]) {
      const cleanChoice = (raw: string) =>
        trimAtWordBoundary(
          raw
            .replace(/^(menurutmu|apakah|lebih|kira-kira|antara)\s+/i, '')
            .replace(/[?!.,]+$/g, '')
            .trim()
            .toUpperCase(),
          26
        );
      const optA = cleanChoice(choiceMatch[1]);
      const optB = cleanChoice(choiceMatch[2]);
      if (optA.length >= 3 && optB.length >= 3) {
        detectedChoices = [optA, optB];
      }
    }
  }

  const beats: KineticBeat[] = [];
  for (let i = 0; i < chunkCount; i++) {
    const slice = words.slice(i * perChunk, (i + 1) * perChunk).join(' ').trim();
    if (!slice) continue;
    const upper = trimAtWordBoundary(slice.toUpperCase(), 46);
    const isMoney = MONEY_RE.test(upper);
    const hasNum = NUMBER_RE.test(upper);
    const isQuestion = upper.includes('?') || /WAJAR|AUDIT|MENURUTMU|KOMENTAR/i.test(upper);
    const sfx: SoundCueType = isMoney
      ? 'cash_kaching'
      : isQuestion
      ? 'alert_ping'
      : hasNum
      ? 'counter_tick'
      : i === 0
      ? sceneNum === 1
        ? 'news_hit'
        : 'riser_whoosh'
      : 'kinetic_pop';

    const isHook = sceneNum === 1;
    const isChoiceBeat = sceneNum === 5 && i === 1 && Boolean(detectedChoices);
    const isCtaLastBeat = sceneNum === 5 && i === chunkCount - 1;
    beats.push({
      at: timings[i] ?? i * 0.33,
      label: isChoiceBeat
        ? 'MENURUTMU BAGAIMANA?'
        : isCtaLastBeat && detectedChoices
        ? 'PILIH A ATAU B DI KOMENTAR 👇'
        : isCtaLastBeat
        ? upper
        : upper,
      tone: isMoney ? 'gold' : tones[i] ?? 'white',
      size: isMoney || i === 0 ? 'xl' : 'lg',
      icon: !isHook && isMoney ? 'rupiah' : undefined,
      hideIcon: isHook,
      sfx,
      ...(isChoiceBeat && detectedChoices ? { choices: detectedChoices } : {}),
      ...(isCtaLastBeat ? { ctaStyle: 'open' as const } : {}),
    });
  }
  return beats;
}

interface GeneratedSceneRaw {
  title: string;
  shortTitle: string;
  voLine: string;
  headlineBadge: string;
  heroProp: CustomPropType;
  secondaryProp?: CustomPropType;
  statLabel?: string;
  photoCaption?: string;
  sfxAccent: SoundCueType;
}

interface GeneratedEpisodeRaw {
  name: string;
  category: string;
  summary: string;
  sourceLabel: string;
  titleOptions: string[];
  visualPalette: CustomPaletteId;
  bumperEmblem: CustomBumperEmblem;
  loopBridgeHint: string;
  voStylePrompt: string;
  scenes: GeneratedSceneRaw[];
  ytDescription: string;
  ytTags: string;
  ytHashtags: string;
  fbReelsCaption: string;
  fbReelsHashtags: string;
  coverOverlayText: string;
  pinnedComment: string;
  fbFeedPost?: {
    hookAboveFold: string;
    narrativeChronology: string;
    narrativeDebate: string;
    narrativeBullets: string;
    closingCta: string;
    hashtagsTopic: string[];
    hashtagsNational: string[];
    hashtagsBrand: string[];
  };
}

interface ExtractedSourceContext {
  kind: 'youtube' | 'article';
  url: string;
  finalUrl: string;
  siteName: string;
  title: string;
  description: string;
  ogImage: string;
  bodyExcerpt: string;
  youtubeVideoId?: string;
  youtubeChannel?: string;
  youtubeTranscript?: string;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMetaContent(html: string, keys: string[]): string {
  for (const key of keys) {
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re1 = new RegExp(
      `<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']+)["'][^>]*>`,
      'i'
    );
    const re2 = new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${escaped}["'][^>]*>`,
      'i'
    );
    const m = html.match(re1) || html.match(re2);
    if (m?.[1]) return decodeHtmlEntities(m[1]);
  }
  return '';
}

function extractYouTubeVideoId(rawUrl: string): string | null {
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.replace(/^www\.|^m\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = u.pathname.split('/').filter(Boolean)[0] ?? '';
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com' || host === 'music.youtube.com') {
      const v = u.searchParams.get('v');
      if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
      const parts = u.pathname.split('/').filter(Boolean);
      if (
        parts.length >= 2 &&
        ['shorts', 'live', 'embed', 'v'].includes(parts[0]) &&
        /^[A-Za-z0-9_-]{11}$/.test(parts[1])
      ) {
        return parts[1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

function extractEmbeddedTargetUrl(html: string): string | null {
  const appArgMatch = html.match(/app-argument=(https?:\/\/[^\s"'&,>]+)/i);
  if (appArgMatch?.[1]) {
    return decodeHtmlEntities(appArgMatch[1]);
  }
  const ytMatch = html.match(
    /https:\/\/(?:www\.|m\.)?(?:youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}|youtu\.be\/[A-Za-z0-9_-]{11}|youtube\.com\/shorts\/[A-Za-z0-9_-]{11})/i
  );
  if (ytMatch?.[0]) return ytMatch[0];
  const refreshMatch = html.match(
    /<meta[^>]+http-equiv=["']refresh["'][^>]+content=["'][^"']*url=([^"';\s]+)/i
  );
  if (refreshMatch?.[1]) return decodeHtmlEntities(refreshMatch[1]);
  const ogUrl = extractMetaContent(html, ['og:url']);
  if (ogUrl && !ogUrl.includes('google.com/share')) return ogUrl;
  return null;
}

async function resolveBestYouTubeThumbnail(videoId: string, fallbackUrl: string): Promise<string> {
  const maxRes = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const head = await fetch(maxRes, { method: 'HEAD', signal: controller.signal });
    clearTimeout(timer);
    if (head.ok) return maxRes;
  } catch {
    // Fallback below
  }
  return fallbackUrl || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

async function fetchYouTubeContext(
  videoId: string,
  originalUrl: string,
  preFetchedHtml?: string
): Promise<ExtractedSourceContext> {
  const canonicalUrl = `https://www.youtube.com/watch?v=${videoId}`;
  let title = '';
  let authorName = '';
  let thumbUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  let description = '';
  let transcript = '';

  // 1. Official YouTube oEmbed (fast, reliable metadata + channel name)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const oembedRes = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`,
      { signal: controller.signal }
    );
    clearTimeout(timer);
    if (oembedRes.ok) {
      const oembed = (await oembedRes.json()) as {
        title?: string;
        author_name?: string;
        thumbnail_url?: string;
      };
      title = (oembed.title ?? '').trim();
      authorName = (oembed.author_name ?? '').trim();
      if (oembed.thumbnail_url) thumbUrl = oembed.thumbnail_url;
    }
  } catch {
    // Continue with HTML / Gemini video analysis fallback
  }

  // 2. Inspect watch HTML for shortDescription & captionTracks if available
  let html = preFetchedHtml ?? '';
  if (!html) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      const res = await fetch(canonicalUrl, {
        redirect: 'follow',
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml',
          'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8',
        },
      });
      clearTimeout(timer);
      if (res.ok) {
        html = (await res.text()).slice(0, 1_400_000);
      }
    } catch {
      // ignore
    }
  }

  if (html) {
    if (!title) {
      title =
        extractMetaContent(html, ['og:title', 'twitter:title']) ||
        decodeHtmlEntities(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').replace(
          /\s*-\s*YouTube$/i,
          ''
        );
    }
    const shortDescMatch = html.match(/"shortDescription":"((?:\\.|[^"])*)"/);
    if (shortDescMatch?.[1]) {
      try {
        description = JSON.parse(`"${shortDescMatch[1]}"`) as string;
      } catch {
        description = shortDescMatch[1];
      }
    }
    if (!description) {
      description = extractMetaContent(html, ['og:description', 'description']);
    }
    const captionMatch = html.match(/"captionTracks":(\[.*?\])/);
    if (captionMatch?.[1]) {
      try {
        const tracks = JSON.parse(captionMatch[1]) as Array<{
          baseUrl?: string;
          languageCode?: string;
        }>;
        const preferred =
          tracks.find((t) => t.languageCode?.startsWith('id')) ?? tracks[0];
        if (preferred?.baseUrl && !isPrivateOrUnsafeHost(new URL(preferred.baseUrl).hostname)) {
          const capRes = await fetch(preferred.baseUrl);
          if (capRes.ok) {
            const xml = await capRes.text();
            transcript = Array.from(xml.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g))
              .map((m) => decodeHtmlEntities(m[1]))
              .filter(Boolean)
              .join(' ')
              .slice(0, 3500);
          }
        }
      } catch {
        // ignore caption parse failure
      }
    }
  }

  const bestThumb = await resolveBestYouTubeThumbnail(videoId, thumbUrl);
  const siteLabel = authorName ? `YouTube · ${authorName}` : 'YouTube';

  return {
    kind: 'youtube',
    url: originalUrl,
    finalUrl: canonicalUrl,
    siteName: siteLabel,
    title: title || 'Video Berita YouTube',
    description: description.slice(0, 1200),
    ogImage: bestThumb,
    bodyExcerpt: [description, transcript].filter(Boolean).join('\n\n').slice(0, 3600),
    youtubeVideoId: videoId,
    youtubeChannel: authorName || undefined,
    youtubeTranscript: transcript || undefined,
  };
}

async function fetchSourceContext(rawUrl: string): Promise<ExtractedSourceContext | null> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }

  if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || isPrivateOrUnsafeHost(parsed.hostname)) {
    return null;
  }

  // Direct YouTube URL fast-path
  const directYtId = extractYouTubeVideoId(parsed.toString());
  if (directYtId) {
    return fetchYouTubeContext(directYtId, rawUrl);
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(parsed.toString(), {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml',
      },
    });
    clearTimeout(timer);

    if (!res.ok) return null;
    const finalParsed = new URL(res.url);
    if (isPrivateOrUnsafeHost(finalParsed.hostname)) return null;

    const html = (await res.text()).slice(0, 1_400_000);

    // Check if redirect (e.g. share.google/...) landed on YouTube
    const redirectedYtId = extractYouTubeVideoId(res.url);
    if (redirectedYtId) {
      return fetchYouTubeContext(redirectedYtId, rawUrl, html);
    }

    // Check if wrapper HTML (e.g. Google interstitial) embeds a target YouTube/news URL
    const embeddedUrl = extractEmbeddedTargetUrl(html);
    if (embeddedUrl) {
      const embeddedYtId = extractYouTubeVideoId(embeddedUrl);
      if (embeddedYtId) {
        return fetchYouTubeContext(embeddedYtId, rawUrl);
      }
    }

    const headHtml = html.slice(0, 260_000);
    const titleTag = headHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
    const title =
      extractMetaContent(headHtml, ['og:title', 'twitter:title']) ||
      decodeHtmlEntities(titleTag);
    const description = extractMetaContent(headHtml, [
      'og:description',
      'description',
      'twitter:description',
    ]);
    const siteName =
      extractMetaContent(headHtml, ['og:site_name']) ||
      finalParsed.hostname.replace(/^www\./, '');

    let ogImage = extractMetaContent(headHtml, ['og:image', 'twitter:image']);
    if (ogImage && !ogImage.startsWith('http')) {
      try {
        ogImage = new URL(ogImage, finalParsed.origin).toString();
      } catch {
        ogImage = '';
      }
    }

    const paragraphs = Array.from(headHtml.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi))
      .map((m) => decodeHtmlEntities(m[1].replace(/<[^>]+>/g, ' ')))
      .filter((p) => p.length > 40)
      .slice(0, 12)
      .join('\n');

    return {
      kind: 'article',
      url: rawUrl,
      finalUrl: res.url,
      siteName,
      title,
      description,
      ogImage,
      bodyExcerpt: paragraphs.slice(0, 3200),
    };
  } catch {
    return null;
  }
}

function splitSubtitleLines(
  text: string,
  start: number,
  end: number
): SubtitleCue[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const chunks: string[] = [];
  let current = '';

  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length > 44 && current) {
      chunks.push(current);
      current = w;
    } else {
      current = candidate;
    }
  }
  if (current) chunks.push(current);

  const totalChars = Math.max(
    1,
    chunks.reduce((acc, c) => acc + c.length, 0)
  );
  const span = Math.max(0.8, end - start);
  const result: SubtitleCue[] = [];
  let cursor = start;

  chunks.forEach((chunk, idx) => {
    const dur =
      idx === chunks.length - 1
        ? end - cursor
        : (chunk.length / totalChars) * span;
    const chunkEnd = Math.min(end, Number((cursor + dur).toFixed(2)));
    result.push({
      start: Number(cursor.toFixed(2)),
      end: chunkEnd,
      text: chunk,
    });
    cursor = chunkEnd;
  });

  return result;
}

function buildStoryThemeFromRaw(
  raw: GeneratedEpisodeRaw,
  topic: string,
  extractedPhotoUrl?: string,
  extractedSourceName?: string
): StoryTheme {
  const slug = (raw.name || topic)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 28);
  const id = `custom-${Date.now()}-${slug || 'berita'}`;

  const rawScenes = (raw.scenes || []).slice(0, 5);
  while (rawScenes.length < 5) {
    rawScenes.push({
      title: `Babak 0${rawScenes.length + 1}`,
      shortTitle: `Fakta ${rawScenes.length + 1}`,
      voLine: 'Mari kita cermati dampak perkembangan isu ini bagi publik.',
      headlineBadge: 'FAKTA',
      heroProp: 'news_headline',
      statLabel: 'BERITA TERKINI',
      photoCaption: 'Perkembangan Terbaru',
      sfxAccent: 'pop',
    });
  }

  const titleDur = 2.8;
  const wordCounts = rawScenes.map((s) =>
    Math.max(8, s.voLine.trim().split(/\s+/).filter(Boolean).length)
  );
  const totalWords = wordCounts.reduce((a, b) => a + b, 0);
  const storyDuration = Math.max(29, Math.min(39, totalWords / 2.65));
  const baseDuration = Number((titleDur + storyDuration).toFixed(2));

  const titleOptions = (raw.titleOptions || [])
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 3);
  if (titleOptions.length === 0) {
    titleOptions.push(raw.name || topic.slice(0, 60));
  }

  const scenes: SceneChapter[] = [
    {
      id: 'title',
      index: '00',
      title: 'Bumper Judul Breaking News',
      shortTitle: 'Judul Pembuka',
      start: 0,
      end: titleDur,
      durationLabel: '00:00 – 00:02',
      voLine: 'Pembacaan judul berita pilihan (opsional)',
      techniqueTitle: 'Breaking Headline Card & News Emblem',
      techniqueTags: ['Title Card', 'Spring Pop', 'News Cutout'],
    },
  ];

  const subtitles: SubtitleCue[] = [];
  const soundCues: ScheduledSoundCue[] = [
    { id: `${id}-sfx-0`, time: 0.12, type: 'boom' },
  ];

  let cursor = titleDur;
  rawScenes.forEach((sc, idx) => {
    const num = idx + 1;
    const dur =
      idx === rawScenes.length - 1
        ? Number((baseDuration - cursor).toFixed(2))
        : Number(((wordCounts[idx] / totalWords) * storyDuration).toFixed(2));
    const end = idx === rawScenes.length - 1 ? baseDuration : Number((cursor + dur).toFixed(2));
    const indexStr = String(num).padStart(2, '0');

    scenes.push({
      id: `scene-${indexStr}`,
      index: indexStr,
      title: sc.title.trim() || `Babak ${indexStr}`,
      shortTitle: sc.shortTitle.trim() || sc.headlineBadge.trim() || `Babak ${indexStr}`,
      start: Number(cursor.toFixed(2)),
      end,
      durationLabel: `${formatTimecode(cursor)} – ${formatTimecode(end)}`,
      voLine: sc.voLine.trim(),
      techniqueTitle: `${sc.headlineBadge} · ${sc.heroProp}`,
      techniqueTags: [sc.headlineBadge, sc.heroProp, sc.statLabel || 'News Cutout'].filter(Boolean),
    });

    subtitles.push(...splitSubtitleLines(sc.voLine.trim(), cursor + 0.05, end - 0.05));

    const sceneBeats = buildKineticBeatsFromVo(sc.voLine.trim(), num, sc.headlineBadge);
    const validSfx: SoundCueType[] = [
      'pop',
      'whoosh',
      'paper_flip',
      'coin_chime',
      'cash_kaching',
      'news_hit',
      'riser_whoosh',
      'alert_ping',
      'counter_tick',
      'kinetic_pop',
      'shimmer',
      'sparkle',
      'boom',
      'stamp',
      'snip',
      'click',
      'tick',
      'blip',
    ];
    const hasMoneyInScene = MONEY_RE.test(sc.voLine || '');

    sceneBeats.forEach((beat, bIdx) => {
      const cueTime = Number((cursor + Math.max(0.06, dur * beat.at)).toFixed(2));
      const fallbackType: SoundCueType =
        bIdx === 0 && hasMoneyInScene
          ? 'cash_kaching'
          : bIdx === 1 && validSfx.includes(sc.sfxAccent)
          ? sc.sfxAccent
          : beat.sfx || 'kinetic_pop';
      soundCues.push({
        id: `${id}-s${num}-b${bIdx}`,
        time: cueTime,
        type: beat.sfx || fallbackType,
      });
    });

    if (num === 5) {
      soundCues.push({
        id: `${id}-loop-end`,
        time: Number(Math.max(cursor + 0.8, end - 1.1).toFixed(2)),
        type: 'riser_whoosh',
      });
    }

    cursor = end;
  });

  const scriptBody = rawScenes.map((s) => s.voLine.trim()).join('\n\n');
  const firstClean = rawScenes[0].voLine.trim().replace(/^\.\.\.\s*/, '');
  const scriptWithTitle = `${titleOptions[0]}\n\n${
    firstClean.charAt(0).toUpperCase() + firstClean.slice(1)
  }\n\n${rawScenes
    .slice(1)
    .map((s) => s.voLine.trim())
    .join('\n\n')}`;

  return {
    id,
    category: raw.category?.trim() || 'Berita Terkini',
    name: raw.name?.trim() || topic.slice(0, 36),
    summary: raw.summary?.trim() || `Ringkasan berita tentang ${topic}`,
    baseDuration,
    titleOptions,
    defaultIncludeTitle: false,
    scriptLoop: scriptBody,
    scriptWithTitle,
    loopBridgeHint:
      raw.loopBridgeHint?.trim() ||
      'Kalimat penutup menyambung langsung ke kalimat pembuka tanpa baca judul.',
    voStylePrompt: raw.voStylePrompt?.trim() || undefined,
    publishKit: {
      ytTitleSuffix: '#Shorts #BeritaTerkini #NewsExplainer',
      ytDescription: raw.ytDescription?.trim() || scriptBody,
      ytTags:
        raw.ytTags?.trim() ||
        'berita terkini, berita hari ini, politik indonesia, kebijakan pemerintah, isu publik, shorts berita',
      ytHashtags:
        raw.ytHashtags?.trim() ||
        '#Shorts #BeritaTerkini #BeritaHariIni #IsuPublik #InfoIndonesia',
      fbReelsCaption: raw.fbReelsCaption?.trim() || raw.summary || topic,
      fbReelsHashtags:
        raw.fbReelsHashtags?.trim() ||
        '#BeritaTerkini #BeritaViral #InfoPublik #ReelsBerita #BeritaIndonesia',
      coverOverlayText: trimAtWordBoundary(
        (raw.coverOverlayText || titleOptions[0]).toUpperCase(),
        34
      ),
      pinnedComment:
        raw.pinnedComment?.trim() ||
        'Bagaimana pendapatmu soal isu ini? Tulis analisis dan tanggapanmu di kolom komentar!',
      fbFeedPost: raw.fbFeedPost
        ? {
            hookAboveFold: raw.fbFeedPost.hookAboveFold?.trim() || titleOptions[0],
            narrativeChronology: raw.fbFeedPost.narrativeChronology?.trim() || scriptBody,
            narrativeDebate: raw.fbFeedPost.narrativeDebate?.trim() || raw.summary || topic,
            narrativeBullets: raw.fbFeedPost.narrativeBullets?.trim() || scriptBody,
            closingCta:
              raw.fbFeedPost.closingCta?.trim() ||
              raw.pinnedComment?.trim() ||
              'Bagaimana menurutmu? Tulis di komentar!',
            hashtagsTopic: (raw.fbFeedPost.hashtagsTopic || []).slice(0, 5),
            hashtagsNational: (raw.fbFeedPost.hashtagsNational || []).slice(0, 5),
            hashtagsBrand:
              raw.fbFeedPost.hashtagsBrand && raw.fbFeedPost.hashtagsBrand.length > 0
                ? raw.fbFeedPost.hashtagsBrand.slice(0, 2)
                : ['#NewsAiStory'],
          }
        : undefined,
    },
    scenes,
    subtitles,
    soundCues,
    isCustom: true,
    createdAt: new Date().toISOString(),
    customVisual: {
      palette: raw.visualPalette || 'crimson-news',
      bumperEmblem: raw.bumperEmblem || 'news_alert',
      newsMode: true,
      sourceLabel: 'NEWS AISTORY',
      sourceAttribution: extractedSourceName
        ? `Sumber: ${extractedSourceName.trim()} (${new Intl.DateTimeFormat('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }).format(new Date())})`
        : undefined,
      kineticMode: true,
      scenes: rawScenes.map((sc, idx) => {
        const rawBadges =
          idx > 0 && idx < 4 ? detectEntityEmblemsFromText(sc.voLine || '', 5) : [];
        const hasParty = rawBadges.some((id) =>
          ['GERINDRA', 'NASDEM', 'GOLKAR', 'PAN', 'PDIP', 'DEMOKRAT', 'PKB', 'PKS'].includes(id)
        );
        const countryCount = rawBadges.filter((id) =>
          ['ID', 'UK', 'CN', 'CA', 'RU', 'IN', 'MA', 'TH', 'PH', 'MY'].includes(id)
        ).length;
        // Only show emblems when the scene specifically discusses political parties or multi-country comparisons
        const detectedBadges =
          hasParty || countryCount >= 2 ? rawBadges : [];

        const hasLeadPhoto = Boolean(extractedPhotoUrl && idx === 0);
        const nonPeopleProp = [
          'gavel_law',
          'chart_pulse',
          'crime_map',
          'timeline_clock',
          'scale',
          'scroll',
          'news_headline',
          'coins',
          'mpr_54m_punchline_cta',
        ].includes(sc.heroProp);

        return {
          sceneIndex: (idx + 1) as 1 | 2 | 3 | 4 | 5,
          headlineBadge: trimAtWordBoundary(
            (sc.headlineBadge || 'BREAKING').toUpperCase(),
            20
          ),
          heroProp: sc.heroProp || 'news_headline',
          secondaryProp: sc.secondaryProp,
          entityBadges: detectedBadges.length > 0 ? detectedBadges : undefined,
          statLabel: sc.statLabel
            ? trimAtWordBoundary(sc.statLabel.toUpperCase(), 48)
            : '',
          photoUrl: hasLeadPhoto ? extractedPhotoUrl : undefined,
          photoFit: hasLeadPhoto ? 'contain-wide' : undefined,
          hideBottomSubtitle: true,
          centerFocus: !hasLeadPhoto && (idx === 4 || nonPeopleProp),
          kineticBeats: buildKineticBeatsFromVo(
            (sc.voLine || '').trim(),
            idx + 1,
            sc.headlineBadge || 'BREAKING'
          ),
        };
      }),
    },
  };
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            'GEMINI_API_KEY belum terpasang di server. Silakan periksa panel Settings > Secrets.',
        },
        { status: 500 }
      );
    }

    const body = await req.json();
    const topic = String(body?.topic ?? '').trim();
    const pillar = String(body?.pillar ?? 'Otomatis').trim();
    const tone = String(body?.tone ?? 'Dramatik & Investigatif').trim();

    if (topic.length < 4) {
      return NextResponse.json(
        { error: 'Tempel link berita atau tuliskan topik/isu minimal 4 karakter.' },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const urlMatch = topic.match(/https?:\/\/[^\s]+/i);
    const extractedUrl = urlMatch?.[0] ?? '';
    const sourceCtx = extractedUrl ? await fetchSourceContext(extractedUrl) : null;

    // 1. If source is a YouTube video, analyze the video directly with Gemini multimodal fileData
    let youtubeVideoBrief = '';
    if (sourceCtx?.kind === 'youtube') {
      try {
        const ytRes = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: [
            {
              fileData: {
                fileUri: sourceCtx.finalUrl,
              },
            },
            {
              text: `Tonton dan ringkas isi berita dari video YouTube ini ("${sourceCtx.title}" oleh ${sourceCtx.youtubeChannel || 'YouTube'}). Tuliskan secara faktual dalam bahasa Indonesia: (1) siapa tokoh/pejabat utama, (2) peristiwa atau kebijakan inti yang dibahas, (3) pernyataan/kutipan kunci narasumber, dan (4) konteks atau langkah lanjutan yang disebutkan dalam video.`,
            },
          ],
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
        youtubeVideoBrief = (ytRes.text ?? '').trim().slice(0, 3500);
      } catch {
        // Fall back smoothly to metadata + transcript + search grounding
      }
    }

    // 2. Enrich with Google Search grounding when source excerpt is thin, YouTube fallback is needed, or topic is current news
    let groundedBrief = '';
    const needsSearchGrounding =
      Boolean(
        extractedUrl &&
          (!sourceCtx ||
            (sourceCtx.kind === 'youtube' && youtubeVideoBrief.length < 180) ||
            (sourceCtx.kind === 'article' && sourceCtx.bodyExcerpt.length < 250))
      ) ||
      pillar.toLowerCase().includes('berita') ||
      pillar.toLowerCase().includes('politik') ||
      pillar.toLowerCase().includes('kriminal') ||
      pillar.toLowerCase().includes('kebijakan');

    if (needsSearchGrounding) {
      try {
        const searchQueryPrompt = sourceCtx?.title
          ? `Cari fakta berita terbaru dan terverifikasi mengenai: "${sourceCtx.title}"${
              sourceCtx.youtubeChannel ? ` (${sourceCtx.youtubeChannel})` : ''
            }. Ringkas kronologi, lokasi, tokoh/pejabat, angka penting, dan perkembangan terakhirnya secara faktual dalam bahasa Indonesia.`
          : `Cari fakta berita terbaru dan terverifikasi mengenai input ini: "${topic}". Ringkas kronologi, lokasi, tokoh/pejabat, angka penting, dan status terbarunya secara faktual dalam bahasa Indonesia.`;

        const researchRes = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: searchQueryPrompt,
          config: {
            tools: [{ googleSearch: {} }],
          },
        });
        groundedBrief = (researchRes.text ?? '').trim().slice(0, 3500);
      } catch {
        // Continue smoothly even if search grounding fails
      }
    }

    const systemInstruction = `Kamu adalah produser eksekutif & penulis naskah video pendek berita 9:16 (YouTube Shorts & Facebook Reels) bergaya jurnalisme visual dramatik (mirip Vox / media berita investigasi vertikal). JANGAN menyebut nama channel TV, media berita, atau portal berita apa pun (seperti iNews, Kompas, Metro TV, Liputan6, Detik, dll.) di dalam naskah, judul, deskripsi, tag, maupun hashtag—cukup rujuk lembaga atau instansi resminya saja.

Tugasmu mengubah berita terkini (politik, kebijakan pemerintah, isu pejabat/figur publik, hukum, atau peristiwa viral) menjadi 1 paket episode LENGKAP siap produksi dengan aturan KETAT:
1. FAKTUAL & BERIMBANG: Hanya gunakan fakta yang terverifikasi dari konteks artikel/video YouTube/riset. Jangan mengarang kutipan atau nama pejabat.
2. Total naskah VO dari 5 babak berdurasi ideal 32–38 detik (sekitar 85–110 kata total), bahasa Indonesia lugas, dramatik, tajam, dan MEMANCING KOMENTAR PENONTON:
   - Selipkan kontras tajam atau dugaan/tanda tanya publik yang wajar di Babak 3/4 (misalnya: "kebetulan, strategi politik, atau prosedur biasa?", tanpa memfitnah/hoaks).
   - Di Babak 5 sebelum kata sambung penutup, WAJIB ajukan pertanyaan dikotomi/pilihan biner singkat yang memaksa penonton menjawab di kolom komentar (misal: "Menurutmu ini X atau Y? Tulis A atau B di bawah—...").
3. WAJIB SEAMLESS LOOPING TANPA PEMBACAAN JUDUL:
   - Babak 1 (Hook) WAJIB diawali tanda "..." (huruf kecil setelah ellipsis) yang merupakan kelanjutan tata bahasa langsung dari akhir Babak 5!
   - Babak 1 langsung menohok ke inti ketegangan/fakta mengejutkan, TANPA salam pembuka dan TANPA membaca judul video.
   - Babak 5 WAJIB diakhiri kata penghubung menggantung + "..." agar nyambung mulus kembali ke Babak 1 (visual layar juga otomatis mengembalikan ke frame Babak 1).
4. Berikan 3 opsi judul hook berita yang kuat dan akurat (<= 64 karakter agar muat digabung dengan "#Shorts #BeritaTerkini" di bawah 100 karakter).
   - Isi juga \`voStylePrompt\`: 2–3 kalimat instruksi gaya baca (*Style instructions*) siap tempel ke **Google AI Studio TTS** (bahasa Indonesia, tanpa tanda kutip/emoji). Jelaskan karakter suara narator berita yang memikat, tempo, warna emosi, dan frasa/angka/kontras spesifik dari berita ini yang harus ditekan suaranya agar VO terdengar hidup dan sangat sesuai isi berita.
5. Untuk visual motion grafik setiap babak:
   - \`visualPalette\`: pilih 'crimson-news' (kriminal/krisis/tegang) atau 'slate-news' (politik/kebijakan/investigasi) atau 'midnight' / 'terracotta'.
   - \`bumperEmblem\`: pilih 'news_alert' (berita mendesak/kriminal/breaking), 'gavel' (hukum/kebijakan/sidang), 'scale' (keadilan/regulasi), atau 'lens' (investigasi).
   - \`headlineBadge\`: singkat 1–3 kata KAPITAL yang utuh (idealnya <= 18 huruf, contoh: "ANGGARAN 54M", "HITUNGAN BIAYA", "KLARIFIKASI", "DUA KANDIDAT"). WAJIB BERBEDA dari \`shortTitle\` dan kalimat pembuka \`voLine\` agar tidak ada pengulangan teks yang sama di layar!
   - \`shortTitle\`: keterangan konteks singkat 3–5 kata yang melengkapi (TIDAK mengulang kata-kata \`headlineBadge\` maupun mengulang kalimat \`voLine\`).
   - \`heroProp\`: pilih prop vektor berita yang paling literal:
     * \`police_siren\`: sirene patroli darurat merah-biru (kejadian kriminal, penangkapan, situasi darurat).
     * \`crime_map\`: peta radar lokasi & rute kejadian (lokasi TKP, wilayah terdampak, peta kebijakan).
     * \`news_headline\`: kliping koran & stabilo kuning (sorotan berita, pernyataan media, dokumen publik).
     * \`gavel_law\`: palu sidang & hukum (proses hukum, polisi, pengadilan, regulasi pemerintah).
     * \`timeline_clock\`: jam kronologi berdetak (urutan waktu kejadian, tenggat kebijakan).
     * \`breaking_mic\`: mikrofon konferensi pers (klarifikasi pejabat, pernyataan figur publik).
     * \`chart_pulse\`: grafik lonjakan/penurunan tajam (data anggaran, inflasi, suara pemilu, tren kasus).
     * \`warning\`: tanda bahaya merah (peringatan keras, korban, ancaman keselamatan).
     * \`scale\`, \`social_spotlight\`, \`scroll\`, \`phone\`.
   - \`statLabel\`: fakta/angka/lokasi/tanggal singkat & utuh tanpa kepotong (idealnya 20–36 huruf, maks 44 huruf, misal "23 NOV 2026 · KEMAYORAN", "PASAL 351 KUHP", "ANGGARAN RP 12 TRILIUN").
   - \`photoCaption\`: keterangan foto berita utuh 4–8 kata (jika foto dipasang pada babak tersebut).
6. Isi \`publishKit\` lengkap berbahasa Indonesia untuk YouTube Shorts, Facebook Reels, dan "fbFeedPost" khusus postingan gambar/carousel Facebook Feed:
   - "hookAboveFold": maksimal 125 karakter (2 baris tajam sebelum tombol "Lihat selengkapnya").
   - "narrativeChronology": 3 paragraf faktual lengkap dengan kronologi/angka untuk bacaan FB.
   - "narrativeDebate": 2 paragraf yang mengangkat dua sudut pandang/dugaan publik secara berimbang agar memicu diskusi komentar.
   - "narrativeBullets": rangkuman fakta bernomor 1–4 yang mudah dipindai di HP.
   - "closingCta": pertanyaan pancingan komentar untuk penutup caption.
   - "hashtagsTopic", "hashtagsNational", "hashtagsBrand" (selalu sertakan "#NewsAiStory").`;

    const contextSections: string[] = [
      `Input Pengguna: "${topic}"`,
      `Fokus / Kategori: ${pillar}`,
      `Gaya Penyampaian: ${tone}`,
    ];

    if (sourceCtx) {
      if (sourceCtx.kind === 'youtube') {
        contextSections.push(
          `SUMBER VIDEO YOUTUBE (${sourceCtx.finalUrl}):
Kanal: ${sourceCtx.youtubeChannel || sourceCtx.siteName}
Judul Video: ${sourceCtx.title}
Deskripsi Video: ${sourceCtx.description || '-'}
${sourceCtx.youtubeTranscript ? `Transkrip Subtitle:\n${sourceCtx.youtubeTranscript}` : ''}`
        );
      } else {
        contextSections.push(
          `DATA ARTIKEL DARI LINK (${sourceCtx.finalUrl}):
Situs: ${sourceCtx.siteName}
Judul Halaman: ${sourceCtx.title}
Ringkasan Meta: ${sourceCtx.description}
Isi Kutipan Artikel:\n${sourceCtx.bodyExcerpt}`
        );
      }
    }

    if (youtubeVideoBrief) {
      contextSections.push(`HASIL ANALISIS LANGSUNG VIDEO YOUTUBE:\n${youtubeVideoBrief}`);
    }

    if (groundedBrief) {
      contextSections.push(`RISET FAKTUAL TERKINI (WEB GROUNDING):\n${groundedBrief}`);
    }

    const prompt = `Buat paket episode News Motion Grafik 9:16 lengkap dari sumber berita berikut:\n\n${contextSections.join('\n\n')}`;

    const propEnum = [
      'news_headline',
      'police_siren',
      'crime_map',
      'breaking_mic',
      'timeline_clock',
      'gavel_law',
      'chart_pulse',
      'warning',
      'social_spotlight',
      'scale',
      'scroll',
      'phone',
      'heart_balance',
      'one_word_abyss',
      'compass',
    ];

    const sfxEnum = [
      'boom',
      'stamp',
      'whoosh',
      'paper_flip',
      'tick',
      'pop',
      'snip',
      'click',
      'shimmer',
      'sparkle',
      'coin_chime',
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: 'Nama singkat topik berita (3-6 kata).' },
            category: {
              type: Type.STRING,
              description: 'Misal: Berita Terkini · Politik, Kebijakan Publik, Hukum & Kriminal, Figur Publik.',
            },
            summary: { type: Type.STRING, description: 'Ringkasan faktual 1 kalimat.' },
            sourceLabel: {
              type: Type.STRING,
              description: 'Selalu isi "NEWS AISTORY".',
            },
            titleOptions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Tepat 3 opsi judul berita hook kuat (masing-masing maks 62 karakter).',
            },
            visualPalette: {
              type: Type.STRING,
              enum: ['crimson-news', 'slate-news', 'midnight', 'terracotta', 'parchment'],
            },
            bumperEmblem: {
              type: Type.STRING,
              enum: ['news_alert', 'gavel', 'scale', 'lens', 'scroll', 'compass'],
            },
            loopBridgeHint: {
              type: Type.STRING,
              description: 'Penjelasan singkat sambungan akhir Babak 5 ke awal Babak 1.',
            },
            voStylePrompt: {
              type: Type.STRING,
              description:
                '2-3 kalimat instruksi gaya baca (Style instructions) siap tempel ke Google AI Studio TTS yang spesifik dengan emosi, tempo, dan penekanan fakta kunci berita ini.',
            },
            scenes: {
              type: Type.ARRAY,
              description: 'Tepat 5 babak berita berurutan (01 Hook sampai 05 Loop).',
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  shortTitle: { type: Type.STRING },
                  voLine: { type: Type.STRING },
                  headlineBadge: { type: Type.STRING },
                  heroProp: { type: Type.STRING, enum: propEnum },
                  secondaryProp: { type: Type.STRING, enum: propEnum },
                  statLabel: { type: Type.STRING },
                  photoCaption: { type: Type.STRING },
                  sfxAccent: { type: Type.STRING, enum: sfxEnum },
                },
                required: [
                  'title',
                  'shortTitle',
                  'voLine',
                  'headlineBadge',
                  'heroProp',
                  'sfxAccent',
                ],
              },
            },
            ytDescription: { type: Type.STRING },
            ytTags: { type: Type.STRING },
            ytHashtags: { type: Type.STRING },
            fbReelsCaption: { type: Type.STRING },
            fbReelsHashtags: { type: Type.STRING },
            coverOverlayText: { type: Type.STRING },
            pinnedComment: { type: Type.STRING },
            fbFeedPost: {
              type: Type.OBJECT,
              properties: {
                hookAboveFold: { type: Type.STRING },
                narrativeChronology: { type: Type.STRING },
                narrativeDebate: { type: Type.STRING },
                narrativeBullets: { type: Type.STRING },
                closingCta: { type: Type.STRING },
                hashtagsTopic: { type: Type.ARRAY, items: { type: Type.STRING } },
                hashtagsNational: { type: Type.ARRAY, items: { type: Type.STRING } },
                hashtagsBrand: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: [
                'hookAboveFold',
                'narrativeChronology',
                'narrativeDebate',
                'narrativeBullets',
                'closingCta',
                'hashtagsTopic',
                'hashtagsNational',
                'hashtagsBrand',
              ],
            },
          },
          required: [
            'name',
            'category',
            'summary',
            'sourceLabel',
            'titleOptions',
            'visualPalette',
            'bumperEmblem',
            'loopBridgeHint',
            'voStylePrompt',
            'scenes',
            'ytDescription',
            'ytTags',
            'ytHashtags',
            'fbReelsCaption',
            'fbReelsHashtags',
            'coverOverlayText',
            'pinnedComment',
            'fbFeedPost',
          ],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      return NextResponse.json(
        { error: 'Model AI mengembalikan respons kosong. Silakan coba lagi.' },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(rawText) as GeneratedEpisodeRaw;
    const safeOgImage =
      sourceCtx?.ogImage &&
      (sourceCtx.ogImage.startsWith('http://') || sourceCtx.ogImage.startsWith('https://'))
        ? sourceCtx.ogImage
        : undefined;

    const episode = buildStoryThemeFromRaw(
      parsed,
      topic,
      safeOgImage,
      sourceCtx?.siteName
    );

    return NextResponse.json({ episode });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Gagal membuat episode berita otomatis.';
    const lower = message.toLowerCase();

    if (lower.includes('api_key') || lower.includes('permission_denied') || lower.includes('403')) {
      return NextResponse.json(
        {
          error:
            'Akses Gemini API ditolak atau API key belum valid. Periksa panel Settings > Secrets.',
        },
        { status: 403 }
      );
    }
    if (lower.includes('429') || lower.includes('resource_exhausted')) {
      return NextResponse.json(
        {
          error:
            'Kuota Gemini API sedang penuh sementara. Tunggu beberapa saat lalu coba lagi.',
        },
        { status: 429 }
      );
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
