import React from 'react';
import { motion } from 'framer-motion';
import {
  ChevronDown,
  ShieldCheck,
  Gauge,
  MessageSquareText,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  HERO_TRUST_BADGES,
  STOCK_IMAGES,
} from '../data/businessData';
import { getGeneralScannerWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './VehicleIcons';

const TRUST_ICONS = {
  precision: Gauge,
  direct: MessageSquareText,
  transparent: ShieldCheck,
};

export default function Hero() {
  const whatsappUrl = getGeneralScannerWhatsAppUrl();

  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden bg-carbon"
    >
      {/* Imagen de fondo automotriz oscura con overlays de alto contraste */}
      <div className="absolute inset-0 z-0">
        <img
          src={STOCK_IMAGES.heroEngine}
          alt="Motor y diagnóstico automotriz profesional"
          className="w-full h-full object-cover object-center opacity-30 scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090D] via-[#08090D]/90 to-[#0D1624]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-[#08090D]/70" />
        <div className="absolute inset-0 bg-carbon-grid opacity-60" />
      </div>

      {/* Auras sutiles rojo racing */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-racing-red/15 blur-[120px] z-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-racing-red/12 blur-[140px] z-0"
        aria-hidden="true"
      />

      {/* Líneas diagonales deportivas inspiradas en el flyer oficial */}
      <div className="pointer-events-none absolute top-16 -left-10 z-0 opacity-90" aria-hidden="true">
        <div className="w-56 h-2.5 bg-racing-red -rotate-45 origin-left shadow-red-glow" />
        <div className="w-40 h-1 bg-white/15 -rotate-45 origin-left mt-3 ml-5" />
      </div>
      <div className="pointer-events-none absolute bottom-10 -right-12 z-0 opacity-85 hidden sm:block" aria-hidden="true">
        <div className="w-64 h-2 bg-racing-red -rotate-45 origin-right shadow-red-glow" />
        <div className="w-48 h-1 bg-navy-border -rotate-45 origin-right mt-3 mr-4" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna izquierda: copy principal y CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 text-left"
          >
            {/* Badge técnico superior */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-navy-surface/90 border border-racing-red/50 shadow-red-glow mb-5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-racing-red opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-racing-red" />
              </span>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-smoke">
                Diagnóstico Vehicular Computarizado
              </span>
            </div>

            {/* Titular de alto impacto */}
            <h1 className="font-display font-black italic uppercase tracking-tight text-white leading-[0.95] text-5xl sm:text-6xl lg:text-[4.5rem]">
              ESCÁNER Y{' '}
              <span className="text-racing-red text-glow-red">DIAGNÓSTICO</span>
              <br />
              AUTOMOTRIZ PRECISO
            </h1>

            {/* Subtítulo claro */}
            <p className="mt-5 text-base sm:text-lg text-metallic max-w-2xl leading-relaxed">
              Detecta fallas reales en tu motor, sensores, ABS o Airbag con escáner
              computarizado multimarca. Evita gastos innecesarios con tarifas claras desde{' '}
              <span className="text-white font-semibold">$20.000</span> y atención directa por
              WhatsApp.
            </p>

            {/* Lema oficial con líneas rojas de velocidad */}
            <div className="mt-6 inline-flex items-center gap-3">
              <div className="flex flex-col gap-1">
                <span className="block w-8 h-[2px] bg-racing-red" />
                <span className="block w-5 h-[2px] bg-racing-red/60 ml-auto" />
              </div>
              <p className="font-display font-bold italic uppercase tracking-wider text-lg sm:text-xl text-white">
                “{BUSINESS_INFO.slogan}”
              </p>
              <div className="flex flex-col gap-1">
                <span className="block w-8 h-[2px] bg-racing-red" />
                <span className="block w-5 h-[2px] bg-racing-red/60" />
              </div>
            </div>

            {/* Doble CTA principal */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-gradient-to-r from-racing-red to-racing-crimson hover:from-[#F20A1E] hover:to-racing-red text-white font-display font-extrabold italic uppercase tracking-wider text-xl shadow-red-glow hover:shadow-red-glow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5 text-white shrink-0 transition-transform group-hover:scale-110" />
                <span>Agendar Escáner por WhatsApp</span>
              </a>

              <a
                href="#precios"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-navy-surface/90 hover:bg-navy-card border border-white/20 hover:border-racing-red/70 text-white font-display font-bold italic uppercase tracking-wider text-lg transition-all duration-200"
              >
                <span>Ver Lista de Precios</span>
                <ChevronDown className="w-5 h-5 text-racing-red" />
              </a>
            </div>

            {/* Mini indicadores de confianza */}
            <div className="mt-10 pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {HERO_TRUST_BADGES.map((badge) => {
                const Icon = TRUST_ICONS[badge.id] || ShieldCheck;
                return (
                  <div
                    key={badge.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-navy-surface/55 border border-white/8"
                  >
                    <div className="p-2 rounded-md bg-racing-red/15 border border-racing-red/35 text-racing-red shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-tight">
                        {badge.title}
                      </p>
                      <p className="text-xs text-metallic mt-0.5 leading-snug">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Columna derecha: Módulo visual de marca + panel OBD2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-navy-gradient border border-racing-red/45 p-6 sm:p-7 shadow-card-dark overflow-hidden">
              {/* Barra superior diagonal decorativa */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-racing-red via-racing-crimson to-transparent" />

              {/* Logo oficial circular MD destacado */}
              <div className="flex flex-col items-center text-center">
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-br from-racing-red via-white/30 to-navy-border shadow-red-glow-lg">
                  <img
                    src={BUSINESS_INFO.logoPath}
                    alt="Logo oficial MD — Tu pasión, nuestro compromiso"
                    className="w-full h-full rounded-full object-cover bg-[#EAEAEA]"
                  />
                </div>
                <span className="mt-4 inline-block px-3 py-1 rounded bg-racing-red/15 border border-racing-red/40 font-display font-bold italic uppercase tracking-widest text-xs text-racing-red">
                  Servicio Técnico Especializado
                </span>
              </div>

              {/* Simulación elegante de pantalla OBD2 inspirada en el flyer */}
              <div className="mt-6 rounded-xl bg-[#070B12] border border-navy-border p-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-racing-red" />
                    <span className="font-display font-bold uppercase tracking-wider text-sm text-white">
                      Sistema OBD2 Multimarca
                    </span>
                  </div>
                  <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    Activo
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  {[
                    'Check Engine / Motor',
                    'Frenos ABS & ESP',
                    'Módulo Airbag',
                    'Sensores en Vivo',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-md bg-navy-surface/70 border border-white/5 text-smoke"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-racing-red shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Resumen rápido de tarifas */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-metallic">
                      Escáner Automotriz
                    </p>
                    <p className="font-display font-extrabold italic text-2xl text-white leading-none mt-0.5">
                      Desde <span className="text-racing-red">$20.000</span>
                    </p>
                  </div>
                  <a
                    href="#precios"
                    className="px-4 py-2 rounded-md bg-racing-red hover:bg-racing-crimson text-white font-display font-bold italic uppercase tracking-wider text-sm transition-colors"
                  >
                    Ver Tarifas
                  </a>
                </div>
              </div>

              {/* Pie de tarjeta con WhatsApp directo */}
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-metallic">
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Atención directa:</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-bold hover:text-racing-red transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
