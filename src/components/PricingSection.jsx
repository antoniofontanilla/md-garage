import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ArrowRight, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, SCANNER_PRICES } from '../data/businessData';
import {
  getVehicleBookingWhatsAppUrl,
  getReprogrammingQuoteWhatsAppUrl,
  getGeneralScannerWhatsAppUrl,
} from '../utils/whatsapp';
import { VehicleIconByKey, WhatsAppIcon } from './VehicleIcons';

export default function PricingSection() {
  const reprogrammingUrl = getReprogrammingQuoteWhatsAppUrl();
  const directWhatsappUrl = getGeneralScannerWhatsAppUrl();

  return (
    <section
      id="precios"
      className="relative py-20 sm:py-24 bg-[#07080C] overflow-hidden border-t border-white/5"
    >
      {/* Fondo técnico y resplandor sutil rojo */}
      <div className="absolute inset-0 bg-carbon-grid opacity-40 pointer-events-none" />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[420px] rounded-full bg-racing-red/10 blur-[140px]"
        aria-hidden="true"
      />

      {/* Líneas diagonales de esquina tipo flyer */}
      <div
        className="pointer-events-none absolute top-10 -right-12 w-52 h-1.5 bg-racing-red -rotate-45 opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 -left-12 w-52 h-1.5 bg-racing-red -rotate-45 opacity-70"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado estilo flyer oficial: LISTA DE PRECIOS + cinta ESCÁNER AUTOMOTRIZ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-14"
        >
          {/* Barra superior oscura inclinada con acentos rojos laterales */}
          <div className="inline-flex items-center justify-center relative">
            <span
              className="hidden sm:block w-2.5 h-12 bg-racing-red -skew-x-12 mr-3 shadow-red-glow"
              aria-hidden="true"
            />
            <div className="px-6 sm:px-10 py-2.5 bg-gradient-to-r from-[#0B1220] via-[#111C30] to-[#0B1220] border-y border-racing-red/50 shadow-card-dark -skew-x-6">
              <h2 className="skew-x-6 font-display font-black italic uppercase tracking-wide text-4xl sm:text-5xl md:text-6xl text-white leading-none">
                LISTA DE PRECIOS
              </h2>
            </div>
            <span
              className="hidden sm:block w-2.5 h-12 bg-racing-red -skew-x-12 ml-3 shadow-red-glow"
              aria-hidden="true"
            />
          </div>

          {/* Cinta roja inferior: ESCÁNER AUTOMOTRIZ */}
          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="hidden xs:block w-10 sm:w-16 h-[2px] bg-gradient-to-r from-transparent to-racing-red" />
            <div className="clip-ribbon px-7 sm:px-10 py-1.5 bg-gradient-to-r from-racing-crimson via-racing-red to-racing-crimson shadow-red-glow">
              <p className="font-display font-extrabold italic uppercase tracking-[0.12em] text-lg sm:text-2xl text-white">
                ESCÁNER AUTOMOTRIZ
              </p>
            </div>
            <span className="hidden xs:block w-10 sm:w-16 h-[2px] bg-gradient-to-l from-transparent to-racing-red" />
          </div>

          <p className="mt-4 text-sm sm:text-base text-metallic max-w-xl mx-auto">
            Tarifas oficiales transparentes en pesos chilenos (CLP). Elige tu tipo de
            vehículo y agenda directo en segundos.
          </p>
        </motion.div>

        {/* 3 Tarjetas / Barras de Precios interactivas inspiradas en el flyer */}
        <div className="space-y-5">
          {SCANNER_PRICES.map((tier, index) => {
            const bookingUrl = getVehicleBookingWhatsAppUrl(
              tier.singularLabel,
              tier.priceFormatted
            );

            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -3 }}
                className="group relative rounded-xl p-[1.5px] bg-gradient-to-r from-racing-red/80 via-racing-red/40 to-racing-red shadow-card-dark hover:shadow-red-glow-lg transition-all duration-300"
              >
                <div className="relative rounded-[10.5px] bg-gradient-to-r from-[#0B1320] via-[#101B2E] to-[#0B1220] overflow-hidden">
                  {/* Brillo sutil en hover */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-racing-red/10 via-transparent to-racing-red/15 transition-opacity duration-300"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex flex-col md:flex-row md:items-stretch justify-between">
                    {/* Izquierda: Ícono vehículo + divisor inclinado rojo + Nombre categoría */}
                    <div className="flex items-center gap-4 sm:gap-5 px-5 sm:px-7 py-5 flex-1">
                      <div className="w-16 sm:w-20 flex items-center justify-center text-white shrink-0 transition-transform duration-300 group-hover:scale-105">
                        <VehicleIconByKey
                          iconKey={tier.iconKey}
                          className="w-14 sm:w-16 h-10 text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]"
                        />
                      </div>

                      {/* Separador diagonal rojo del flyer */}
                      <div
                        className="h-11 w-[2.5px] bg-racing-red -skew-x-12 shrink-0 shadow-red-glow"
                        aria-hidden="true"
                      />

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display font-black italic uppercase tracking-wide text-3xl sm:text-4xl text-white leading-none">
                            {tier.vehicleType}
                          </h3>
                          {tier.badge && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-racing-red/20 border border-racing-red/50 text-[11px] font-semibold uppercase tracking-wider text-smoke">
                              <Sparkles className="w-3 h-3 text-racing-red" />
                              {tier.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-metallic mt-1">
                          {tier.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Derecha: Cuña diagonal roja con el precio + Botón Agendar ahora */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center md:w-auto border-t md:border-t-0 border-white/10">
                      {/* Bloque precio con corte diagonal rojo tipo flyer */}
                      <div className="relative flex items-center justify-between sm:justify-center px-6 sm:px-9 md:pl-12 md:pr-8 py-4 md:py-5 bg-gradient-to-br from-[#E20618] via-racing-red to-[#9E0616] md:min-w-[215px] md:[clip-path:polygon(24px_0%,100%_0%,100%_100%,0%_100%)]">
                        <span className="sm:hidden text-xs font-semibold uppercase tracking-widest text-white/85">
                          Valor Escáner
                        </span>
                        <span className="font-display font-black italic tracking-tight text-4xl sm:text-5xl text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
                          {tier.priceFormatted}
                        </span>
                      </div>

                      {/* Botón Agendar ahora */}
                      <div className="flex items-center justify-center p-3.5 sm:p-4 md:px-5 bg-[#0A0F1A]">
                        <a
                          href={bookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-navy-card hover:bg-racing-red border border-racing-red/60 hover:border-racing-red text-white font-display font-bold italic uppercase tracking-wider text-base transition-all duration-200 whitespace-nowrap group/btn"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover/btn:text-white transition-colors shrink-0" />
                          <span>Agendar ahora</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Banner / Aviso obligatorio de Reprogramación (inspirado en el flyer) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-8 rounded-xl bg-gradient-to-r from-[#130A0F] via-[#111522] to-[#130A0F] border border-racing-red/75 px-5 py-4 sm:px-7 sm:py-5 shadow-red-glow"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-racing-red/15 border border-racing-red/50 text-racing-red shrink-0 shadow-[0_0_16px_rgba(217,4,22,0.35)]">
                <Cpu className="w-6 h-6" />
              </div>
              <div
                className="hidden sm:block h-8 w-[1.5px] bg-racing-red/60 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-racing-red font-bold">
                  Aclaración importante
                </p>
                <p className="text-sm sm:text-base md:text-lg font-semibold text-white leading-snug mt-0.5">
                  {BUSINESS_INFO.reprogrammingNotice}
                </p>
              </div>
            </div>

            <a
              href={reprogrammingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-racing-red/15 hover:bg-racing-red border border-racing-red text-white font-display font-bold italic uppercase tracking-wider text-base transition-all duration-200 shrink-0"
            >
              <span>Cotizar reprogramación</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Tira de contacto directo estilo pie del flyer */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3.5 px-6 py-3 rounded-full bg-navy-surface/85 border border-white/10 hover:border-[#25D366]/60 transition-all group"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366] text-white shadow-[0_0_16px_rgba(37,211,102,0.45)] group-hover:scale-105 transition-transform">
              <WhatsAppIcon className="w-5 h-5" />
            </span>
            <span className="h-6 w-[2px] bg-racing-red/80" aria-hidden="true" />
            <span className="font-display font-extrabold tracking-wider text-2xl sm:text-3xl text-white group-hover:text-smoke">
              {BUSINESS_INFO.phoneDisplay}
            </span>
          </a>

          <div className="flex items-center gap-3 mt-1">
            <span className="w-8 sm:w-12 h-[2px] bg-racing-red/80" />
            <p className="font-display font-bold italic tracking-wide text-base sm:text-lg text-smoke">
              {BUSINESS_INFO.slogan}
            </p>
            <span className="w-8 sm:w-12 h-[2px] bg-racing-red/80" />
          </div>
        </div>
      </div>
    </section>
  );
}
