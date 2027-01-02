import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  captureSentinelEvent,
  getLastSentinelTrace,
  installSentinelGlobalMonitors,
  recordSentinelBreadcrumb,
  resetSentinelForTests,
  SENTINEL_APP_ID,
  submitSentinelFeedback,
} from '@/lib/sentinel';

describe('dubhe-site Sentinel client', () => {
  const fetchMock = vi.fn();
  const sendBeaconMock = vi.fn();

  beforeEach(() => {
    resetSentinelForTests();
    fetchMock.mockReset();
    sendBeaconMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
    vi.stubGlobal('window', {
      location: {
        hostname: 'dubhe.obelisk.build',
        pathname: '/en/engine',
        search: '?diag=1',
      },
      innerWidth: 1440,
      innerHeight: 900,
      sessionStorage: {
        getItem: vi.fn(() => 'abcdef1234567890'),
        setItem: vi.fn(),
      },
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    vi.stubGlobal('document', {
      documentElement: { lang: 'en' },
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    vi.stubGlobal('navigator', {
      language: 'en-US',
      userAgent: 'VitestBrowser/1.0',
      sendBeacon: sendBeaconMock,
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('captures events with dubhe-site app id and breadcrumbs', () => {
    sendBeaconMock.mockReturnValue(true);
    recordSentinelBreadcrumb('nav:engine');

    const eventId = captureSentinelEvent({
      kind: 'exception',
      message: 'TypeError: failed to initialize engine view',
    });

    expect(eventId).toMatch(/^evt_[a-f0-9]{16}$/);
    expect(sendBeaconMock).toHaveBeenCalledTimes(1);
    expect(sendBeaconMock.mock.calls[0]?.[0]).toBe(
      'https://ops.obelisk.build/api/sentinel/ingest',
    );
    expect(getLastSentinelTrace()?.eventId).toBe(eventId);
    expect(getLastSentinelTrace()?.breadcrumbs).toHaveLength(1);
  });

  it('submits feedback matching live ops-worker contract and attaches sentinelEventId', async () => {
    sendBeaconMock.mockReturnValue(true);
    const eventId = captureSentinelEvent({
      kind: 'dead_click',
      message: 'CTA button did not respond',
    });

    fetchMock.mockResolvedValue({
      ok: true,
      status: 201,
      json: async () => ({
        ok: true,
        id: 'fb_abcdef12345678',
        sentinelEventId: eventId,
        sentinelIssueId: null,
        resolvedLocation: null,
      }),
    });

    const result = await submitSentinelFeedback({
      kind: 'bug',
      message: 'Engine link on homepage did not navigate',
      locale: 'en',
    });

    expect(result.id).toBe('fb_abcdef12345678');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://ops.obelisk.build/api/sentinel/feedback');
    expect(init.method).toBe('POST');
    const parsed = JSON.parse(String(init.body));
    expect(parsed).toMatchObject({
      app: SENTINEL_APP_ID,
      kind: 'bug',
      message: 'Engine link on homepage did not navigate',
      pagePath: '/en/engine',
      locale: 'en',
      sentinelEventId: eventId,
    });
  });

  it('installs and cleans up global monitors', () => {
    const cleanup = installSentinelGlobalMonitors();
    expect(window.addEventListener).toHaveBeenCalledWith(
      'error',
      expect.any(Function),
    );
    expect(window.addEventListener).toHaveBeenCalledWith(
      'unhandledrejection',
      expect.any(Function),
    );
    expect(document.addEventListener).toHaveBeenCalledWith(
      'pointerdown',
      expect.any(Function),
      true,
    );
    cleanup();
    expect(window.removeEventListener).toHaveBeenCalledWith(
      'error',
      expect.any(Function),
    );
  });
});
