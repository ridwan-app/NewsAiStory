import { NextRequest, NextResponse } from 'next/server';
import { isPrivateOrUnsafeHost } from '@/lib/urlSafety';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function GET(req: NextRequest) {
  const rawUrl = req.nextUrl.searchParams.get('url')?.trim() ?? '';
  if (!rawUrl) {
    return NextResponse.json({ error: 'Parameter url wajib diisi.' }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return NextResponse.json({ error: 'Format URL tidak valid.' }, { status: 400 });
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return NextResponse.json({ error: 'Hanya protokol http/https yang diizinkan.' }, { status: 400 });
  }

  if (isPrivateOrUnsafeHost(parsed.hostname)) {
    return NextResponse.json({ error: 'Host tujuan tidak diizinkan.' }, { status: 403 });
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    const upstream = await fetch(parsed.toString(), {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; NewsMotionStudio/1.0)',
        Accept: 'image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8',
      },
    });
    clearTimeout(timer);

    if (!upstream.ok) {
      return NextResponse.json({ error: 'Gagal mengambil gambar berita.' }, { status: 502 });
    }

    const finalHost = new URL(upstream.url).hostname;
    if (isPrivateOrUnsafeHost(finalHost)) {
      return NextResponse.json({ error: 'Redirect ke host tidak diizinkan.' }, { status: 403 });
    }

    const contentType = (upstream.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!contentType.startsWith('image/') || contentType === 'image/svg+xml') {
      return NextResponse.json({ error: 'URL bukan file gambar raster yang aman.' }, { status: 415 });
    }

    const arrayBuf = await upstream.arrayBuffer();
    if (arrayBuf.byteLength > MAX_IMAGE_BYTES) {
      return NextResponse.json({ error: 'Ukuran gambar melebihi batas 5 MB.' }, { status: 413 });
    }

    const base64 = Buffer.from(arrayBuf).toString('base64');
    const dataUrl = `data:${contentType};base64,${base64}`;
    return NextResponse.json(
      { dataUrl, contentType },
      {
        headers: {
          'Cache-Control': 'public, max-age=3600',
        },
      }
    );
  } catch {
    return NextResponse.json({ error: 'Timeout atau gagal memuat gambar eksternal.' }, { status: 504 });
  }
}
