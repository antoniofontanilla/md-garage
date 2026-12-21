export const BUSINESS_INFO = {
  brand: 'MD',
  fullName: 'MD — Escáner y Diagnóstico Automotriz',
  subtitle: 'Mecánica y Diagnóstico Automotriz',
  slogan: 'Tu pasión, nuestro compromiso',
  phoneDisplay: '+56 9 6866 4973',
  phoneRaw: '56968664973',
  whatsappBaseUrl: 'https://wa.me/56968664973',
  logoPath: '/logo.png',
  reprogrammingNotice: 'Reprogramación se cotiza y cobra por separado.',
};

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Precios Escáner', href: '#precios' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo Trabajamos', href: '#como-trabajamos' },
  { label: 'Agendar', href: '#agendar' },
];

export const HERO_TRUST_BADGES = [
  {
    id: 'precision',
    title: 'Diagnóstico Preciso',
    description: 'Lectura real de códigos y datos en vivo',
  },
  {
    id: 'direct',
    title: 'Atención Directa',
    description: 'Respuesta rápida vía WhatsApp',
  },
  {
    id: 'transparent',
    title: 'Precios Transparentes',
    description: 'Tarifas claras sin cobros ocultos',
  },
];

export const SCANNER_PRICES = [
  {
    id: 'auto',
    vehicleType: 'AUTOS',
    singularLabel: 'Auto',
    priceFormatted: '$20.000',
    priceValue: 20000,
    subtitle: 'Sedán, Hatchback, Citycar y Coupe',
    iconKey: 'car',
    badge: 'Más solicitado',
  },
  {
    id: 'camioneta',
    vehicleType: 'CAMIONETAS',
    singularLabel: 'Camioneta',
    priceFormatted: '$25.000',
    priceValue: 25000,
    subtitle: 'Pick-up, 4x4, SUV y utilitarios medianos',
    iconKey: 'pickup',
    badge: null,
  },
  {
    id: 'furgoneta',
    vehicleType: 'FURGONETAS',
    singularLabel: 'Furgoneta',
    priceFormatted: '$30.000',
    priceValue: 30000,
    subtitle: 'Furgones de carga, pasajeros y flota comercial',
    iconKey: 'van',
    badge: null,
  },
];

export const SERVICES_LIST = [
  {
    id: 'scanner-obd2',
    title: 'Escáner Automotriz Multimarca (OBD2)',
    tag: 'Diagnóstico Computarizado',
    description:
      'Lectura e interpretación profesional de códigos de falla en motor (Check Engine), frenos ABS, Airbag, transmisión y sensores electrónicos.',
    highlights: [
      'Check Engine, ABS y Airbag',
      'Borrado de códigos tras revisión',
      'Cobertura multimarca OBD2',
    ],
    icon: 'scan',
  },
  {
    id: 'live-diagnostics',
    title: 'Diagnóstico Electrónico en Tiempo Real',
    tag: 'Telemetría y Sensores',
    description:
      'Revisión de parámetros en vivo del motor, inyección, presión, temperatura y sensores para detectar fallas ocultas antes de gastar de más en repuestos.',
    highlights: [
      'Lectura de datos en vivo (Live Data)',
      'Detección de fallas intermitentes',
      'Evita cambios innecesarios de piezas',
    ],
    icon: 'activity',
  },
  {
    id: 'reprogramming',
    title: 'Reprogramación Automotriz',
    tag: 'Cotización aparte',
    description:
      'Servicio especializado en unidad de control electrónica (ECU) y módulos del vehículo, evaluado de forma personalizada según marca, modelo y requerimiento.',
    highlights: [
      'Evaluación técnica por vehículo',
      'Trabajo especializado en ECU y módulos',
      'Se cotiza y cobra por separado',
    ],
    icon: 'cpu',
    isSeparateQuote: true,
  },
  {
    id: 'trusted-mechanics',
    title: 'Asesoría y Mecánica Confiable',
    tag: 'Criterio Técnico Claro',
    description:
      'Te explicamos en palabras simples qué ocurre con tu vehículo, qué fallas son prioritarias y cuál es la mejor solución mecánica para volver a rodar seguro.',
    highlights: [
      'Explicación clara sin tecnicismos confusos',
      'Recomendación honesta de reparación',
      'Acompañamiento directo de principio a fin',
    ],
    icon: 'wrench',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Escríbenos por WhatsApp',
    description:
      'Indícanos el tipo de vehículo (auto, camioneta o furgoneta), marca/modelo y el síntoma o testigo encendido.',
  },
  {
    number: '02',
    title: 'Escaneo y Diagnóstico Preciso',
    description:
      'Conectamos el equipo de diagnóstico vehicular computarizado para revisar códigos de falla y parámetros en tiempo real.',
  },
  {
    number: '03',
    title: 'Informe Claro y Solución',
    description:
      'Recibes el diagnóstico explicado con total transparencia y la recomendación más conveniente para tu vehículo.',
  },
];

export const BOOKING_VEHICLE_OPTIONS = [
  { value: 'Auto - $20.000', label: 'Auto — $20.000', short: 'Auto', price: '$20.000' },
  { value: 'Camioneta - $25.000', label: 'Camioneta — $25.000', short: 'Camioneta', price: '$25.000' },
  { value: 'Furgoneta - $30.000', label: 'Furgoneta — $30.000', short: 'Furgoneta', price: '$30.000' },
];

export const BOOKING_SERVICE_OPTIONS = [
  'Escáner Automotriz',
  'Cotizar Reprogramación',
  'Consulta Mecánica General',
];

export const STOCK_IMAGES = {
  // Motor oscuro / mecánica automotriz en alta resolución (Unsplash)
  heroEngine:
    'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1920&q=80',
  diagnosticsDetail:
    'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1400&q=80',
  garageDark:
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80',
};
