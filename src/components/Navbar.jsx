import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/businessData';
import { getGeneralScannerWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './VehicleIcons';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = getGeneralScannerWhatsAppUrl();

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#08090D]/92 backdrop-blur-lg border-b border-racing-red/30 shadow-[0_10px_30px_rgba(0,0,0,0.65)]'
          : 'bg-[#08090D]/75 backdrop-blur-md border-b border-white/10'
      }`}
    >
      {/* Línea superior fina de acento rojo racing */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-racing-red to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo circular + Marca */}
          <a
            href="#inicio"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label={BUSINESS_INFO.fullName}
          >
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full p-[2px] bg-gradient-to-br from-racing-red via-white/30 to-navy-border shadow-red-glow transition-transform duration-300 group-hover:scale-105">
              <img
                src={BUSINESS_INFO.logoPath}
                alt="Logo MD Escáner Automotriz"
                className="w-full h-full rounded-full object-cover bg-[#EAEAEA]"
              />
            </div>
            <div className="leading-none">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-black italic text-2xl sm:text-3xl tracking-wide text-white">
                  {BUSINESS_INFO.brand}
                </span>
                <span className="h-4 w-[2px] bg-racing-red -skew-x-12 inline-block" />
                <span className="font-display font-bold uppercase text-xs sm:text-sm tracking-[0.14em] text-smoke">
                  Escáner
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-metallic mt-0.5">
                Diagnóstico Automotriz
              </p>
            </div>
          </a>

          {/* Navegación escritorio */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-smoke/90 hover:text-white transition-colors py-1 group"
              >
                {link.label}
                <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-racing-red transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA WhatsApp escritorio */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gradient-to-r from-racing-red to-racing-crimson hover:from-[#F2091D] hover:to-racing-red text-white font-display font-bold italic uppercase tracking-wider text-base shadow-red-glow hover:shadow-red-glow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
              <span>Agendar WhatsApp</span>
            </a>
          </div>

          {/* Acciones móvil (botón rápido + menú hamburguesa) */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-racing-red hover:bg-racing-crimson text-white font-display font-bold italic uppercase text-sm tracking-wide shadow-red-glow transition-colors"
              aria-label="Agendar por WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="p-2 rounded-md bg-navy-surface border border-white/15 text-white hover:border-racing-red/70 transition-colors"
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-[#0B0D12]/98 backdrop-blur-xl border-b border-racing-red/35"
          >
            <div className="px-4 pt-3 pb-6 space-y-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium text-smoke hover:text-white hover:bg-navy-surface/90 border border-transparent hover:border-racing-red/30 transition-all"
                >
                  <span>{link.label}</span>
                  <span className="w-2 h-2 rounded-full bg-racing-red/70" />
                </a>
              ))}

              <div className="pt-4 mt-3 border-t border-white/10 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-lg bg-gradient-to-r from-racing-red to-racing-crimson text-white font-display font-bold italic uppercase tracking-wider text-lg shadow-red-glow"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                  <span>Agendar Escáner Ahora</span>
                </a>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 text-sm text-metallic hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-racing-red" />
                  <span className="font-semibold tracking-wide">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
