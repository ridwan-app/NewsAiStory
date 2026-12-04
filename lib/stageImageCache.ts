'use client';

import { useEffect, useState } from 'react';

const dataUrlCache = new Map<string, string>();
const inflightCache = new Map<string, Promise<string | null>>();

export function getCachedStageImageDataUrl(src?: string): string | undefined {
  if (!src) return undefined;
  if (src.startsWith('data:')) return src;
  return dataUrlCache.get(src);
}

export async function loadStageImageDataUrl(src: string): Promise<string | null> {
  if (!src) return null;
  if (src.startsWith('data:')) return src;
  const cached = dataUrlCache.get(src);
  if (cached) return cached;
  if (typeof window === 'undefined') return null;

  const inflight = inflightCache.get(src);
  if (inflight) return inflight;

  const isExternalHttp = src.startsWith('http://') || src.startsWith('https://');
  const fetchTarget = isExternalHttp
    ? `/api/news/image-proxy?url=${encodeURIComponent(src)}`
    : src;

  const promise = fetch(fetchTarget)
    .then(async (res) => {
      if (!res.ok) return null;
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const json = (await res.json()) as { dataUrl?: string };
        if (json?.dataUrl && json.dataUrl.startsWith('data:')) {
          dataUrlCache.set(src, json.dataUrl);
          return json.dataUrl;
        }
        return null;
      }
      const blob = await res.blob();
      return await new Promise<string | null>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = typeof reader.result === 'string' ? reader.result : null;
          if (result && result.startsWith('data:image/')) {
            dataUrlCache.set(src, result);
            resolve(result);
          } else {
            resolve(null);
          }
        };
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      });
    })
    .catch(() => null)
    .finally(() => {
      inflightCache.delete(src);
    });

  inflightCache.set(src, promise);
  return promise;
}

export async function preloadStageImages(srcs: (string | undefined)[]): Promise<void> {
  const unique = Array.from(new Set(srcs.filter((s): s is string => Boolean(s && s.trim()))));
  await Promise.all(unique.map((s) => loadStageImageDataUrl(s)));
}

export function useStageImageDataUrl(src?: string): string | null {
  const [loadedEntry, setLoadedEntry] = useState<{ src: string; dataUrl: string } | null>(null);

  const syncValue = !src
    ? null
    : src.startsWith('data:')
    ? src
    : dataUrlCache.get(src) ?? (loadedEntry?.src === src ? loadedEntry.dataUrl : null);

  useEffect(() => {
    if (!src || src.startsWith('data:') || dataUrlCache.has(src)) {
      return;
    }
    let active = true;
    loadStageImageDataUrl(src).then((dataUrl) => {
      if (active && dataUrl) {
        setLoadedEntry({ src, dataUrl });
      }
    });
    return () => {
      active = false;
    };
  }, [src]);

  return syncValue;
}

export async function fileToCompressedDataUrl(
  file: File,
  maxDim = 1080,
  quality = 0.86
): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Gagal membaca file gambar.'));
      el.src = objectUrl;
    });

    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
    const w = Math.max(1, Math.round((img.naturalWidth || 800) * scale));
    const h = Math.max(1, Math.round((img.naturalHeight || 600) * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas tidak tersedia.');
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL('image/jpeg', quality);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
