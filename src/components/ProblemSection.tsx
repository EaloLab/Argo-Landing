import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Translations } from '../i18n/types';
import { Reveal } from './Reveal';

interface ProblemSectionProps {
  t: Translations;
  onGoToPricing: () => void;
}

export function ProblemSection({ t, onGoToPricing }: ProblemSectionProps) {
  return (
    <section className="py-14 sm:py-20 border-b border-white/[0.07] bg-[#131313] overflow-x-clip">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <Reveal direction="left" className="lg:col-span-6 flex">
            <div className="w-full rounded-3xl border border-white/[0.08] bg-[#1B1B1B] p-7 sm:p-9 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
                <AlertCircle className="w-3.5 h-3.5" />
                {t.problem.eyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {t.problem.title}
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {t.problem.description}
              </p>
              <ul className="space-y-3 pt-1">
                {t.problem.painPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-zinc-300">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120} className="lg:col-span-6 flex">
            <div className="w-full rounded-3xl border border-[#10B981]/30 bg-gradient-to-br from-[#19231F] via-[#1B1F1D] to-[#171717] p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-xs font-semibold text-[#10B981]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t.problem.solutionTag}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {t.problem.solutionTitle}
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {t.problem.solutionDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="font-display text-sm sm:text-base font-semibold text-[#10B981]">
                  {t.problem.solutionHighlight}
                </p>
                <a
                  href="#precios"
                  onClick={(e) => {
                    e.preventDefault();
                    onGoToPricing();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-bold text-[#121212] hover:bg-[#059669] hover:text-white transition-colors shrink-0"
                >
                  {t.problem.solutionCta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
