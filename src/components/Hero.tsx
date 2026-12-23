import { ArrowRight, CheckCircle2, ExternalLink, Smartphone } from 'lucide-react';
import { config } from '../config';
import type { Locale, Translations } from '../i18n/types';
import { AppMockup } from './AppMockup';

interface HeroProps {
  t: Translations;
  locale: Locale;
  onOpenIosGuide: () => void;
  onGoToPricing: () => void;
}

export function Hero({ t, locale, onOpenIosGuide, onGoToPricing }: HeroProps) {
  const heroVideoSrc = locale === 'en' ? config.assets.videos.heroEn : config.assets.videos.heroEs;
  const labels =
    locale === 'en'
      ? { expand: 'Expand', unmute: 'Unmute', mute: 'Mute' }
      : { expand: 'Ampliar', unmute: 'Activar audio', mute: 'Silenciar' };
  return (
    <section id="top" className="relative overflow-hidden bg-hero-glow">
      <div className="absolute inset-0 bg-fintech-grid pointer-events-none opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div
              className="animate-argo-fade-up inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1.5 text-xs font-medium text-[#10B981]"
              style={{ animationDelay: '0ms' }}
            >
              <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
              {t.hero.badge}
            </div>

            <h1
              className="animate-argo-fade-up font-display text-4xl sm:text-5xl lg:text-[3.1rem] font-bold tracking-tight text-white leading-[1.08]"
              style={{ animationDelay: '80ms' }}
            >
              {t.hero.titleStart}
              <span className="text-[#10B981]">{t.hero.titleHighlight}</span>
              {t.hero.titleEnd}
              <span className="font-editorial text-white text-[1.12em] whitespace-nowrap">{t.hero.titleItalic}</span>
            </h1>

            <p
              className="animate-argo-fade-up text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl"
              style={{ animationDelay: '160ms' }}
            >
              {t.hero.subtitle}
            </p>

            <div className="animate-argo-fade-up pt-2 space-y-3" style={{ animationDelay: '240ms' }}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                <a
                  href="#precios"
                  onClick={(e) => {
                    e.preventDefault();
                    onGoToPricing();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-base font-bold text-[#121212] hover:bg-[#059669] hover:text-white transition-all shadow-xl shadow-[#10B981]/20"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={config.urls.webApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#1E1E1E] px-6 py-3.5 text-base font-semibold text-white hover:border-[#10B981]/50 hover:bg-[#2A2A2A] transition-colors"
                >
                  {t.hero.secondaryCta}
                  <ExternalLink className="w-4 h-4 text-[#10B981]" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400">{t.hero.primarySubnote}</p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={config.urls.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#1E1E1E]/90 px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-200 hover:border-[#10B981]/50 hover:bg-[#2A2A2A] hover:text-white transition-colors"
                >
                  <Smartphone className="w-4 h-4 text-[#10B981]" />
                  {t.hero.androidCta}
                </a>
                <button
                  type="button"
                  onClick={onOpenIosGuide}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#1E1E1E]/90 px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-200 hover:border-[#10B981]/50 hover:bg-[#2A2A2A] hover:text-white transition-colors cursor-pointer"
                >
                  <Smartphone className="w-4 h-4 text-[#10B981]" />
                  {t.hero.iosCta}
                </button>
              </div>
            </div>

            <ul
              className="animate-argo-fade-up pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/[0.08]"
              style={{ animationDelay: '320ms' }}
            >
              {t.hero.trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2 text-xs sm:text-[13px] text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 animate-argo-float">
            <AppMockup
              screenshotSrc={config.assets.screenshots.heroAccounts}
              videoSrc={heroVideoSrc}
              hasAudio
              expandLabel={labels.expand}
              unmuteLabel={labels.unmute}
              muteLabel={labels.mute}
              alt={
                locale === 'en'
                  ? 'Argo promo video showing net worth, accounts, budgets, and investments'
                  : 'Video promocional de Argo mostrando patrimonio neto, cuentas, presupuestos e inversiones'
              }
              variant="hero"
              frame="browser"
              size="lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
