import { useState } from 'react';
import { ArrowUpRight, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';

interface DemoQuestion {
  id: string;
  skillLabel: string;
  prompt: string;
  visualKind: 'make-ten' | 'place-value' | 'coins';
  options: { value: string; isCorrect: boolean; hint: string }[];
  celebration: string;
}

const DEMO_QUESTIONS: DemoQuestion[] = [
  {
    id: 'make-ten',
    skillLabel: 'Grade 1 | Making 10',
    prompt: '7 + 5 = ?',
    visualKind: 'make-ten',
    options: [
      {
        value: '11',
        isCorrect: false,
        hint: 'Try making 10 first: 7 + 3 = 10, then 2 more makes 12.',
      },
      {
        value: '12',
        isCorrect: true,
        hint: '',
      },
      {
        value: '13',
        isCorrect: false,
        hint: 'Count carefully from 10: 7 + 3 reaches 10, then add the 2 remaining dots.',
      },
    ],
    celebration: 'Spot on. Making 10 with 7 + 3 leaves 2 more, which gives 12.',
  },
  {
    id: 'place-value',
    skillLabel: 'Grade 1 | Tens and Ones',
    prompt: '2 tens + 4 ones = ?',
    visualKind: 'place-value',
    options: [
      {
        value: '6',
        isCorrect: false,
        hint: 'Each tall bar holds 10 blocks. Count 10, 20, then add the 4 single cubes.',
      },
      {
        value: '24',
        isCorrect: true,
        hint: '',
      },
      {
        value: '42',
        isCorrect: false,
        hint: 'Check the tens place first: there are 2 ten-bars, not 4.',
      },
    ],
    celebration: 'Right! 2 ten-bars make 20, plus 4 ones equals 24.',
  },
  {
    id: 'coins',
    skillLabel: 'Grade 2 | Coins and Counting',
    prompt: 'Total value of these coins?',
    visualKind: 'coins',
    options: [
      {
        value: '15',
        isCorrect: false,
        hint: 'Three 5-unit coins make 15. Remember to count the 2-unit coin too.',
      },
      {
        value: '17',
        isCorrect: true,
        hint: '',
      },
      {
        value: '19',
        isCorrect: false,
        hint: 'Skip count by fives: 5, 10, 15, then add 2.',
      },
    ],
    celebration: 'Well counted: 5, 10, 15, and 2 more gives 17.',
  },
];

const PRIVACY_METRICS = [
  { label: 'Accounts or sign-ups', value: '0' },
  { label: 'Third-party trackers & ads', value: '0' },
  { label: 'Android OS permissions', value: '0' },
  { label: 'Ready Grades 1 and 2 skills', value: '36' },
  { label: 'Misconception hints', value: '85' },
  { label: 'Parent coaching tips', value: '84' },
];

interface Props {
  showProductPageLink?: boolean;
}

function QuestionVisual({ kind }: { kind: DemoQuestion['visualKind'] }) {
  if (kind === 'make-ten') {
    return (
      <svg
        viewBox="0 0 280 56"
        className="h-14 w-full max-w-xs"
        role="img"
        aria-label="Seven blue dots paired with five amber dots"
      >
        <rect
          x="2"
          y="4"
          width="156"
          height="48"
          rx="10"
          className="fill-surface-elevated stroke-border"
          strokeWidth="1.5"
        />
        {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
          <circle
            key={`a-${idx}`}
            cx={20 + idx * 20}
            cy="28"
            r="6.5"
            className="fill-tinku-indigo"
          />
        ))}
        <rect
          x="168"
          y="4"
          width="110"
          height="48"
          rx="10"
          className="fill-surface-elevated stroke-border"
          strokeWidth="1.5"
        />
        {[0, 1, 2, 3, 4].map((idx) => (
          <circle
            key={`b-${idx}`}
            cx={184 + idx * 19}
            cy="28"
            r="6.5"
            className="fill-brass"
          />
        ))}
      </svg>
    );
  }

  if (kind === 'place-value') {
    return (
      <svg
        viewBox="0 0 240 60"
        className="h-14 w-full max-w-[240px]"
        role="img"
        aria-label="Two ten-unit rods beside four single-unit cubes"
      >
        <rect x="10" y="6" width="18" height="48" rx="4" className="fill-tinku-indigo" />
        <rect x="34" y="6" width="18" height="48" rx="4" className="fill-tinku-indigo" />
        <line x1="72" y1="10" x2="72" y2="50" className="stroke-border" strokeWidth="1.5" />
        {[0, 1, 2, 3].map((idx) => (
          <rect
            key={`u-${idx}`}
            x={88 + idx * 22}
            y="34"
            width="16"
            height="16"
            rx="3"
            className="fill-brass"
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 56"
      className="h-14 w-full max-w-[260px]"
      role="img"
      aria-label="Three five-unit coins and one two-unit coin"
    >
      {[0, 1, 2].map((idx) => (
        <g key={`c5-${idx}`}>
          <circle
            cx={34 + idx * 54}
            cy="28"
            r="20"
            className="fill-brass-soft stroke-brass"
            strokeWidth="2"
          />
          <text
            x={34 + idx * 54}
            y="33"
            textAnchor="middle"
            className="fill-ink text-sm font-bold"
          >
            5
          </text>
        </g>
      ))}
      <g>
        <circle
          cx="206"
          cy="28"
          r="17"
          className="fill-accent-soft stroke-accent"
          strokeWidth="2"
        />
        <text x="206" y="33" textAnchor="middle" className="fill-ink text-sm font-bold">
          2
        </text>
      </g>
    </svg>
  );
}

export default function TinkuLiveSpecimen({ showProductPageLink = true }: Props) {
  const [panelTab, setPanelTab] = useState<'play' | 'proof'>('play');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedValue, setSelectedValue] = useState<string | null>(null);

  const currentQuestion = DEMO_QUESTIONS[questionIndex];
  const selectedOption =
    selectedValue === null
      ? null
      : currentQuestion.options.find((opt) => opt.value === selectedValue) ?? null;

  let mascotSrc = '/images/tinku/Tinku_Mascot.webp';
  let mascotAlt = 'Tinku the elephant holding a math star';
  if (selectedOption) {
    if (selectedOption.isCorrect) {
      mascotSrc = '/images/tinku/Tinku_Happy_2.webp';
      mascotAlt = 'Tinku the elephant celebrating a solved question';
    } else {
      mascotSrc = '/images/tinku/Tinku_Encourage_2.webp';
      mascotAlt = 'Tinku the elephant offering a gentle hint';
    }
  }

  function handleNextQuestion() {
    setSelectedValue(null);
    setQuestionIndex((prev) => (prev + 1) % DEMO_QUESTIONS.length);
  }

  return (
    <div className="rounded-2xl border border-border-strong bg-surface-elevated p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <img
            src="/images/tinku/play-store-icon-512.png"
            alt="Tinku Math icon"
            width={44}
            height={44}
            className="h-11 w-11 rounded-xl border border-border object-cover"
          />
          <div>
            <p className="font-display text-base font-bold text-ink">Tinku Math</p>
            <p className="text-xs font-medium text-status-live">
              Web PWA Live · Android in Play Review
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Tinku Math specimen view"
          className="inline-flex rounded-lg border border-border bg-surface p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={panelTab === 'play'}
            onClick={() => setPanelTab('play')}
            className={`min-h-10 rounded-md px-3 text-xs font-semibold transition-colors duration-150 ${
              panelTab === 'play'
                ? 'bg-surface-elevated text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Try a question
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={panelTab === 'proof'}
            onClick={() => setPanelTab('proof')}
            className={`min-h-10 rounded-md px-3 text-xs font-semibold transition-colors duration-150 ${
              panelTab === 'proof'
                ? 'bg-surface-elevated text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Privacy proof
          </button>
        </div>
      </div>

      {panelTab === 'play' ? (
        <div className="mt-5">
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-tinku-sky p-4 sm:flex-row sm:items-center sm:p-5">
            <img
              src={mascotSrc}
              alt={mascotAlt}
              width={92}
              height={92}
              className="h-24 w-24 shrink-0 self-center object-contain sm:self-start"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-tinku-indigo">
                  {currentQuestion.skillLabel}
                </span>
                <span className="tabular-nums text-xs text-ink-muted">
                  Sample {questionIndex + 1} / {DEMO_QUESTIONS.length}
                </span>
              </div>
              <p className="mt-1 font-display text-2xl font-bold text-ink">
                {currentQuestion.prompt}
              </p>
              <div className="mt-3">
                <QuestionVisual kind={currentQuestion.visualKind} />
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {currentQuestion.options.map((opt) => {
              const isChosen = selectedValue === opt.value;
              const styleClass = isChosen
                ? opt.isCorrect
                  ? 'border-status-live bg-status-live-bg text-status-live'
                  : 'border-brass bg-encourage-bg text-encourage-ink'
                : 'border-border bg-surface text-ink hover:border-accent hover:bg-accent-soft';

              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelectedValue(opt.value)}
                  className={`tabular-nums min-h-12 rounded-xl border px-4 py-2.5 font-display text-lg font-bold transition-colors duration-150 ${styleClass}`}
                >
                  {opt.value}
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="mt-4 flex min-h-16 flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-3.5 text-sm"
          >
            {selectedOption ? (
              selectedOption.isCorrect ? (
                <div className="flex items-start gap-2.5 text-status-live">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p className="font-medium">{currentQuestion.celebration}</p>
                </div>
              ) : (
                <p className="font-medium text-encourage-ink">{selectedOption.hint}</p>
              )
            ) : (
              <p className="text-ink-muted">
                Tap an option to see Tinku’s non-punitive hint and coaching response.
              </p>
            )}

            <button
              type="button"
              onClick={handleNextQuestion}
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 text-xs font-semibold text-ink transition-colors duration-150 hover:bg-surface-subtle"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Next sample</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PRIVACY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-border bg-surface p-3.5"
              >
                <p className="tabular-nums font-display text-2xl font-bold text-ink">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{metric.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-border bg-surface p-3.5 text-xs leading-relaxed text-ink-muted">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-status-live" aria-hidden="true" />
            <p>
              Automated CI guards verify zero Firebase Auth, zero tracking pixels, zero off-origin
              network calls, and zero Android OS permissions on{' '}
              <span translate="no" className="font-semibold text-ink">
                com.stringus.tinku
              </span>
              .
            </p>
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <a
          href="https://tinku.stringus.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink no-underline transition-colors duration-150 hover:bg-accent-hover"
        >
          <span>Launch Web App</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        {showProductPageLink ? (
          <a
            href="/products/tinku"
            className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            Read full Tinku showcase
          </a>
        ) : null}
      </div>
    </div>
  );
}
