import { useState } from 'react';
import { Check, Minus } from 'lucide-react';

interface ComparisonRow {
  dimension: string;
  typicalApp: string;
  stringusStandard: string;
}

const ROWS: ComparisonRow[] = [
  {
    dimension: 'First launch',
    typicalApp: 'Account sign-up wall, email verification, and consent popups before you try anything.',
    stringusStandard: 'Open directly into the experience with zero accounts or registration hurdles.',
  },
  {
    dimension: 'Data & tracking',
    typicalApp: 'Ad networks, analytics pixels, and cloud telemetry monitoring usage patterns.',
    stringusStandard: 'Device-local persistence, zero ad SDKs, and verifiable no-tracking build guarantees.',
  },
  {
    dimension: 'When you slip up',
    typicalApp: 'Harsh red failure screens, countdown anxiety, and streak-loss guilt.',
    stringusStandard: 'Calm guidance and targeted hints designed to keep confidence intact.',
  },
  {
    dimension: 'Leaving or backing up',
    typicalApp: 'Locked into proprietary servers or recurring paywalls to access your own records.',
    stringusStandard: 'Portable local exports whenever you choose to move or back up.',
  },
];

export default function StandardComparator() {
  const [mode, setMode] = useState<'stringus' | 'typical'>('stringus');

  return (
    <div className="rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-5 border-b border-border pb-6 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Why we refuse the usual consumer app playbook
          </h2>
          <p className="mt-2 max-w-2xl text-base text-ink-muted">
            Flip the switch to compare how everyday consumer software typically behaves against the
            engineering baseline Stringus holds itself to.
          </p>
        </div>

        <div
          role="group"
          aria-label="Compare app behavior standard"
          className="grid w-full grid-cols-2 rounded-xl border border-border bg-surface p-1 sm:inline-flex sm:w-auto sm:shrink-0"
        >
          <button
            type="button"
            aria-pressed={mode === 'stringus'}
            onClick={() => setMode('stringus')}
            className={`min-h-11 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-150 sm:px-4 sm:text-sm ${
              mode === 'stringus'
                ? 'bg-accent text-accent-ink'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            The Stringus standard
          </button>
          <button
            type="button"
            aria-pressed={mode === 'typical'}
            onClick={() => setMode('typical')}
            className={`min-h-11 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-150 sm:px-4 sm:text-sm ${
              mode === 'typical'
                ? 'bg-surface-ink text-surface-ink-text'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Typical free app
          </button>
        </div>
      </div>

      <dl className="divide-y divide-border">
        {ROWS.map((row) => {
          const isStringus = mode === 'stringus';
          return (
            <div
              key={row.dimension}
              className="grid gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <dt className="font-display text-base font-semibold text-ink sm:col-span-4">
                {row.dimension}
              </dt>
              <dd className="flex items-start gap-3 text-sm leading-relaxed sm:col-span-8 sm:text-base">
                {isStringus ? (
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-status-live-bg text-status-live">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                ) : (
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-ink-muted">
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                )}
                <span className={isStringus ? 'font-medium text-ink' : 'text-ink-muted'}>
                  {isStringus ? row.stringusStandard : row.typicalApp}
                </span>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
