import { useEffect, useRef, useState } from 'react';

interface StringNode {
  id: string;
  label: string;
  xPercent: number;
  cx: number;
  detail: string;
}

const NODES: StringNode[] = [
  {
    id: 'connected',
    label: 'People connected, not mined',
    xPercent: 18,
    cx: 120,
    detail:
      'Stringus means stringing people together with everyday technology—without turning what you share into an organization’s data asset.',
  },
  {
    id: 'zero-storage',
    label: 'Security first, zero data stored',
    xPercent: 50,
    cx: 300,
    detail:
      'Unlike social and form platforms that retain customer submissions on central servers, Stringus puts security first and does not store your data.',
  },
  {
    id: 'exportable',
    label: 'Owned & exportable by you',
    xPercent: 82,
    cx: 480,
    detail:
      'Every solution is stitched together so your data belongs strictly to you—always exportable and usable outside our apps.',
  },
];

const VIEWBOX_WIDTH = 600;
const BASE_Y = 32;
const LEFT_PEG_X = 20;
const RIGHT_PEG_X = 580;

export default function ResonanceString() {
  const [activeId, setActiveId] = useState<string>(NODES[0].id);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const animStateRef = useRef<{
    amplitude: number;
    velocity: number;
    pluckX: number;
    rafId: number | null;
  }>({
    amplitude: 0,
    velocity: 0,
    pluckX: 300,
    rafId: null,
  });

  useEffect(() => {
    const state = animStateRef.current;
    return () => {
      if (state.rafId !== null) {
        cancelAnimationFrame(state.rafId);
      }
    };
  }, []);

  function triggerPluck(targetX: number, strength = 15) {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) return;

    const state = animStateRef.current;
    state.pluckX = Math.max(80, Math.min(VIEWBOX_WIDTH - 80, targetX));
    state.amplitude = strength;
    state.velocity = 0;

    if (state.rafId !== null) return;

    const step = () => {
      const stiffness = 0.24;
      const damping = 0.86;
      const force = -stiffness * state.amplitude;
      state.velocity = (state.velocity + force) * damping;
      state.amplitude += state.velocity;

      const controlY = BASE_Y + state.amplitude * 2;
      if (pathRef.current) {
        pathRef.current.setAttribute(
          'd',
          `M ${LEFT_PEG_X} ${BASE_Y} Q ${state.pluckX.toFixed(1)} ${controlY.toFixed(1)} ${RIGHT_PEG_X} ${BASE_Y}`,
        );
      }

      if (Math.abs(state.amplitude) < 0.18 && Math.abs(state.velocity) < 0.18) {
        if (pathRef.current) {
          pathRef.current.setAttribute(
            'd',
            `M ${LEFT_PEG_X} ${BASE_Y} Q 300 ${BASE_Y} ${RIGHT_PEG_X} ${BASE_Y}`,
          );
        }
        state.amplitude = 0;
        state.velocity = 0;
        state.rafId = null;
        return;
      }

      state.rafId = requestAnimationFrame(step);
    };

    state.rafId = requestAnimationFrame(step);
  }

  function handlePointerMove(event: React.PointerEvent<SVGSVGElement>) {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relX = ((event.clientX - rect.left) / rect.width) * VIEWBOX_WIDTH;
    triggerPluck(relX, 11);
  }

  function selectNode(node: StringNode) {
    setActiveId(node.id);
    triggerPluck(node.cx, 16);
  }

  const activeNode = NODES.find((n) => n.id === activeId) ?? NODES[0];

  return (
    <div className="mt-8 rounded-xl border border-border bg-surface-elevated p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink-muted">
          Studio commitment string — pluck or choose a pin
        </span>
        <span className="tabular-nums text-xs font-medium text-accent">
          {NODES.findIndex((n) => n.id === activeId) + 1} of {NODES.length}
        </span>
      </div>

      <div className="relative mt-3">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEWBOX_WIDTH} 64`}
          className="h-14 w-full touch-none select-none overflow-visible"
          onPointerMove={handlePointerMove}
          aria-hidden="true"
        >
          <line
            x1={LEFT_PEG_X}
            y1={BASE_Y}
            x2={RIGHT_PEG_X}
            y2={BASE_Y}
            className="stroke-border"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path
            ref={pathRef}
            d={`M ${LEFT_PEG_X} ${BASE_Y} Q 300 ${BASE_Y} ${RIGHT_PEG_X} ${BASE_Y}`}
            fill="none"
            className="stroke-accent"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx={LEFT_PEG_X} cy={BASE_Y} r="5" className="fill-brass" />
          <circle cx={RIGHT_PEG_X} cy={BASE_Y} r="5" className="fill-brass" />
          {NODES.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <g key={node.id}>
                <circle
                  cx={node.cx}
                  cy={BASE_Y}
                  r={isSelected ? '8' : '5.5'}
                  className={
                    isSelected
                      ? 'fill-accent stroke-surface-elevated'
                      : 'fill-surface-elevated stroke-accent'
                  }
                  strokeWidth="2"
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div role="tablist" aria-label="Stringus engineering commitments" className="mt-2 flex flex-wrap gap-2">
        {NODES.map((node) => {
          const isSelected = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => selectNode(node)}
              className={`min-h-11 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                isSelected
                  ? 'border-accent bg-accent-soft text-accent'
                  : 'border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink'
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink">
        {activeNode.detail}
      </p>
    </div>
  );
}
