import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Info, MessageSquare } from 'lucide-react';
import { PRODUCTS, type ProductStatus } from '@/data/products';

const BENCH_ITEMS = PRODUCTS.filter((p) => !p.isCurrentFocus);

function statusBadgeClass(status: ProductStatus): string {
  switch (status) {
    case 'live':
      return 'bg-status-live-bg text-status-live';
    case 'upcoming':
      return 'bg-status-upcoming-bg text-status-upcoming';
    case 'exploration':
    case 'concept':
      return 'bg-status-lab-bg text-status-lab';
  }
}

export default function StudioBenchExplorer() {
  const [selectedId, setSelectedId] = useState<string>(BENCH_ITEMS[0]?.id ?? 'notes');
  const activeItem = BENCH_ITEMS.find((p) => p.id === selectedId) ?? BENCH_ITEMS[0];

  if (!activeItem) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Upcoming and exploratory initiatives"
        className="flex flex-col divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface-elevated lg:col-span-5"
      >
        {BENCH_ITEMS.map((item) => {
          const isSelected = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(item.id)}
              className={`flex min-h-20 w-full flex-col items-start justify-center gap-1.5 px-5 py-4 text-left transition-colors duration-150 ${
                isSelected
                  ? 'bg-accent-soft'
                  : 'bg-surface-elevated hover:bg-surface-subtle'
              }`}
            >
              <div className="flex w-full flex-wrap items-center justify-between gap-2">
                <span className="font-display text-lg font-bold text-ink">{item.name}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusBadgeClass(item.status)}`}
                >
                  {item.statusLabel}
                </span>
              </div>
              <p className="text-xs font-medium text-ink-muted">{item.category}</p>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-live="polite"
        className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 lg:col-span-7"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-ink">{activeItem.name}</h3>
              <p className="mt-1 text-sm text-ink-muted">{activeItem.tagline}</p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadgeClass(activeItem.status)}`}
            >
              {activeItem.statusLabel}
            </span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-sm font-semibold text-ink">Everyday problem</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {activeItem.problemStatement}
              </p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-ink">Stringus approach</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {activeItem.approach}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-border bg-surface p-4">
            <p className="text-xs font-semibold text-ink">Privacy &amp; platform posture</p>
            <p className="mt-1 text-sm text-ink-muted">{activeItem.privacyPosture}</p>
          </div>

          {activeItem.disclosure ? (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-border-strong bg-surface-subtle p-4 text-xs leading-relaxed text-ink">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <p>{activeItem.disclosure}</p>
            </div>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={activeItem.route}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink no-underline transition-colors duration-150 hover:bg-accent-hover"
            >
              <span>Inspect product dossier</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`/contact?topic=${activeItem.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink no-underline transition-colors duration-150 hover:bg-surface-subtle"
            >
              <MessageSquare className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Give input</span>
            </a>
          </div>

          {activeItem.sourceRepo ? (
            <a
              href={activeItem.sourceRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-ink-muted hover:text-ink"
            >
              <span>GitHub prototype</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
