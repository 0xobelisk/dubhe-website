import { describe, expect, it, vi } from 'vitest';
import { handleDownload } from './download';

function request(path: string, filename = 'logo.svg', method = 'GET') {
  const url = new URL('https://dubhe.example/api/download');
  url.search = new URLSearchParams({ type: 'asset', path, filename }).toString();
  return new Request(url, { method });
}

describe('media kit downloads', () => {
  it('uses the deployed asset reader and preserves a UTF-8 attachment filename', async () => {
    const reader = vi.fn(async () => new Response('<svg/>'));
    const response = await handleDownload(request('/mediakit/标志.svg', '杜比标志.svg'), reader);
    expect(reader).toHaveBeenCalledWith(['mediakit', '标志.svg'], 'GET');
    expect(response.headers.get('Content-Type')).toBe('image/svg+xml');
    expect(response.headers.get('Content-Disposition')).toContain(
      "filename*=UTF-8''%E6%9D%9C%E6%AF%94%E6%A0%87%E5%BF%97.svg",
    );
    expect(await response.text()).toBe('<svg/>');
  });

  it('returns a missing asset and rejects a path outside public assets before accessing it', async () => {
    const reader = vi.fn(async () => new Response(null, { status: 404 }));
    expect((await handleDownload(request('/missing.png'), reader)).status).toBe(404);
    reader.mockClear();
    expect((await handleDownload(request('/../outside.png'), reader)).status).toBe(403);
    expect((await handleDownload(request(String.fromCharCode(92) + '..', 'x.png'), reader)).status).toBe(403);
    expect(reader).not.toHaveBeenCalled();
  });

  it('preserves HEAD semantics and the brand-pack response', async () => {
    const reader = vi.fn(async () => new Response(null));
    const response = await handleDownload(request('/logo/light.png', 'logo.png', 'HEAD'), reader);
    expect(reader).toHaveBeenCalledWith(['logo', 'light.png'], 'HEAD');
    expect(await response.text()).toBe('');
    const pack = await handleDownload(
      new Request('https://dubhe.example/api/download?type=brand-pack'),
      reader,
    );
    expect((await pack.json()).assets).toHaveLength(6);
  });
});
