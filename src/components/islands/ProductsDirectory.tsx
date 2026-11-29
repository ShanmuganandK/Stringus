import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Info, ShieldCheck } from 'lucide-react';
import { PRODUCTS, type Product, type ProductStatus } from '@/data/products';

type FilterValue = 'all' | 'focus' | 'upcoming' | 'exploration' | 'concept';

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All initiatives' },
  { value: 'focus', label: 'Current focus' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'exploration', label: 'In exploration' },
  { value: 'concept', label: 'Concept' },
];

function badgeClasses(status: ProductStatus): string {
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

function matchesFilter(product: Product, filter: FilterValue): boolean {
  if (filter === 'all') return true;
  if (filter === 'focus') return product.isCurrentFocus;
  return product.status === filter;
}

export default function ProductsDirectory() {
  const [filter, setFilter] = useState<FilterValue>('all');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const param = params.get('status');
    if (
      param === 'focus' ||
      param === 'upcoming' ||
      param === 'exploration' ||
      param === 'concept' ||
      param === 'all'
    ) {
      setFilter(param);
    }
  }, []);

  function updateFilter(next: FilterValue) {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === 'all') {
      url.searchParams.delete('status');
    } else {
      url.searchParams.set('status', next);
    }
    window.history.replaceState({}, '', url.toString());
  }

  const visibleProducts = PRODUCTS.filter((p) => matchesFilter(p, filter));
  const focusProduct = visibleProducts.find((p) => p.isCurrentFocus) ?? null;
  const benchProducts = visibleProducts.filter((p) => !p.isCurrentFocus);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter Stringus products by stage"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const isPressed = filter === f.value;
          const count = PRODUCTS.filter((p) => matchesFilter(p, f.value)).length;
          return (
            <button
              key={f.value}
              type="button"
              aria-pressed={isPressed}
              onClick={() => updateFilter(f.value)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                isPressed
                  ? 'border-accent bg-accent text-accent-ink'
                  : 'border-border bg-surface-elevated text-ink-muted hover:border-border-strong hover:text-ink'
              }`}
            >
              <span>{f.label}</span>
              <span
                className={`tabular-nums rounded-full px-2 py-0.5 text-xs ${
                  isPressed ? 'bg-surface-ink/20 text-accent-ink' : 'bg-surface-subtle text-ink'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {focusProduct ? (
        <article className="mt-8 rounded-2xl border border-border-strong bg-surface-ink p-6 text-surface-ink-text sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              <img
                src="/images/tinku/play-store-icon-512.png"
                alt="Tinku Math app icon"
                width={76}
                height={76}
                className="h-19 w-19 shrink-0 rounded-2xl border border-surface-ink-border object-cover"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-status-live-bg px-3 py-1 text-xs font-semibold text-status-live">
                    Active Focus · {focusProduct.statusLabel}
                  </span>
                  <span className="text-xs text-surface-ink-muted">{focusProduct.category}</span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-surface-ink-text">
                  {focusProduct.name}
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-surface-ink-muted">
                  {focusProduct.summary}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              {focusProduct.liveUrl ? (
                <a
                  href={focusProduct.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink no-underline transition-colors duration-150 hover:bg-accent-hover"
                >
                  <span>Open Web PWA</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              <a
                href={focusProduct.route}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-surface-ink-border bg-surface-ink-elevated px-5 py-2.5 text-sm font-semibold text-surface-ink-text no-underline transition-colors duration-150 hover:border-surface-ink-muted"
              >
                <span>Product page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2.5 border-t border-surface-ink-border pt-4 text-xs text-surface-ink-muted">
            <ShieldCheck className="h-4 w-4 shrink-0 text-status-live" aria-hidden="true" />
            <span>{focusProduct.privacyPosture}</span>
          </div>
        </article>
      ) : null}

      {benchProducts.length > 0 ? (
        <div className="mt-8 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface-elevated">
          {benchProducts.map((product) => (
            <article key={product.id} className="p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClasses(product.status)}`}
                    >
                      {product.statusLabel}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">{product.category}</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold text-ink">{product.name}</h2>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    {product.summary}
                  </p>

                  {product.disclosure ? (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-border bg-surface p-3.5 text-xs leading-relaxed text-ink-muted">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <p>{product.disclosure}</p>
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5 lg:col-span-5">
                  <div>
                    <p className="text-xs font-semibold text-ink">Key specifications</p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-ink-muted">
                      {product.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5">
                    <a
                      href={product.route}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
                    >
                      <span>Open full page</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    {product.sourceRepo ? (
                      <a
                        href={product.sourceRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
                      >
                        <span>GitHub repo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {visibleProducts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-border bg-surface-elevated p-8 text-center">
          <p className="font-display text-lg font-semibold text-ink">
            No initiatives match that filter.
          </p>
          <button
            type="button"
            onClick={() => updateFilter('all')}
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink"
          >
            Show all initiatives
          </button>
        </div>
      ) : null}
    </div>
  );
}
