import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ScanSearch, ClipboardCheck, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/businessData';
import { getGeneralScannerWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './VehicleIcons';

const STEP_ICONS = [MessageCircle, ScanSearch, ClipboardCheck];

export default function HowItWorksSection() {
  const whatsappUrl = getGeneralScannerWhatsAppUrl();

  return (
    <section
      id="como-trabajamos"
      className="relative py-20 sm:py-24 bg-[#08090D] overflow-hidden border-t border-white/5"
    >
      <div className="absolute inset-0 bg-carbon-grid opacity-35 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-7 h-[3px] bg-racing-red -skew-x-12" />
            <span className="font-display font-bold uppercase tracking-[0.18em] text-sm text-racing-red">
              Simple y Rápido
            </span>
            <span className="w-7 h-[3px] bg-racing-red -skew-x-12" />
          </div>
          <h2 className="font-display font-black italic uppercase text-4xl sm:text-5xl text-white leading-none">
            CÓMO <span className="text-racing-red">TRABAJAMOS</span>
          </h2>
          <p className="mt-4 text-base text-metallic">
            Un proceso claro en 3 pasos para que conozcas el estado real de tu vehículo
            sin esperas innecesarias.
          </p>
        </motion.div>

        {/* Grid de 3 pasos con línea conectora en escritorio */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Línea horizontal conectora solo en desktop */}
          <div
            className="hidden lg:block absolute top-14 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-racing-red/20 via-racing-red to-racing-red/20 z-0"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] || ClipboardCheck;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative z-10 rounded-xl bg-navy-gradient border border-navy-border hover:border-racing-red/60 p-6 sm:p-7 shadow-card-dark transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-lg bg-[#08090D] border border-racing-red/50 flex items-center justify-center text-racing-red shadow-red-glow">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-display font-black italic text-5xl leading-none text-racing-red/25 select-none">
                    {step.number}
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-racing-red">
                    Paso {step.number}
                  </span>
                </div>

                <h3 className="font-display font-extrabold italic uppercase tracking-wide text-2xl text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-metallic leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Barra CTA rápida post-proceso */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-12 rounded-xl bg-gradient-to-r from-navy-surface via-[#141F34] to-navy-surface border border-white/10 p-6 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-5"
        >
          <div className="text-center md:text-left">
            <p className="font-display font-extrabold italic uppercase text-2xl sm:text-3xl text-white">
              ¿Se encendió el <span className="text-racing-red">Check Engine</span> o un testigo?
            </p>
            <p className="text-sm sm:text-base text-metallic mt-1">
              Agenda tu escáner ahora y recibe un diagnóstico claro antes de que la falla escale.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-racing-red hover:bg-racing-crimson text-white font-display font-extrabold italic uppercase tracking-wider text-lg shadow-red-glow transition-all duration-200 hover:-translate-y-0.5 shrink-0"
          >
            <WhatsAppIcon className="w-5 h-5 text-white" />
            <span>Escribir por WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
