import { useEffect, useRef, useState } from 'react';
import { BarChart3, PieChart, SlidersHorizontal, TrendingUp } from 'lucide-react';
import type { Translations } from '../i18n/types';
import { Reveal } from './Reveal';

interface LiveMetricsShowcaseProps {
  t: Translations;
}

interface PeriodDataset {
  netWorth: number;
  donut: [number, number, number]; // percentages summing to 100
  bars: [number, number, number, number]; // budget/goal progress %
  portfolioReturn: number;
  dividends: number;
  columns: Array<{ label: string; pct: number; value: string }>;
}

const DATASETS: [PeriodDataset, PeriodDataset, PeriodDataset] = [
  {
    netWorth: 48920.5,
    donut: [54, 29, 17],
    bars: [62, 48, 84, 39],
    portfolioReturn: 4.8,
    dividends: 142.3,
    columns: [
      { label: 'S1', pct: 46, value: '$24.8k' },
      { label: 'S2', pct: 58, value: '$25.3k' },
      { label: 'S3', pct: 52, value: '$25.1k' },
      { label: 'S4', pct: 71, value: '$25.8k' },
      { label: 'S5', pct: 66, value: '$25.6k' },
      { label: 'S6', pct: 86, value: '$26.4k' },
    ],
  },
  {
    netWorth: 54380.2,
    donut: [58, 25, 17],
    bars: [74, 56, 68, 61],
    portfolioReturn: 14.2,
    dividends: 684.5,
    columns: [
      { label: 'Jul', pct: 42, value: '$27.1k' },
      { label: 'Ago', pct: 54, value: '$28.0k' },
      { label: 'Sep', pct: 49, value: '$27.6k' },
      { label: 'Oct', pct: 68, value: '$29.2k' },
      { label: 'Nov', pct: 79, value: '$30.4k' },
      { label: 'Dic', pct: 92, value: '$31.5k' },
    ],
  },
  {
    netWorth: 62745.8,
    donut: [63, 21, 16],
    bars: [88, 64, 72, 91],
    portfolioReturn: 26.7,
    dividends: 1428.9,
    columns: [
      { label: 'B1', pct: 34, value: '$31.2k' },
      { label: 'B2', pct: 48, value: '$33.4k' },
      { label: 'B3', pct: 56, value: '$34.8k' },
      { label: 'B4', pct: 65, value: '$36.1k' },
      { label: 'B5', pct: 80, value: '$38.0k' },
      { label: 'B6', pct: 96, value: '$39.5k' },
    ],
  },
];

const DONUT_COLORS = ['#10B981', '#38BDF8', '#F59E0B'] as const;
const BAR_COLORS = ['#10B981', '#38BDF8', '#F59E0B', '#A855F7'] as const;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function useCountUp(target: number, active: boolean, durationMs = 700): number {
  const [value, setValue] = useState(0);
  const previousRef = useRef(0);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion()) {
      previousRef.current = target;
      setValue(target);
      return;
    }

    const startValue = previousRef.current;
    const delta = target - startValue;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + delta * eased;
      setValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        previousRef.current = target;
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, active, durationMs]);

  return value;
}

export function LiveMetricsShowcase({ t }: LiveMetricsShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(prefersReducedMotion);
  const [periodIdx, setPeriodIdx] = useState<0 | 1 | 2>(1);

  useEffect(() => {
    if (active) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [active]);

  const data = DATASETS[periodIdx];
  const netWorthDisplay = useCountUp(data.netWorth, active, 750);
  const returnDisplay = useCountUp(data.portfolioReturn, active, 650);
  const dividendsDisplay = useCountUp(data.dividends, active, 700);

  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPct = 0;

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 border-b border-white/[0.07] bg-[#141414] relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[min(90vw,780px)] rounded-full bg-[#10B981]/10 blur-3xl animate-argo-glow"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#10B981]">
              {t.livePreview.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              {t.livePreview.title}
            </h2>
            <p className="text-base text-zinc-400">{t.livePreview.subtitle}</p>
          </div>

          <div
            role="group"
            aria-label={t.livePreview.eyebrow}
            className="inline-flex self-start md:self-auto items-center rounded-xl border border-white/10 bg-[#1E1E1E] p-1 gap-1"
          >
            {t.livePreview.periods.map((label, idx) => {
              const selected = periodIdx === idx;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPeriodIdx(idx as 0 | 1 | 2)}
                  className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#10B981] text-[#121212] shadow-md shadow-[#10B981]/25'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: Animated SVG Donut */}
          <Reveal delay={0} className="flex">
            <div className="w-full rounded-2xl border border-white/[0.08] bg-[#1E1E1E] p-6 flex flex-col justify-between gap-5 hover:border-[#10B981]/35 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-zinc-400 flex items-center gap-1.5">
                    <PieChart className="w-3.5 h-3.5 text-[#10B981]" />
                    {t.livePreview.donutTitle}
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums mt-1">
                    ${netWorthDisplay.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <span className="rounded-full bg-[#10B981]/15 border border-[#10B981]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#10B981]">
                  {t.livePreview.donutBadge}
                </span>
              </div>

              <div className="flex items-center gap-5">
                <div className="relative h-32 w-32 shrink-0">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="12"
                    />
                    {data.donut.map((pct, idx) => {
                      const segmentLen = active ? (pct / 100) * circumference : 0;
                      const offset = -(accumulatedPct / 100) * circumference;
                      accumulatedPct += pct;
                      return (
                        <circle
                          key={t.livePreview.donutLabels[idx]}
                          cx="60"
                          cy="60"
                          r={radius}
                          fill="none"
                          stroke={DONUT_COLORS[idx]}
                          strokeWidth="12"
                          strokeLinecap="round"
                          strokeDasharray={`${Math.max(segmentLen - 3, 0)} ${circumference}`}
                          strokeDashoffset={offset}
                          className="transition-all duration-700 ease-out"
                          style={{ transitionDelay: `${idx * 90}ms` }}
                        />
                      );
                    })}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-lg font-bold text-white tabular-nums">
                      {data.donut[0]}%
                    </span>
                    <span className="text-[10px] text-zinc-400">Pro</span>
                  </div>
                </div>

                <ul className="flex-1 space-y-2.5">
                  {t.livePreview.donutLabels.map((label, idx) => (
                    <li key={label} className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="flex items-center gap-2 text-zinc-300">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: DONUT_COLORS[idx] }}
                        />
                        {label}
                      </span>
                      <span className="font-semibold text-white tabular-nums">{data.donut[idx]}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Animated Progress Bars */}
          <Reveal delay={100} className="flex">
            <div className="w-full rounded-2xl border border-white/[0.08] bg-[#1E1E1E] p-6 flex flex-col justify-between gap-5 hover:border-[#10B981]/35 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-medium text-zinc-400 flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#10B981]" />
                  {t.livePreview.barsTitle}
                </p>
                <span className="rounded-full bg-[#2A2A2A] border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                  {t.livePreview.barsBadge}
                </span>
              </div>

              <div className="space-y-4">
                {t.livePreview.barLabels.map((label, idx) => {
                  const pct = data.bars[idx];
                  return (
                    <div key={label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-zinc-200 font-medium">{label}</span>
                        <span className="font-semibold text-zinc-100 tabular-nums">{pct}%</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-[#2A2A2A] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-[width] duration-700 ease-out"
                          style={{
                            width: active ? `${pct}%` : '0%',
                            backgroundColor: BAR_COLORS[idx],
                            transitionDelay: `${idx * 90}ms`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Card 3: Animated Portfolio Vertical Bars */}
          <Reveal delay={200} className="flex">
            <div className="w-full rounded-2xl border border-white/[0.08] bg-[#1E1E1E] p-6 flex flex-col justify-between gap-5 hover:border-[#10B981]/35 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-zinc-400 flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-[#10B981]" />
                    {t.livePreview.portfolioTitle}
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#10B981] tabular-nums mt-1 flex items-center gap-1.5">
                    <TrendingUp className="w-5 h-5" />
                    +{returnDisplay.toFixed(1)}%
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-zinc-400">{t.livePreview.portfolioDividendsLabel}</p>
                  <p className="text-sm font-semibold text-white tabular-nums mt-0.5">
                    +${dividendsDisplay.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="h-32 flex items-end gap-2.5 pt-4 border-b border-white/[0.08]">
                  {data.columns.map((col, idx) => (
                    <div key={col.label} className="group flex-1 h-full flex flex-col justify-end items-center">
                      <span className="mb-1 text-[10px] font-medium text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity tabular-nums">
                        {col.value}
                      </span>
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-[#059669] via-[#10B981] to-[#34D399] transition-[height] duration-700 ease-out group-hover:brightness-110"
                        style={{
                          height: active ? `${col.pct}%` : '4%',
                          transitionDelay: `${idx * 70}ms`,
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2.5">
                  {data.columns.map((col) => (
                    <span key={col.label} className="flex-1 text-center text-[11px] text-zinc-400 font-medium">
                      {col.label}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-zinc-500 pt-1">{t.livePreview.portfolioReturnLabel}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <p className="text-center text-xs text-zinc-500">{t.livePreview.note}</p>
      </div>
    </section>
  );
}
