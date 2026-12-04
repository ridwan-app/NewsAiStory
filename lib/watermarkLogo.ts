'use client';

import { useEffect, useState } from 'react';

export const WATERMARK_LOGO_PATH =
  '/assets/aistudio/Copy_of_juara_i_20260329_151516_0000_2e60acc7.jpg';

let cachedDataUrl: string | null = null;
let inflightPromise: Promise<string | null> | null = null;

export function loadWatermarkLogoDataUrl(): Promise<string | null> {
  if (cachedDataUrl) return Promise.resolve(cachedDataUrl);
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (inflightPromise) return inflightPromise;

  inflightPromise = fetch(WATERMARK_LOGO_PATH)
    .then((res) => {
      if (!res.ok) return null;
      return res.blob();
    })
    .then(
      (blob) =>
        new Promise<string | null>((resolve) => {
          if (!blob) {
            resolve(null);
            return;
          }
          const reader = new FileReader();
          reader.onloadend = () => {
            const result = typeof reader.result === 'string' ? reader.result : null;
            if (result) cachedDataUrl = result;
            resolve(result);
          };
          reader.onerror = () => resolve(null);
          reader.readAsDataURL(blob);
        })
    )
    .catch(() => null);

  return inflightPromise;
}

export function useWatermarkLogoDataUrl(): string {
  const [dataUrl, setDataUrl] = useState<string>(() => cachedDataUrl ?? WATERMARK_LOGO_PATH);

  useEffect(() => {
    let active = true;
    if (cachedDataUrl) return;
    loadWatermarkLogoDataUrl().then((res) => {
      if (active && res) setDataUrl(res);
    });
    return () => {
      active = false;
    };
  }, []);

  return dataUrl;
}
