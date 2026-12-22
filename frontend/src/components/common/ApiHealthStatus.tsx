import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';
import { API_BASE_URL, checkApiHealth } from '../../services/api';
import type { HealthCheckResponse } from '../../types/api';

type ConnectionState = 'loading' | 'connected' | 'error';

export function ApiHealthStatus() {
  const [state, setState] = useState<ConnectionState>('loading');
  const [data, setData] = useState<HealthCheckResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const verifyConnection = useCallback(async () => {
    setState('loading');
    setErrorMessage('');
    try {
      const result = await checkApiHealth();
      setData(result);
      setState('connected');
    } catch (err) {
      setData(null);
      setState('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to reach Django API'
      );
    }
  }, []);

  useEffect(() => {
    void verifyConnection();
  }, [verifyConnection]);

  return (
    <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">
            Backend API Connectivity
          </h2>
          <p className="text-xs text-[var(--color-text-secondary)]">
            Target:{' '}
            <code className="rounded bg-[var(--color-bg)] px-1.5 py-0.5 text-[var(--color-text-primary)]">
              {API_BASE_URL}/api/health/
            </code>
          </p>
        </div>
        <button
          type="button"
          onClick={() => void verifyConnection()}
          disabled={state === 'loading'}
          className="inline-flex items-center gap-1.5 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${state === 'loading' ? 'animate-spin' : ''}`} />
          Test Again
        </button>
      </div>

      <div className="mt-3">
        {state === 'loading' && (
          <p className="text-xs text-[var(--color-text-secondary)]">
            Checking Django API health...
          </p>
        )}

        {state === 'connected' && data && (
          <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              Connected to <strong>{data.app}</strong> (status: <code>{data.status}</code>)
            </span>
          </div>
        )}

        {state === 'error' && (
          <div className="flex items-center gap-2 rounded-lg bg-[var(--color-soft-red)] px-3 py-2 text-xs text-[var(--color-primary-hover)]">
            <AlertCircle className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
            <span>Connection failed: {errorMessage}</span>
          </div>
        )}
      </div>
    </section>
  );
}
