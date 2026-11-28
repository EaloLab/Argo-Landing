# Contexto del Proyecto — Argo Landing (`ARGO: Patrimonio y Finanzas`)

> Documento de referencia técnica, comercial y bitácora completa de decisiones tomadas durante la puesta a punto, despliegue y vinculación de la landing page de **Argo**.

---

## 1. Información General

- **Producto:** ARGO: Patrimonio y Finanzas (*ARGO: Wealth & Portfolio*)
- **Estudio / Autor:** Ealo Interactive (`https://ealo.pages.dev/`)
- **Repositorio GitHub:** `https://github.com/EaloLab/Argo-Landing.git` (rama `main`)
- **Dominio en producción (Landing):** `https://argoapp.app` (Cloudflare Pages)
- **Dominio Web App (Login):** `https://web.argoapp.app`
- **Stack:** Vite 6 + React 19 + TypeScript + Tailwind CSS v4 + `lucide-react`
- **Build & Routing:**
  - **Build command:** `npm run build` (`tsc -b && vite build`)
  - **Output directory:** `dist`
  - **SPA routing:** `public/_redirects` (`/* /index.html 200` para `/terminos` y `/privacidad`)

---

## 2. Datos y Variables de Entorno (`src/config.ts`)

Todo está centralizado en `src/config.ts` (con tipado en `src/vite-env.d.ts`) y puede sobreescribirse desde **Cloudflare Pages → Settings → Environment variables** sin editar código (recordando hacer **Retry deployment** después de cambiar una variable).

La función `normalizeUrl()` asegura automáticamente que todas las URLs incluyan `https://` aunque en Cloudflare se escriban sin protocolo.

| Variable en Cloudflare | Valor por defecto / actual | Uso en la página |
| :--- | :--- | :--- |
| `VITE_WEB_APP_URL` | `https://argoapp.pages.dev` *(en prod: `https://web.argoapp.app`)* | Botones "Abrir Argo", navegador mockup y guía de iPhone |
| `VITE_HOTMART_CHECKOUT` | `https://pay.hotmart.com/L108626040K` | Botones de compra "Obtener Argo Pro" |
| `VITE_PRO_PRICE` | `9.99` | Precio visible (`$9.99 USD`) en Hero, Precios, FAQ, CTA y Términos |
| `VITE_GOOGLE_PLAY_URL` | `https://play.google.com/store/apps/details?id=com.ealo.ealowallet` | Enlace a Google Play en Hero y Footer |
| `VITE_STUDIO_URL` | `https://ealo.pages.dev/` | Enlace del logo de Ealo Interactive en el Footer |
| `VITE_SUPPORT_EMAIL_ES` | `soporte@argoapp.app` | Correo de soporte en español (Footer, FAQ, Legal) |
| `VITE_SUPPORT_EMAIL_EN` | `support@argoapp.app` | Correo de soporte en inglés (Footer, FAQ, Legal) |

*(Nota: si existiera `VITE_SUPPORT_EMAIL` general en Cloudflare, tiene prioridad sobre `emailEs`/`emailEn`, por lo que conviene no dejarla puesta si se usan los correos por idioma).*

---

## 3. Estructura del Proyecto

- `index.html`: metadatos SEO/OG, fuentes (`Space Grotesk`, `DM Sans`, `Instrument Serif`), favicon (`/argo_icon.png`) y tarjeta social oscura `og:image` / `twitter:image` (`/og-share.png`, 1200×630).
- `src/App.tsx`: enrutado (`/`, `/terminos`, `/privacidad`), estado de idioma (`ES` / `EN` en `localStorage` `argo_locale`), limpieza de `#hash` en la URL al navegar (`navigateHome`), y apertura/scroll directo de la guía iOS en el FAQ.
- `src/i18n/`:
  - `types.ts`: interfaz `Translations` y tipo `Locale = 'es' | 'en'`.
  - `es.ts`: textos completos en español.
  - `en.ts`: textos completos en inglés.
  - `index.ts`: hook `useTranslations(locale)`.
- `src/components/`:
  - `Navbar.tsx`: navegación, selector de idioma `ES | EN` (escritorio y móvil) y CTAs.
  - `BrandLogos.tsx`: `ArgoLogo` (subtítulo dinámico `Patrimonio y Finanzas` / `Wealth & Portfolio`) y `EaloLogo` (`h-10 sm:h-11`).
  - `Hero.tsx`: layout `6/6` con `AppMockup` grande (`size="lg"`), titular con `patrimonio e inversiones` en `#10B981` y `un solo lugar.` en `Instrument Serif` cursiva blanca (`whitespace-nowrap`), CTA a Precios sin ensuciar URL, app web y chips visibles para Google Play e iPhone (Safari).
  - `ProblemSection.tsx`: bloque *Problema → Solución* antes de los spotlights.
  - `AppMockup.tsx`: marcos `phone` / `browser`, fallback visual y visor **lightbox clickeable** (cierra con `Esc`, `×` o clic fuera).
  - `ArchitectureStrip.tsx`, `FeatureSpotlights.tsx`, `ModulesGrid.tsx`, `PricingSection.tsx` (tarjeta Pro limpia sin botón duplicado), `FinalCta.tsx`, `LegalPage.tsx`.
  - `FaqSection.tsx`: acordeón controlado; soporta pasos numerados (`steps`) y resaltado de URL (`highlightUrl`).
  - `Footer.tsx`: logo Argo, enlace clickeable en logo Ealo, enlaces legales y correo de soporte según idioma.
- `public/`:
  - `argo_icon.png`, `argo_logo_512.png`, `ealo_interactive_white.png`, `og-share.png` (1200×630 sobre fondo `#121212`)
  - `screenshots/`: `hero-accounts.png`, `investments-brokers.png`, `budgets-goals.png`, `transactions-multicurrency.png`
- `hotmart-package/` *(excluido en `.gitignore`)*:
  - `Manual-de-Instrucciones-y-Autoria-Argo-Pro.pdf` (con URLs finales, correos por idioma, 8 módulos, 4 capturas reales y enlace directo a Google Play Store)
  - `Abrir-Argo-Web.html` (redirección a `https://web.argoapp.app`)
  - `Argo-Pro-Manual-y-Acceso.zip`

---

## 4. Configuración de Hotmart

- **Producto:** `Argo Pro — Licencia Perpetua (Finanzas e Inversiones)` (ID `9049692`)
- **HotLink Página de Ventas:** `https://go.hotmart.com/L108626040K`
- **Link de Pago / Checkout:** `https://pay.hotmart.com/L108626040K`
- **Facturación / Soporte:** `soporte@argoapp.app` / `support@argoapp.app`, descriptor de factura `ARGO PRO`.
- **Activación para el cliente:**
  - Automática si compra con el mismo correo de su cuenta en Argo (requiere Webhook `PURCHASE_APPROVED` conectado al backend de `web.argoapp.app`).
  - Manual canjeando el código de transacción (`HP...`) en *Ajustes → Canjear código*.

---

## 5. Bitácora de Cambios

### Sesión 2026-11-26
1. Diagnóstico de `F5` / `ptyHost` en Windows, creación de `.gitignore` y ajuste de `.vscode/tasks.json`.
2. Carga y verificación de logos y capturas reales en `public/`.
3. Ampliación del Hero, eliminación de referencias a `SQLite`, visor lightbox en `AppMockup.tsx` y copy multimoneda para todas las divisas.
4. Precio ajustado a `9.99 USD`, subtítulo oficial `PATRIMONIO Y FINANZAS`, enlace de Google Play, guía interactiva de iPhone (PWA en Safari), versión completa en inglés + selector `ES / EN`.
5. Despliegue en Cloudflare Pages con variables `VITE_*`, logo de Ealo ampliado/enlazado a `ealo.pages.dev`, primer paquete de Hotmart y checkout `https://pay.hotmart.com/L108626040K`.

### Sesión 2026-11-28
1. **Auditoría y mejoras de conversión:** se revisó la propuesta de optimización y se aplicaron solo las mejoras reales (sin alterar los límites reales del Plan Gratis ni eliminar ES/EN, Google Play o guía iPhone):
   - Nueva sección `ProblemSection.tsx` (*Problema → Solución*).
   - Copy de Hero y Cierre orientado a beneficios.
   - Limpieza de la tarjeta **Argo Pro** en `PricingSection.tsx` (eliminado el botón verde duplicado).
   - 3 nuevas preguntas en el FAQ (actualizaciones incluidas, sin conocimientos financieros previos, cambio de dispositivo).
2. **Tipografía y jerarquía en el Hero:**
   - Agregada `Instrument Serif` en `index.html` y `.font-editorial` en `index.css`.
   - `patrimonio e inversiones` en verde esmeralda y `un solo lugar.` en cursiva blanca con `whitespace-nowrap`.
   - Enlaces de Google Play y guía iPhone convertidos en chips visibles bajo la nota de pago.
3. **Dominios propios, correos y URLs limpias:**
   - Configurados `argoapp.app` (landing), `web.argoapp.app` (app web), `soporte@argoapp.app` (ES) y `support@argoapp.app` (EN).
   - Agregado `normalizeUrl()` en `src/config.ts` para evitar rutas relativas si falta `https://`.
   - Eliminado el `#precios` persistente de la URL al pulsar botones de scroll en `Hero.tsx`, `ProblemSection.tsx` y `App.tsx`.
4. **Preview social (WhatsApp / OG):**
   - Creada `public/og-share.png` (1200×630 oscura) para evitar el fondo blanco detrás del logo transparente en WhatsApp y redes sociales.
5. **Actualización del paquete Hotmart:**
   - Regenerados `Manual-de-Instrucciones-y-Autoria-Argo-Pro.pdf`, `Abrir-Argo-Web.html` (`https://web.argoapp.app`) y `Argo-Pro-Manual-y-Acceso.zip` con las 4 capturas, los 8 módulos, enlaces reales y enlace directo a Google Play Store.
