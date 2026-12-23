import { config, getFormattedProPrice, getWebAppDomain } from '../config';
import type { Translations } from './types';

const formattedPrice = getFormattedProPrice();
const webAppDomain = getWebAppDomain();
const showFreePlan = config.features.showFreePlan;

export const es: Translations = {
  nav: {
    brandSubtitle: 'Patrimonio y Finanzas',
    features: 'Funciones',
    pricing: showFreePlan ? 'Gratis vs. Pro' : 'Precio',
    faq: 'Preguntas frecuentes',
    openArgo: 'Abrir Argo',
    getPro: 'Obtener Argo Pro',
    menuLabel: 'Abrir menú de navegación',
  },
  hero: {
    badge: 'ARGO: Patrimonio y Finanzas · Web, Android e iPhone',
    titleStart: 'Toma el control de tus finanzas, ',
    titleHighlight: 'patrimonio e inversiones',
    titleEnd: ' en ',
    titleItalic: 'un solo lugar.',
    subtitle:
      'Deja de depender de hojas de cálculo y apps separadas. Organiza cuentas, controla gastos en cualquier moneda y sigue tu portafolio multi-broker incluso sin internet.',
    primaryCta: `Obtener Argo Pro — ${formattedPrice}`,
    primarySubnote: 'Pago único · Licencia perpetua · Actualizaciones incluidas · Sin mensualidades',
    secondaryCta: 'Abrir Argo',
    androidCta: 'Disponible en Google Play',
    iosCta: '¿Usas iPhone? Instálala desde Safari',
    trustPoints: [
      'Funciona 100% sin internet y sincroniza al reconectar',
      'Sincroniza Web y Android con la misma cuenta',
      `Garantía de ${config.pricing.guaranteeDays} días respaldada por Hotmart`,
    ],
  },
  architecture: {
    items: [
      {
        badge: 'Sincronización',
        title: 'Tu dinero siempre al día',
        description:
          'Tus movimientos, presupuestos y saldos cargan al instante incluso sin conexión. Cuando vuelves a estar en línea, todo se sincroniza automáticamente.',
      },
      {
        badge: 'Multiplataforma',
        title: 'Web, Android e iPhone conectados',
        description:
          `Usa Argo desde el navegador en ${webAppDomain}, en tu celular Android o instálala como Web App en iPhone con una sola cuenta siempre sincronizada.`,
      },
      {
        badge: 'Propiedad de Datos',
        title: 'Reportes PDF y respaldo CSV',
        description:
          'Tu información financiera es tuya. Genera extractos contables limpios en PDF o exporta respaldos completos en CSV cuando lo necesites.',
      },
    ],
  },
  problem: {
    eyebrow: 'El problema',
    title: '¿Tienes tu dinero repartido entre bancos, Excel, brokers y notas?',
    description:
      'Una cuenta en un banco, inversiones en distintos brokers, gastos en hojas de cálculo y deudas en la cabeza. Tener el panorama claro se vuelve difícil cuando todo está separado.',
    painPoints: [
      '¿Sabes cuánto vale realmente tu patrimonio neto hoy?',
      '¿Tienes organizadas todas tus inversiones, dividendos y comisiones?',
      '¿Controlas tus presupuestos antes de pasarte del límite del mes?',
      '¿Puedes consultar tu información financiera sin abrir cuatro herramientas distintas?',
    ],
    solutionTag: 'La solución',
    solutionTitle: 'Conoce ARGO: tu centro de control financiero',
    solutionDescription:
      'ARGO reúne tus cuentas líquidas, presupuestos, deudas, patrimonio e inversiones en una sola plataforma rápida, oscura y sincronizada para que tomes decisiones con claridad.',
    solutionHighlight: 'Más organización. Más control. Mejores decisiones.',
    solutionCta: 'Comenzar con Argo',
  },
  livePreview: {
    eyebrow: 'Visualización interactiva',
    title: 'Así cobran vida tus finanzas en tiempo real',
    subtitle:
      'Cambia el período para ver cómo se actualizan tu distribución patrimonial, tus presupuestos y la evolución de tu portafolio.',
    periods: ['1M', '6M', '1A'],
    donutTitle: 'Patrimonio neto',
    donutBadge: 'En vivo',
    donutLabels: ['Inversiones', 'Liquidez', 'Bienes'],
    barsTitle: 'Presupuestos y metas',
    barsBadge: 'Mensual',
    barLabels: ['Vivienda', 'Alimentación', 'Meta Viaje', 'Inversión mensual'],
    portfolioTitle: 'Portafolio multi-broker',
    portfolioReturnLabel: 'Datos de ejemplo interactivos · Pasa el cursor sobre cada barra',
    portfolioDividendsLabel: 'Dividendos',
    note: 'Vista interactiva de demostración con cifras ficticias. Tus gráficos reales se calculan automáticamente con tus movimientos.',
  },
  spotlights: {
    eyebrow: 'Argo en acción',
    title: 'Diseñado para el control real de tu dinero',
    subtitle:
      'Desde el registro diario en segundos hasta la visión completa de tu patrimonio neto y tus inversiones en múltiples brokers.',
    items: [
      {
        id: 'investments',
        tag: 'Portafolio e Inversiones',
        title: 'Todos tus brokers, acciones, ETFs y cripto en un tablero',
        description:
          'Lleva tus inversiones al siguiente nivel sin hojas de cálculo frágiles. Sigue acciones, ETFs y criptomonedas con rendimiento en el tiempo, distribución por activo, dividendos y comisiones.',
        bullets: [
          'Soporte para múltiples brokers y clases de activos (acciones, ETFs y criptomonedas)',
          'Curva de rendimiento en el tiempo y distribución clara por tipo y activo',
          'Seguimiento de dividendos recibidos, comisiones pagadas y costo promedio',
        ],
        frame: 'browser',
      },
      {
        id: 'budgets',
        tag: 'Presupuestos, Metas y Patrimonio',
        title: 'Presupuestos en tiempo real, préstamos y metas que crecen contigo',
        description:
          'Controla tus presupuestos mensuales con indicadores visuales para mantener tus gastos bajo control, organiza préstamos con amigos, sigue tus metas de ahorro y visualiza el crecimiento real de tu patrimonio.',
        bullets: [
          'Indicadores de progreso en tiempo real antes de exceder tu límite mensual',
          'Préstamos con amigos y metas de ahorro con aporte acumulado y porcentaje',
          'Seguimiento de bienes, capital pagado y crecimiento real de tu patrimonio',
        ],
        frame: 'browser',
      },
      {
        id: 'transactions',
        tag: 'Historial Inteligente y Multimoneda',
        title: 'Cada movimiento al instante con filtros, resumen y cualquier moneda',
        description:
          'En el historial encuentras cada transacción con filtros inteligentes, resumen del período y detalle instantáneo. Opera en todas las divisas y criptomonedas con Modo Vacaciones por etiqueta.',
        bullets: [
          'Filtros inteligentes, resumen del período y edición instantánea en un clic',
          'Tasas en vivo para todas las divisas y criptomonedas sin conversiones manuales',
          'Modo Vacaciones aislado por etiqueta de viaje sin alterar tu moneda base diaria',
        ],
        frame: 'browser',
      },
    ],
  },
  modules: {
    eyebrow: '8 módulos integrados',
    title: 'Todo lo que necesitas para dominar tu patrimonio',
    subtitle:
      'Cada módulo de Argo trabaja conectado entre sí dentro de una interfaz oscura, limpia y sin distracciones.',
    items: [
      {
        id: 'accounts',
        title: 'Cuentas Líquidas y Transacciones',
        description:
          'Administra efectivo, bancos, tarjetas de crédito y billeteras digitales con registro diario rápido y sin límites.',
      },
      {
        id: 'multicurrency',
        title: 'Multimoneda en Vivo',
        description:
          'Soporte para todas las divisas y criptomonedas con tasas de cambio automáticas actualizadas.',
        ...(showFreePlan ? { tag: 'Pro' } : {}),
      },
      {
        id: 'investments',
        title: 'Portafolio de Inversiones y Brokers',
        description:
          'Múltiples brokers, acciones, ETFs y criptomonedas con compras/ventas, dividendos, comisiones y gráficos de rentabilidad.',
      },
      {
        id: 'budgets',
        title: 'Presupuestos y Metas de Ahorro',
        description:
          'Control mensual por categorías con alertas visuales y alcancías de ahorro enfocadas en tus objetivos.',
      },
      {
        id: 'debts',
        title: 'Deudas y Préstamos',
        description:
          'Seguimiento ordenado de dinero prestado o por pagar a amigos, familiares o entidades financieras.',
      },
      {
        id: 'networth',
        title: 'Patrimonio Neto y Créditos',
        description:
          'Registra bienes (inmuebles, vehículos), pasivos y utiliza el simulador de cuotas e intereses.',
      },
      {
        id: 'vacation',
        title: 'Modo Vacaciones',
        description:
          'Registra gastos de viaje en otra divisa agrupados por etiqueta sin alterar tus reportes en moneda base.',
        ...(showFreePlan ? { tag: 'Pro' } : {}),
      },
      {
        id: 'reports',
        title: 'Reportes Contables PDF y CSV',
        description:
          'Exporta extractos listos para imprimir o compartir en PDF y genera respaldos completos en CSV.',
        ...(showFreePlan ? { tag: 'Pro' } : {}),
      },
    ],
  },
  pricing: {
    eyebrow: showFreePlan ? 'Planes transparentes' : 'Licencia perpetua',
    title: showFreePlan
      ? 'Empieza gratis o desbloquea Argo Pro de por vida'
      : 'Desbloquea Argo Pro de por vida',
    subtitle: showFreePlan
      ? 'Prueba la experiencia completa gratis en la web y pasa a Licencia Perpetua con un único pago, sin suscripciones mensuales obligatorias.'
      : 'Accede a toda la plataforma con Licencia Perpetua mediante un único pago, sin suscripciones mensuales.',
    freePlan: {
      name: 'Plan Gratis',
      badge: 'Sin tarjeta de crédito',
      price: '$0',
      period: 'Para siempre',
      description: 'Ideal para probar el flujo offline-first de Argo y organizar tus primeras cuentas.',
      cta: 'Abrir Argo Gratis',
      features: [
        'Transacciones diarias ilimitadas',
        'Hasta 3 cuentas líquidas en moneda base',
        'Hasta 3 presupuestos mensuales',
        '1 meta de ahorro (alcancía)',
        'Hasta 2 deudas o préstamos',
        '1 bien en patrimonio neto',
        '1 broker con 1 activo de inversión de prueba',
      ],
    },
    proPlan: {
      name: 'Argo Pro — Licencia Perpetua',
      badge: 'Pago Único · Acceso Vitalicio',
      price: formattedPrice,
      period: 'Pago único (sin mensualidades en Web)',
      highlightPill: 'Sin suscripciones · Actualizaciones incluidas',
      description:
        'Desbloquea toda la potencia de Argo en Web, Android e iPhone con la misma cuenta y para siempre.',
      cta: `Obtener Argo Pro — ${formattedPrice}`,
      ctaNote: `Pago único de ${formattedPrice} procesado de forma segura por Hotmart.`,
      features: [
        'Cuentas líquidas, presupuestos y metas ilimitadas',
        'Brokers, acciones, ETFs y criptoactivos ilimitados',
        'Deudas, préstamos y bienes en patrimonio ilimitados',
        'Multimoneda en vivo (todas las divisas y criptomonedas)',
        'Registro de dividendos, comisiones y gráficos avanzados',
        'Modo Vacaciones por etiqueta y divisa de viaje',
        'Exportación de extractos en PDF y respaldo completo CSV',
        'Acceso vitalicio en Web y Android con actualizaciones incluidas',
      ],
    },
    activation: {
      title: 'Activación instantánea tras tu compra',
      sameEmailTitle: 'Mismo correo de tu cuenta Argo',
      sameEmailDesc:
        'Si pagas en Hotmart con el mismo correo que usas en Argo, tu licencia Pro se activa automáticamente al iniciar sesión.',
      otherEmailTitle: '¿Compraste con otro correo?',
      otherEmailDesc:
        'Ingresa tu código de transacción de Hotmart (formato HP...) en Ajustes → Canjear código dentro de Argo y listo.',
    },
    guarantee: {
      title: `Garantía de ${config.pricing.guaranteeDays} días`,
      statement: `Garantía incondicional de satisfacción de ${config.pricing.guaranteeDays} días respaldada por Hotmart.`,
      description:
        'Prueba Argo Pro sin riesgo. Si durante los primeros 7 días sientes que no es para ti, solicitas el reembolso directo desde Hotmart y recuperas el 100% de tu dinero sin preguntas.',
    },
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Resolvemos tus dudas antes de empezar',
    subtitle:
      'Todo lo que necesitas saber sobre la licencia perpetua de Argo, la sincronización entre dispositivos y la garantía de Hotmart.',
    items: [
      {
        question: '¿Es un pago único o mensual?',
        answer: `Argo Pro se adquiere mediante un pago único de ${formattedPrice} en esta página a través de Hotmart. Obtienes una licencia perpetua de por vida sin mensualidades ni cobros recurrentes en la versión Web (y sincronizada con tu misma cuenta en Android).`,
      },
      {
        question: '¿Funciona en Android, iPhone y Web?',
        answer:
          `Sí. Puedes usar Argo directamente en el navegador desde ${webAppDomain} (Windows, Mac, Linux, iOS o Android) y también en la app nativa de Android en Google Play. Al iniciar sesión con la misma cuenta, tu licencia Pro y tus datos sincronizan entre todas tus plataformas.`,
      },
      {
        id: 'ios-install',
        question: '¿Cómo instalo Argo en iPhone (iOS)?',
        answer:
          'Puedes instalar Argo en tu iPhone como Web App sin pasar por App Store siguiendo estos 3 pasos:',
        steps: [
          {
            before: 'Abre ',
            highlightUrl: webAppDomain,
            after: ' en Safari.',
          },
          {
            after: 'Toca el botón Compartir (cuadrado con flecha hacia arriba).',
          },
          {
            after: 'Selecciona "Agregar a pantalla de inicio".',
          },
        ],
        note: 'Quedará con su icono en tu pantalla y se abrirá a pantalla completa sincronizada con tu cuenta.',
      },
      {
        question: '¿Cómo recibo mi acceso tras pagar?',
        answer:
          'La activación es inmediata. Si realizas el pago en Hotmart con el mismo correo de tu cuenta en Argo, el plan Pro se activa automáticamente al iniciar sesión. Si usaste un correo distinto, recibirás un código de transacción (HP...) que puedes canjear al instante en Ajustes → Canjear código.',
      },
      {
        question: '¿Mis datos están seguros offline y en la nube?',
        answer:
          'Sí. Tus registros se guardan primero en tu dispositivo para funcionar sin internet y con respuesta instantánea. Cuando tienes conexión, se sincronizan de forma segura en la nube para respaldar tu cuenta entre Web y Android.',
      },
      {
        question: '¿Cómo funciona la garantía de 7 días?',
        answer: `Tu compra cuenta con una garantía incondicional de satisfacción de ${config.pricing.guaranteeDays} días respaldada directamente por Hotmart. Si por cualquier motivo Argo Pro no cumple tus expectativas dentro de ese plazo, puedes solicitar el reembolso completo desde la plataforma de Hotmart o escribiéndonos a ${config.support.emailEs}.`,
      },
      {
        question: '¿Las actualizaciones están incluidas en la licencia perpetua?',
        answer:
          'Sí. Tu licencia perpetua de Argo Pro incluye las actualizaciones de la plataforma contempladas dentro del producto sin pagos adicionales ni renovaciones mensuales.',
      },
      {
        question: '¿Necesito conocimientos financieros para usar Argo?',
        answer:
          'No. Argo está diseñado para cualquier persona que quiera ordenar su dinero: empiezas registrando tus cuentas y gastos diarios en segundos y puedes ir activando presupuestos, metas o portafolio de inversiones a tu ritmo.',
      },
      {
        question: '¿Qué pasa si cambio de celular o computador?',
        answer:
          'No pierdes tu información ni tu licencia. Al iniciar sesión con tu misma cuenta en el nuevo dispositivo (Web, Android o iPhone), tus registros sincronizados y tu plan Argo Pro se restauran automáticamente.',
      },
    ],
  },
  finalCta: {
    badge: `Licencia Perpetua · Garantía de ${config.pricing.guaranteeDays} días`,
    title: 'Deja de administrar tus finanzas por separado. Toma el control hoy.',
    subtitle: showFreePlan
      ? 'Empieza gratis en segundos o asegura tu acceso vitalicio a Argo Pro por un único pago y sin mensualidades.'
      : 'Asegura tu acceso vitalicio a Argo Pro por un único pago, con actualizaciones incluidas y sin mensualidades.',
    primaryCta: `Obtener Argo Pro — ${formattedPrice}`,
    secondaryCta: 'Abrir Argo',
    note: `Pago único de ${formattedPrice} · Activación inmediata · Respaldado por Hotmart`,
  },
  footer: {
    description:
      'ARGO: Patrimonio y Finanzas. Aplicación de finanzas personales, patrimonio neto y portafolio de inversiones offline-first para Web y Android.',
    productTitle: 'Plataforma',
    legalTitle: 'Legal',
    supportTitle: 'Soporte directo',
    openWebApp: 'Abrir Argo Web',
    googlePlay: 'Descargar en Google Play',
    terms: 'Términos y Condiciones',
    privacy: 'Política de Privacidad',
    supportLabel: 'Correo de soporte',
    supportEmail: config.support.emailEs,
    developedBy: 'Desarrollado por',
    hotmartNote: `Pagos procesados de forma segura por Hotmart con garantía incondicional de ${config.pricing.guaranteeDays} días.`,
    copyright: `© ${config.brand.year} ${config.brand.studioName}. Todos los derechos reservados.`,
  },
  legal: {
    backHome: 'Volver a la página principal',
    lastUpdated: 'Última actualización: noviembre de 2026',
    terms: {
      title: 'Términos y Condiciones de Uso',
      sections: [
        {
          heading: '1. Identificación del titular',
          body: [
            `${config.brand.appFullName} ("Argo") es un software desarrollado y operado por ${config.brand.studioName}. Para cualquier consulta comercial, técnica o de soporte puedes escribir a ${config.support.emailEs}.`,
          ],
        },
        {
          heading: '2. Naturaleza del servicio',
          body: [
            'Argo es una herramienta digital de registro, organización y análisis de finanzas personales, patrimonio neto, presupuestos, deudas y seguimiento informativo de portafolios de inversión.',
            'Argo no es una entidad financiera, asesor de inversiones certificado, corredor de bolsa ni custodio de fondos. La información mostrada tiene fines exclusivamente informativos y de gestión personal.',
          ],
        },
        {
          heading: showFreePlan
            ? '3. Plan Gratis y Licencia Perpetua Argo Pro'
            : '3. Licencia Perpetua Argo Pro',
          body: [
            ...(showFreePlan
              ? [
                  'El Plan Gratis permite utilizar funciones esenciales de Argo con límites en el número de cuentas, presupuestos, metas, deudas, bienes y activos de prueba.',
                ]
              : []),
            `Argo Pro se comercializa en esta web mediante un pago único de ${formattedPrice} procesado por Hotmart. Esta compra otorga una licencia perpetua personal e intransferible para utilizar las funciones Pro en la aplicación Web (${config.urls.webApp}) y en la aplicación Android vinculadas a la misma cuenta de usuario.`,
          ],
        },
        {
          heading: '4. Activación de la licencia y uso aceptable',
          body: [
            'La activación se realiza de forma automática cuando el correo utilizado en Hotmart coincide con el correo registrado en Argo, o manualmente mediante el código de transacción (HP...) en Ajustes → Canjear código.',
            'Queda prohibida la reventa, cesión comercial, ingeniería inversa o compartición masiva de una misma licencia individual entre múltiples usuarios.',
          ],
        },
        {
          heading: '5. Garantía y política de reembolsos',
          body: [
            `Todas las compras de Argo Pro realizadas a través de Hotmart cuentan con una garantía incondicional de satisfacción de ${config.pricing.guaranteeDays} días calendario contados a partir de la confirmación del pago.`,
            'Durante ese periodo puedes solicitar la devolución íntegra del importe directamente desde el portal de Hotmart o contactando a nuestro correo de soporte.',
          ],
        },
        {
          heading: '6. Disponibilidad y soporte',
          body: [
            `${config.brand.studioName} realiza esfuerzos continuos para mantener la disponibilidad de la sincronización en la nube y las actualizaciones de seguridad. Gracias a que los datos se guardan localmente en el dispositivo, el usuario conserva acceso operativo a sus registros incluso sin conexión.`,
          ],
        },
      ],
    },
    privacy: {
      title: 'Política de Privacidad',
      sections: [
        {
          heading: '1. Responsable del tratamiento',
          body: [
            `${config.brand.studioName}, creador de ${config.brand.appFullName}, respeta la privacidad financiera de sus usuarios. Para ejercer derechos de acceso, rectificación o eliminación de datos, contáctanos en ${config.support.emailEs}.`,
          ],
        },
        {
          heading: '2. Datos que recopilamos y sincronización',
          body: [
            'Argo almacena tus transacciones, cuentas, presupuestos, metas, deudas, patrimonio e inversiones localmente en tu dispositivo para garantizar rapidez y funcionamiento sin internet.',
            'Cuando utilizas una cuenta con sincronización en la nube, almacenamos los datos estrictamente necesarios (correo de autenticación y tus registros financieros sincronizados) para mantener tu información disponible entre Web y Android.',
          ],
        },
        {
          heading: '3. Uso de la información y pagos',
          body: [
            'No vendemos, alquilamos ni compartimos tu información financiera personal con terceros con fines publicitarios.',
            'Los pagos de Argo Pro se procesan íntegramente a través de Hotmart. Nosotros no almacenamos números completos de tarjeta de crédito ni credenciales bancarias; únicamente recibimos la confirmación de transacción y el correo/código necesario para activar tu licencia.',
          ],
        },
        {
          heading: '4. Exportación, respaldo y eliminación de datos',
          body: [
            'Puedes exportar tus movimientos y reportes en formatos PDF y CSV en cualquier momento desde la aplicación.',
            `Si deseas eliminar tu cuenta y los registros sincronizados en la nube, puedes solicitarlo escribiendo desde tu correo registrado a ${config.support.emailEs}.`,
          ],
        },
        {
          heading: '5. Cambios en esta política',
          body: [
            'Cualquier actualización relevante de esta Política de Privacidad se publicará en esta misma página indicando la fecha de última actualización.',
          ],
        },
      ],
    },
  },
};
