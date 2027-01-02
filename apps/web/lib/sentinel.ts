export type SentinelKind =
  | 'exception'
  | 'rejection'
  | 'handled'
  | 'dead_click'
  | 'flow_stall'
  | 'boot_fail'
  | 'http_5xx';

export type SentinelSeverity = 'p0' | 'p1' | 'p2';
export type SentinelFeedbackKind = 'bug' | 'idea';

export interface SentinelBreadcrumb {
  ts: string;
  step: string;
  detail?: Record<string, unknown>;
}

export interface SentinelTraceRecord {
  eventId: string;
  kind: SentinelKind;
  severity: SentinelSeverity;
  route: string;
  flow: string | null;
  step: string | null;
  message: string;
  releaseVersion: string;
  releaseCommit: string;
  stateSnapshot: Record<string, unknown> | null;
  breadcrumbs: SentinelBreadcrumb[];
  timestamp: string;
}

export interface SentinelFeedbackResponse {
  ok: true;
  id: string;
  sentinelEventId: string | null;
  sentinelIssueId: string | null;
  resolvedLocation: string | null;
}

export const SENTINEL_APP_ID = 'dubhe-site';
const DEFAULT_INGEST_URL = 'https://ops.obelisk.build/api/sentinel/ingest';
const DEFAULT_FEEDBACK_URL = 'https://ops.obelisk.build/api/sentinel/feedback';
const MAX_BREADCRUMBS = 30;
const DEDUPE_TTL_MS = 15_000;
const SESSION_STORAGE_KEY = 'dubhe_site_sentinel_sid';

const PROD_HOSTS = new Set([
  'dubhe.obelisk.build',
  'www.dubhe.obelisk.build',
  'dubhe.network',
  'www.dubhe.network',
]);

const breadcrumbs: SentinelBreadcrumb[] = [];
const dedupeMap = new Map<string, number>();
const listeners = new Set<(record: SentinelTraceRecord) => void>();
let lastTrace: SentinelTraceRecord | null = null;
let sessionHashCache: string | null = null;
let globalMonitorsInstalled = false;

export function getSentinelReleaseCommit(): string {
  return (
    process.env.NEXT_PUBLIC_COMMIT_SHA ||
    process.env.NEXT_PUBLIC_GITHUB_SHA ||
    process.env.CF_PAGES_COMMIT_SHA ||
    process.env.VERCEL_GIT_COMMIT_SHA ||
    'unknown'
  )
    .trim()
    .toLowerCase();
}

export function getSentinelReleaseVersion(): string {
  return (process.env.NEXT_PUBLIC_APP_VERSION || '0.0.1').trim();
}

function randomHex(byteLen: number): string {
  const bytes = new Uint8Array(byteLen);
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < byteLen; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function getSentinelSessionHash(): string {
  if (sessionHashCache) return sessionHashCache;
  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing && /^[a-f0-9]{12,24}$/.test(existing)) {
      sessionHashCache = existing;
      return existing;
    }
    const created = randomHex(8);
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, created);
    sessionHashCache = created;
    return created;
  } catch {
    sessionHashCache = randomHex(8);
    return sessionHashCache;
  }
}

function isStandalonePwa(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }
  return Boolean(
    (navigator as Navigator & { standalone?: boolean }).standalone ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(display-mode: standalone)').matches),
  );
}

function getIngestUrl(): string {
  const configured = process.env.NEXT_PUBLIC_OBELISK_SENTINEL_URL?.trim();
  return configured || DEFAULT_INGEST_URL;
}

function getFeedbackUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_OBELISK_SENTINEL_FEEDBACK_URL?.trim();
  return configured || DEFAULT_FEEDBACK_URL;
}

function getViewportString(): string | undefined {
  if (
    typeof window !== 'undefined' &&
    typeof window.innerWidth === 'number' &&
    typeof window.innerHeight === 'number'
  ) {
    return `${window.innerWidth}x${window.innerHeight}`;
  }
  return undefined;
}

function isNoiseError(message: string): boolean {
  return (
    message.includes('ResizeObserver loop') ||
    message.includes('chrome-extension://') ||
    message.includes('moz-extension://') ||
    message.includes('safari-extension://')
  );
}

export function recordSentinelBreadcrumb(
  step: string,
  detail?: Record<string, unknown>,
): void {
  breadcrumbs.push({
    ts: new Date().toISOString().slice(11, 23),
    step: step.slice(0, 80),
    ...(detail ? { detail } : {}),
  });
  if (breadcrumbs.length > MAX_BREADCRUMBS) {
    breadcrumbs.splice(0, breadcrumbs.length - MAX_BREADCRUMBS);
  }
}

export function getLastSentinelTrace(): SentinelTraceRecord | null {
  return lastTrace;
}

export function subscribeSentinelTrace(
  listener: (record: SentinelTraceRecord) => void,
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function resetSentinelForTests(): void {
  breadcrumbs.length = 0;
  dedupeMap.clear();
  listeners.clear();
  lastTrace = null;
  sessionHashCache = null;
  globalMonitorsInstalled = false;
}

export function captureSentinelEvent(input: {
  kind: SentinelKind;
  severity?: SentinelSeverity;
  message: string;
  stack?: string;
  flow?: string | null;
  step?: string | null;
  stateSnapshot?: Record<string, unknown> | null;
}): string | null {
  if (typeof window === 'undefined' || !window.location) return null;

  const message = input.message.trim().slice(0, 600);
  if (!message || isNoiseError(message)) return null;

  const now = Date.now();
  const route =
    `${window.location.pathname || '/'}${window.location.search || ''}`.slice(
      0,
      180,
    );
  const dedupeKey = `${input.kind}:${input.flow ?? ''}:${input.step ?? ''}:${route}:${message.slice(0, 100)}`;
  const prev = dedupeMap.get(dedupeKey);
  if (prev && now - prev < DEDUPE_TTL_MS) {
    return lastTrace?.eventId ?? null;
  }
  dedupeMap.set(dedupeKey, now);

  const eventId = `evt_${randomHex(8)}`;
  const severity: SentinelSeverity =
    input.severity ??
    (input.kind === 'boot_fail' ||
    input.kind === 'dead_click' ||
    input.kind === 'flow_stall'
      ? 'p0'
      : 'p1');
  const releaseCommit = getSentinelReleaseCommit();
  const releaseVersion = getSentinelReleaseVersion();
  const trace: SentinelTraceRecord = {
    eventId,
    kind: input.kind,
    severity,
    route,
    flow: input.flow ?? null,
    step: input.step ?? null,
    message,
    releaseVersion,
    releaseCommit,
    stateSnapshot: input.stateSnapshot ?? null,
    breadcrumbs: [...breadcrumbs],
    timestamp: new Date(now).toISOString(),
  };

  lastTrace = trace;
  listeners.forEach((fn) => {
    try {
      fn(trace);
    } catch {
      // ignore listener errors
    }
  });

  const payload = JSON.stringify({
    eventId,
    app: SENTINEL_APP_ID,
    env: PROD_HOSTS.has(window.location.hostname) ? 'prod' : 'dev',
    releaseVersion,
    releaseCommit,
    kind: input.kind,
    severity,
    route,
    flow: input.flow ?? null,
    step: input.step ?? null,
    message,
    stack:
      typeof input.stack === 'string' ? input.stack.slice(0, 4000) : undefined,
    stateSnapshot: input.stateSnapshot ?? null,
    breadcrumbs: trace.breadcrumbs,
    viewport: getViewportString(),
    standalone: isStandalonePwa(),
    sessionHash: getSentinelSessionHash(),
    userAgent:
      typeof navigator !== 'undefined'
        ? (navigator.userAgent || '').slice(0, 320)
        : '',
  });

  const url = getIngestUrl();
  try {
    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.sendBeacon === 'function'
    ) {
      const sent = navigator.sendBeacon(
        url,
        new Blob([payload], { type: 'text/plain;charset=UTF-8' }),
      );
      if (sent) return eventId;
    }
    void fetch(url, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      headers: { 'content-type': 'text/plain;charset=UTF-8' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // never break app runtime on telemetry failure
  }

  return eventId;
}

export function captureHandledError(
  error: unknown,
  meta: {
    flow: string;
    step: string;
    severity?: SentinelSeverity;
    stateSnapshot?: Record<string, unknown>;
  },
): string | null {
  const errName = error instanceof Error && error.name ? error.name : 'Error';
  const errMsg =
    error instanceof Error ? error.message : String(error ?? 'Unknown error');
  const stack =
    error instanceof Error && typeof error.stack === 'string'
      ? error.stack
      : new Error(errMsg).stack;
  recordSentinelBreadcrumb(`${meta.flow}.${meta.step}:error`, { name: errName });
  return captureSentinelEvent({
    kind: 'handled',
    severity: meta.severity ?? 'p0',
    flow: meta.flow,
    step: meta.step,
    message: `${errName}: ${errMsg}`,
    stack,
    stateSnapshot: {
      errorName: errName,
      standalone: isStandalonePwa(),
      ...(meta.stateSnapshot ?? {}),
    },
  });
}

export async function submitSentinelFeedback(input: {
  kind: SentinelFeedbackKind;
  message: string;
  sentinelEventId?: string | null;
  locale?: string;
}): Promise<SentinelFeedbackResponse> {
  const trimmed = input.message.trim();
  if (trimmed.length < 4 || trimmed.length > 2000) {
    throw new Error('Please enter between 4 and 2000 characters.');
  }

  const pagePath =
    typeof window !== 'undefined' && window.location
      ? (window.location.pathname || '/').slice(0, 180)
      : '/';
  const locale = (
    input.locale ||
    (typeof document !== 'undefined' ? document.documentElement.lang : '') ||
    (typeof navigator !== 'undefined' ? navigator.language : '') ||
    'en'
  ).slice(0, 35);

  const eventIdCandidate =
    input.sentinelEventId ?? getLastSentinelTrace()?.eventId ?? null;
  const sentinelEventId =
    typeof eventIdCandidate === 'string' &&
    /^evt_[a-f0-9]{8,24}$/i.test(eventIdCandidate)
      ? eventIdCandidate
      : null;

  const res = await fetch(getFeedbackUrl(), {
    method: 'POST',
    mode: 'cors',
    credentials: 'omit',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      app: SENTINEL_APP_ID,
      kind: input.kind,
      message: trimmed,
      pagePath,
      locale,
      viewport: getViewportString() ?? '',
      releaseVersion: getSentinelReleaseVersion(),
      releaseCommit: getSentinelReleaseCommit(),
      sentinelEventId,
      sessionHash: getSentinelSessionHash(),
    }),
  });

  const data = (await res.json().catch(() => null)) as
    | (SentinelFeedbackResponse & { error?: string })
    | { ok?: false; error?: string }
    | null;

  if (!res.ok || !data || data.ok !== true) {
    const code =
      data && 'error' in data && typeof data.error === 'string'
        ? data.error
        : `HTTP ${res.status}`;
    throw new Error(code);
  }

  return data;
}

function parseActionState(el: Element): Record<string, unknown> {
  const raw = el.getAttribute('data-sentinel-state');
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

export function installSentinelGlobalMonitors(): () => void {
  if (typeof window === 'undefined' || globalMonitorsInstalled) {
    return () => {};
  }
  globalMonitorsInstalled = true;

  const tapHistory = new Map<string, number[]>();

  const onError = (event: ErrorEvent) => {
    const err = event.error;
    const message =
      err instanceof Error
        ? `${err.name}: ${err.message}`
        : event.message || 'Unhandled window error';
    const stack =
      err instanceof Error && typeof err.stack === 'string'
        ? err.stack
        : event.filename
          ? `${message}\n    at ${event.filename}:${event.lineno ?? 0}:${event.colno ?? 0}`
          : undefined;
    captureSentinelEvent({
      kind: 'exception',
      severity: 'p1',
      message,
      stack,
      stateSnapshot: {
        filename: event.filename || undefined,
        lineno: event.lineno || undefined,
        colno: event.colno || undefined,
      },
    });
  };

  const onUnhandledRejection = (event: PromiseRejectionEvent) => {
    const reason = event.reason;
    const message =
      reason instanceof Error
        ? `${reason.name}: ${reason.message}`
        : typeof reason === 'string'
          ? reason
          : 'Unhandled promise rejection';
    const stack =
      reason instanceof Error && typeof reason.stack === 'string'
        ? reason.stack
        : undefined;
    captureSentinelEvent({
      kind: 'rejection',
      severity: 'p1',
      message,
      stack,
    });
  };

  const onPointerDown = (event: PointerEvent) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const interactive = target.closest(
      '[data-sentinel-action], button, a[href]',
    );
    if (!interactive) return;

    const action =
      interactive.getAttribute('data-sentinel-action') ||
      (interactive.textContent || '').trim().slice(0, 60) ||
      interactive.tagName.toLowerCase();
    const isDisabled =
      (interactive instanceof HTMLButtonElement && interactive.disabled) ||
      interactive.getAttribute('aria-disabled') === 'true' ||
      interactive.hasAttribute('disabled');

    recordSentinelBreadcrumb(`tap:${action}`, { disabled: isDisabled });

    if (isDisabled) {
      captureSentinelEvent({
        kind: 'dead_click',
        severity: 'p0',
        flow: action,
        step: 'disabled_tap',
        message: `User tapped disabled control "${action}"`,
        stack: new Error(`DisabledTap:${action}`).stack,
        stateSnapshot: {
          action,
          disabled: true,
          buttonText: (interactive.textContent || '').trim().slice(0, 80),
          standalone: isStandalonePwa(),
          ...parseActionState(interactive),
        },
      });
      return;
    }

    const now = Date.now();
    const recent = (tapHistory.get(action) ?? []).filter(
      (ts) => now - ts < 2500,
    );
    recent.push(now);
    tapHistory.set(action, recent);
    if (recent.length >= 3) {
      tapHistory.set(action, []);
      captureSentinelEvent({
        kind: 'dead_click',
        severity: 'p0',
        flow: action,
        step: 'rage_click',
        message: `User rage-clicked "${action}" (${recent.length}x in 2.5s)`,
        stack: new Error(`RageClick:${action}`).stack,
        stateSnapshot: {
          action,
          disabled: false,
          buttonText: (interactive.textContent || '').trim().slice(0, 80),
          standalone: isStandalonePwa(),
          ...parseActionState(interactive),
        },
      });
    }
  };

  window.addEventListener('error', onError);
  window.addEventListener('unhandledrejection', onUnhandledRejection);
  document.addEventListener('pointerdown', onPointerDown, true);
  (window as Window & { __OBELISK_SENTINEL__?: unknown }).__OBELISK_SENTINEL__ =
    {
      app: SENTINEL_APP_ID,
      getLastTrace: getLastSentinelTrace,
      getBreadcrumbs: () => [...breadcrumbs],
      capture: captureSentinelEvent,
      submitFeedback: submitSentinelFeedback,
    };

  return () => {
    window.removeEventListener('error', onError);
    window.removeEventListener('unhandledrejection', onUnhandledRejection);
    document.removeEventListener('pointerdown', onPointerDown, true);
    globalMonitorsInstalled = false;
  };
}
