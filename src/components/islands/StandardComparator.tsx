import { useState } from 'react';
import { Check, Minus } from 'lucide-react';

interface ComparisonRow {
  dimension: string;
  typicalApp: string;
  stringusStandard: string;
}

const ROWS: ComparisonRow[] = [
  {
    dimension: 'Bringing people together',
    typicalApp:
      'Connects users while collecting, retaining, and monetizing what people share on company servers.',
    stringusStandard:
      'Stitches everyday solutions together to connect people—without storing your shared data on organization servers.',
  },
  {
    dimension: 'Security & privacy',
    typicalApp:
      'User content fuels ad profiling, trackers, and opaque AI data pipelines.',
    stringusStandard:
      'Security and privacy come first by construction, with zero ad trackers and zero hidden server storage.',
  },
  {
    dimension: 'Data ownership',
    typicalApp:
      'Held and controlled inside the organization’s closed cloud account.',
    stringusStandard:
      'Owned entirely by the customer, never by Stringus.',
  },
  {
    dimension: 'Export & portability',
    typicalApp:
      'Difficult to leave or reuse your own records elsewhere.',
    stringusStandard:
      'Every piece of data is built to be exported and freely usable by you.',
  },
];

export default function StandardComparator() {
  const [mode, setMode] = useState<'stringus' | 'typical'>('stringus');

  return (
    <div className="rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-5 border-b border-border pb-6 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            How Stringus differs in an AI and cloud-first world
          </h2>
          <p className="mt-2 max-w-2xl text-base text-ink-muted">
            Many platforms—from social networks to cloud forms and AI apps—bring people together
            while keeping everything they share. Flip the switch to compare that model against
            Stringus.
          </p>
        </div>

        <div
          role="group"
          aria-label="Compare app behavior standard"
          className="flex w-full flex-col gap-1 rounded-xl border border-border bg-surface p-1 sm:inline-flex sm:w-auto sm:flex-row sm:gap-0 sm:shrink-0"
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
            Social &amp; form platforms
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
