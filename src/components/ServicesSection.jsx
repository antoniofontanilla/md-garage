import React from 'react';
import { motion } from 'framer-motion';
import {
  ScanLine,
  Activity,
  Cpu,
  Wrench,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES_LIST, STOCK_IMAGES } from '../data/businessData';
import {
  getGeneralScannerWhatsAppUrl,
  getReprogrammingQuoteWhatsAppUrl,
} from '../utils/whatsapp';

const ICON_MAP = {
  scan: ScanLine,
  activity: Activity,
  cpu: Cpu,
  wrench: Wrench,
};

export default function ServicesSection() {
  return (
    <section
      id="servicios"
      className="relative py-20 sm:py-24 bg-[#0B0D12] overflow-hidden border-t border-white/5"
    >
      {/* Fondo sutil fotográfico oscuro de diagnóstico */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={STOCK_IMAGES.diagnosticsDetail}
          alt=""
          className="w-full h-full object-cover opacity-[0.07]"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D12] via-[#0B0D12]/90 to-[#08090D]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-7 h-[3px] bg-racing-red -skew-x-12" />
            <span className="font-display font-bold uppercase tracking-[0.18em] text-sm text-racing-red">
              Alcance del Diagnóstico
            </span>
          </div>
          <h2 className="font-display font-black italic uppercase text-4xl sm:text-5xl text-white leading-none">
            SERVICIOS Y{' '}
            <span className="text-racing-red">PRECISIÓN TÉCNICA</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-metallic leading-relaxed">
            No adivinamos fallas ni cambiamos piezas por descarte. Combinamos equipos de
            diagnóstico electrónico con criterio mecánico honesto.
          </p>
        </motion.div>

        {/* Grid 2x2 de servicios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_LIST.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Wrench;
            const actionHref = service.isSeparateQuote
              ? getReprogrammingQuoteWhatsAppUrl()
              : getGeneralScannerWhatsAppUrl();

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative rounded-xl bg-navy-gradient border border-navy-border hover:border-racing-red/65 p-6 sm:p-7 shadow-card-dark transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Línea superior de velocidad */}
                <div className="absolute top-0 left-0 h-[3px] w-20 group-hover:w-full bg-gradient-to-r from-racing-red to-racing-crimson transition-all duration-500" />

                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-lg bg-racing-red/15 border border-racing-red/40 flex items-center justify-center text-racing-red group-hover:bg-racing-red group-hover:text-white transition-colors duration-300 shadow-red-glow">
                      <Icon className="w-6 h-6" />
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${
                        service.isSeparateQuote
                          ? 'bg-racing-red/15 border-racing-red/50 text-racing-red'
                          : 'bg-white/5 border-white/10 text-metallic'
                      }`}
                    >
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold italic uppercase tracking-wide text-2xl sm:text-3xl text-white group-hover:text-smoke transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-metallic leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-smoke/95"
                      >
                        <span className="w-5 h-5 rounded-full bg-racing-red/20 border border-racing-red/40 flex items-center justify-center text-racing-red shrink-0">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <a
                    href={actionHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-racing-red transition-colors"
                  >
                    <span>
                      {service.isSeparateQuote
                        ? 'Cotizar reprogramación por WhatsApp'
                        : 'Consultar o agendar por WhatsApp'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-racing-red" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
