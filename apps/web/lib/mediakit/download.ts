type DownloadMethod = 'GET' | 'HEAD';

export type ReadPublicAsset = (
  segments: string[],
  method: DownloadMethod,
) => Promise<Response | null>;

const brandPack = {
  message:
    'Brand pack download will be available soon. Please download individual assets for now.',
  assets: [
    { name: 'Primary Logo Light', path: '/logo/light.png' },
    { name: 'Primary Logo White', path: '/logo/white.png' },
    { name: 'Symbol Mark A', path: '/mediakit/dubhe/png/a.png' },
    { name: 'Symbol Mark B', path: '/mediakit/dubhe/png/b.png' },
    { name: 'Symbol Mark C', path: '/mediakit/dubhe/png/c.png' },
    { name: 'Symbol Mark D', path: '/mediakit/dubhe/png/d.png' },
  ],
};

function mediaType(file: string) {
  const extension = file.toLowerCase().split('.').pop();
  if (extension === 'png') return 'image/png';
  if (extension === 'svg') return 'image/svg+xml';
  if (extension === 'jpg' || extension === 'jpeg') return 'image/jpeg';
  return 'application/octet-stream';
}

function contentDisposition(filename: string) {
  const ascii = filename.replace(/[^\x20-\x7E]|["%]/g, '_');
  if (ascii === filename) return 'attachment; filename="' + ascii + '"';

  const encoded = encodeURIComponent(filename).replace(/[!'()*]/g, (symbol) =>
    '%' + symbol.charCodeAt(0).toString(16).toUpperCase(),
  );
  return 'attachment; filename="' + ascii + "\"; filename*=UTF-8''" + encoded;
}

export async function handleDownload(request: Request, readAsset: ReadPublicAsset) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  if (type === 'brand-pack') return Response.json(brandPack);
  if (type !== 'asset') return Response.json({ error: 'Invalid download type' }, { status: 400 });

  const path = searchParams.get('path');
  const filename = searchParams.get('filename');
  if (!path || !filename) {
    return Response.json({ error: 'Missing required parameters' }, { status: 400 });
  }
  const segments = path.replace(/^\/+/, '').split('/');
  if (
    /[\\:\x00-\x1f\x7f]/.test(path) ||
    segments.some((segment) => !segment || segment === '.' || segment === '..')
  ) {
    return Response.json({ error: 'Access denied' }, { status: 403 });
  }
  if (filename.length > 255 || /[\/\\\x00-\x1f\x7f]/.test(filename)) {
    return Response.json({ error: 'Invalid filename' }, { status: 400 });
  }

  const method = request.method === 'HEAD' ? 'HEAD' : 'GET';
  try {
    const asset = await readAsset(segments, method);
    if (!asset || asset.status === 404) {
      return Response.json({ error: 'Asset not found' }, { status: 404 });
    }
    if (!asset.ok) {
      return Response.json({ error: 'Download failed' }, { status: 502 });
    }
    return new Response(method === 'HEAD' ? null : asset.body, {
      headers: {
        'Content-Type': mediaType(path),
        'Content-Disposition': contentDisposition(filename),
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return Response.json({ error: 'Download failed' }, { status: 500 });
  }
}
