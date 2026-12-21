import React from 'react';
import { motion } from 'framer-motion';
import { getGeneralScannerWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './VehicleIcons';

export default function FloatingWhatsApp() {
  const whatsappUrl = getGeneralScannerWhatsAppUrl();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.7, duration: 0.35 }}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 group"
    >
      {/* Etiqueta discreta visible en escritorio al pasar el cursor */}
      <span className="hidden sm:inline-block px-3.5 py-2 rounded-lg bg-[#0D1624]/95 border border-white/15 text-xs font-semibold text-white shadow-card-dark opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
        ¿Agendamos tu escáner?
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar por WhatsApp +56 9 6866 4973"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1FD060] text-white shadow-[0_8px_28px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        {/* Anillo sutil de pulso */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none"
          aria-hidden="true"
        />
        <WhatsAppIcon className="w-7 h-7 relative z-10" />
      </a>
    </motion.div>
  );
}
