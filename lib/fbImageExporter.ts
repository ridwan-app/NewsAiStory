'use client';

export async function renderSvgElementToPngBlob(
  svgEl: SVGSVGElement,
  width: number,
  height: number
): Promise<Blob> {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));

  const styleNode = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  styleNode.textContent = `
    .stage-font-display { font-family: "Bricolage Grotesque", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif; }
    .stage-font-sans { font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif; }
    .stage-font-mono { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace; }
  `;
  clone.insertBefore(styleNode, clone.firstChild);

  const xml = new XMLSerializer().serializeToString(clone);
  const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    URL.revokeObjectURL(svgUrl);
    throw new Error('Canvas 2D context tidak tersedia.');
  }

  try {
    const img = new Image();
    img.decoding = 'sync';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Gagal merender grafis SVG ke gambar PNG.'));
      img.src = svgUrl;
    });
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Gagal mengonversi kanvas ke file PNG.'));
        }
      },
      'image/png',
      1.0
    );
  });
}
