/**
 * Archivo único de configuración de Argo Landing.
 * Edita aquí el enlace de checkout de Hotmart, el precio, el enlace de Google Play,
 * el correo de soporte y las rutas de logos/capturas.
 */
function normalizeUrl(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

const envProPrice = Number(import.meta.env.VITE_PRO_PRICE);
const envSupportEmail = import.meta.env.VITE_SUPPORT_EMAIL?.trim();
const envSupportEmailEs = import.meta.env.VITE_SUPPORT_EMAIL_ES?.trim();
const envSupportEmailEn = import.meta.env.VITE_SUPPORT_EMAIL_EN?.trim();

export const config = {
  brand: {
    appName: 'Argo',
    appFullName: 'ARGO: Patrimonio y Finanzas',
    studioName: 'Ealo Interactive',
    year: 2026,
  },
  urls: {
    webApp: normalizeUrl(import.meta.env.VITE_WEB_APP_URL, 'https://argoapp.pages.dev'),
    hotmartCheckout: normalizeUrl(import.meta.env.VITE_HOTMART_CHECKOUT, 'https://pay.hotmart.com/L108626040K'),
    googlePlay: normalizeUrl(
      import.meta.env.VITE_GOOGLE_PLAY_URL,
      'https://play.google.com/store/apps/details?id=com.ealo.ealowallet'
    ),
    studio: normalizeUrl(import.meta.env.VITE_STUDIO_URL, 'https://ealo.pages.dev/'),
  },
  pricing: {
    proPrice: Number.isFinite(envProPrice) && envProPrice > 0 ? envProPrice : 9.99,
    currency: 'USD',
    guaranteeDays: 7,
  },
  features: {
    showFreePlan: import.meta.env.VITE_SHOW_FREE_PLAN === 'true',
  },
  support: {
    emailEs: envSupportEmailEs || envSupportEmail || 'soporte@argoapp.app',
    emailEn: envSupportEmailEn || envSupportEmail || 'support@argoapp.app',
  },
  assets: {
    logos: {
      icon: '/argo_icon.png',
      logo512: '/argo_logo_512.png',
      studioWhite: '/ealo_interactive_white.png',
    },
    screenshots: {
      heroAccounts: '/screenshots/hero-accounts.png',
      investmentsBrokers: '/screenshots/investments-brokers.png',
      budgetsGoals: '/screenshots/budgets-goals.png',
      transactionsMulticurrency: '/screenshots/transactions-multicurrency.png',
    },
    videos: {
      heroEs: '/videos/argo-promo-es.mp4',
      heroEn: '/videos/argo-promo-en.mp4',
      investments: '/videos/clip-investments.mp4',
      budgetsGoals: '/videos/clip-budgets-goals.mp4',
      transactions: '/videos/clip-transactions.mp4',
    },
  },
} as const;

export function getFormattedProPrice(): string {
  return `$${config.pricing.proPrice.toFixed(2)} ${config.pricing.currency}`;
}

export function getWebAppDomain(): string {
  return config.urls.webApp.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}
