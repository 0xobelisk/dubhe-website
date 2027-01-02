'use client';

import React, { useEffect, useState } from 'react';
import {
  getLastSentinelTrace,
  getSentinelReleaseCommit,
  installSentinelGlobalMonitors,
  submitSentinelFeedback,
  subscribeSentinelTrace,
  type SentinelFeedbackKind,
  type SentinelTraceRecord,
} from '@/lib/sentinel';

export function SentinelDiagBar({ locale }: { locale?: string }) {
  const [diagForced, setDiagForced] = useState(false);
  const [trace, setTrace] = useState<SentinelTraceRecord | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackKind, setFeedbackKind] = useState<SentinelFeedbackKind>('bug');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const cleanupMonitors = installSentinelGlobalMonitors();
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('diag') === '1') {
        setDiagForced(true);
      }
    } catch {
      // ignore URL parse errors
    }
    setTrace(getLastSentinelTrace());
    const unsubscribe = subscribeSentinelTrace((next) => {
      setTrace(next);
    });
    return () => {
      unsubscribe();
      cleanupMonitors();
    };
  }, []);

  if (!diagForced && !trace) {
    return null;
  }

  const releaseCommit = getSentinelReleaseCommit();
  const commitShort = (releaseCommit || 'dev').slice(0, 7);

  const handleCopy = async () => {
    const payload = JSON.stringify(
      trace ?? {
        commit: releaseCommit,
        route: typeof window !== 'undefined' ? window.location.pathname : '/',
        ua: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      },
      null,
      2,
    );
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setExpanded(true);
    }
  };

  const handleFeedbackSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    if (submitting) return;
    const trimmed = feedbackMessage.trim();
    if (trimmed.length < 4) {
      setSubmitError('Please enter at least 4 characters.');
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    setSubmittedId(null);
    try {
      const res = await submitSentinelFeedback({
        kind: feedbackKind,
        message: trimmed,
        sentinelEventId: trace?.eventId ?? null,
        locale,
      });
      setSubmittedId(res.id);
      setFeedbackMessage('');
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Failed to submit feedback',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside
      aria-label="Obelisk Sentinel Diagnostics"
      style={{
        position: 'fixed',
        left: 12,
        right: 12,
        bottom: 'max(12px, env(safe-area-inset-bottom, 0px))',
        zIndex: 9999,
        maxWidth: 480,
        margin: '0 auto',
        borderRadius: 12,
        border: '1px solid rgba(148, 163, 184, 0.35)',
        background: 'rgba(7, 17, 31, 0.94)',
        color: '#e2e8f0',
        padding: '8px 10px',
        fontSize: 12,
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        boxShadow: '0 10px 28px rgba(0, 0, 0, 0.35)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          style={{
            background: 'none',
            border: 0,
            color: '#93c5fd',
            padding: 0,
            font: 'inherit',
            fontWeight: 700,
            cursor: 'pointer',
            textAlign: 'left',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          Sentinel · {commitShort} {trace ? `· ${trace.eventId}` : '· active'}
        </button>
        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
          <button
            type="button"
            onClick={() => {
              setFeedbackOpen((v) => !v);
              setSubmitError(null);
            }}
            style={{
              border: '1px solid rgba(251, 191, 36, 0.45)',
              borderRadius: 7,
              background: 'rgba(217, 119, 6, 0.22)',
              color: '#fef3c7',
              padding: '3px 8px',
              font: 'inherit',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Report Issue / 报障反馈
          </button>
          <button
            type="button"
            onClick={() => void handleCopy()}
            style={{
              border: '1px solid rgba(147, 197, 253, 0.45)',
              borderRadius: 7,
              background: 'rgba(37, 99, 235, 0.25)',
              color: '#f8fafc',
              padding: '3px 8px',
              font: 'inherit',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {copied ? 'Copied' : 'Copy Trace'}
          </button>
          <button
            type="button"
            aria-label="Dismiss diagnostics"
            onClick={() => {
              setTrace(null);
              setDiagForced(false);
              setFeedbackOpen(false);
            }}
            style={{
              border: 0,
              background: 'none',
              color: '#94a3b8',
              padding: '2px 4px',
              font: 'inherit',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>
      </div>
      {trace ? (
        <div
          style={{ marginTop: 4, color: '#fca5a5', wordBreak: 'break-word' }}
        >
          [{trace.kind}
          {trace.step ? `/${trace.step}` : ''}] {trace.message}
        </div>
      ) : null}
      {feedbackOpen ? (
        <form
          onSubmit={(e) => void handleFeedbackSubmit(e)}
          style={{
            marginTop: 8,
            paddingTop: 8,
            borderTop: '1px solid rgba(148, 163, 184, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              onClick={() => setFeedbackKind('bug')}
              style={{
                border: '1px solid rgba(148, 163, 184, 0.35)',
                borderRadius: 6,
                padding: '2px 8px',
                font: 'inherit',
                cursor: 'pointer',
                background:
                  feedbackKind === 'bug'
                    ? 'rgba(239, 68, 68, 0.3)'
                    : 'transparent',
                color: '#f8fafc',
              }}
            >
              Bug / 问题
            </button>
            <button
              type="button"
              onClick={() => setFeedbackKind('idea')}
              style={{
                border: '1px solid rgba(148, 163, 184, 0.35)',
                borderRadius: 6,
                padding: '2px 8px',
                font: 'inherit',
                cursor: 'pointer',
                background:
                  feedbackKind === 'idea'
                    ? 'rgba(37, 99, 235, 0.35)'
                    : 'transparent',
                color: '#f8fafc',
              }}
            >
              Idea / 建议
            </button>
            {trace ? (
              <span style={{ color: '#94a3b8', marginLeft: 'auto' }}>
                ref: {trace.eventId}
              </span>
            ) : null}
          </div>
          <textarea
            rows={3}
            minLength={4}
            maxLength={2000}
            required
            value={feedbackMessage}
            onChange={(e) => setFeedbackMessage(e.target.value)}
            placeholder="Describe what happened or your suggestion (min 4 chars) / 描述问题或建议..."
            style={{
              width: '100%',
              borderRadius: 8,
              border: '1px solid rgba(148, 163, 184, 0.35)',
              background: 'rgba(15, 23, 42, 0.85)',
              color: '#f8fafc',
              padding: '6px 8px',
              font: 'inherit',
              resize: 'vertical',
            }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <span
              style={{
                color: submitError
                  ? '#fca5a5'
                  : submittedId
                    ? '#86efac'
                    : '#94a3b8',
              }}
            >
              {submitError
                ? submitError
                : submittedId
                  ? `Submitted (${submittedId})`
                  : 'Sent to Obelisk Sentinel'}
            </span>
            <button
              type="submit"
              disabled={submitting}
              style={{
                border: '1px solid rgba(134, 239, 172, 0.45)',
                borderRadius: 7,
                background: 'rgba(22, 163, 74, 0.3)',
                color: '#f0fdf4',
                padding: '4px 10px',
                font: 'inherit',
                fontWeight: 700,
                cursor: submitting ? 'wait' : 'pointer',
              }}
            >
              {submitting ? 'Sending...' : 'Send'}
            </button>
          </div>
        </form>
      ) : null}
      {expanded && trace ? (
        <pre
          style={{
            margin: '6px 0 0',
            maxHeight: 160,
            overflow: 'auto',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-all',
            fontSize: 11,
            color: '#cbd5e1',
          }}
        >
          {JSON.stringify(trace.stateSnapshot ?? trace, null, 2)}
        </pre>
      ) : null}
    </aside>
  );
}
