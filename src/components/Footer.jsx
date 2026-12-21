import React from 'react';
import { Phone, Cpu } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/businessData';
import { getGeneralScannerWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './VehicleIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = getGeneralScannerWhatsAppUrl();

  return (
    <footer className="relative bg-[#06070A] border-t border-racing-red/30 overflow-hidden">
      {/* Franja superior de acento */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-racing-red to-transparent opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Columna marca + logo circular */}
          <div className="md:col-span-5 space-y-4">
            <a href="#inicio" className="inline-flex items-center gap-3.5 group">
              <div className="w-14 h-14 rounded-full p-[2px] bg-gradient-to-br from-racing-red via-white/30 to-navy-border shadow-red-glow">
                <img
                  src={BUSINESS_INFO.logoPath}
                  alt="Logo MD"
                  className="w-full h-full rounded-full object-cover bg-[#EAEAEA]"
                />
              </div>
              <div>
                <p className="font-display font-black italic text-3xl text-white leading-none">
                  {BUSINESS_INFO.brand}{' '}
                  <span className="text-racing-red">AUTOMOTRIZ</span>
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-metallic mt-1">
                  {BUSINESS_INFO.subtitle}
                </p>
              </div>
            </a>

            {/* Lema oficial con líneas rojas */}
            <div className="inline-flex items-center gap-2.5 pt-1">
              <span className="w-6 h-[2px] bg-racing-red" />
              <p className="font-display font-bold italic uppercase tracking-wider text-base text-smoke">
                “{BUSINESS_INFO.slogan}”
              </p>
              <span className="w-6 h-[2px] bg-racing-red" />
            </div>

            <p className="text-sm text-metallic max-w-sm leading-relaxed">
              Escáner automotriz multimarca y diagnóstico vehicular computarizado con
              precios transparentes y atención directa.
            </p>
          </div>

          {/* Columna enlaces rápidos */}
          <div className="md:col-span-3">
            <h3 className="font-display font-bold uppercase tracking-[0.16em] text-sm text-white mb-4">
              Navegación
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-metallic hover:text-white transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-racing-red/60 group-hover:bg-racing-red transition-colors" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna contacto directo */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display font-bold uppercase tracking-[0.16em] text-sm text-white">
              Contacto y Agendamiento
            </h3>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-navy-surface/80 border border-white/10 hover:border-[#25D366]/70 transition-all group"
            >
              <span className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs text-metallic">WhatsApp Directo</p>
                <p className="font-display font-extrabold tracking-wider text-2xl text-white leading-none mt-0.5 group-hover:text-[#25D366] transition-colors">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 text-sm text-metallic hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-racing-red" />
              <span>Llamar a {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <div className="flex items-start gap-2 pt-2 text-xs text-metallic/90">
              <Cpu className="w-4 h-4 text-racing-red shrink-0 mt-0.5" />
              <span>{BUSINESS_INFO.reprogrammingNotice}</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-metallic">
          <p>
            © {currentYear} {BUSINESS_INFO.fullName}. Todos los derechos reservados.
          </p>
          <p className="font-display italic tracking-wider uppercase text-smoke/80">
            {BUSINESS_INFO.slogan}
          </p>
        </div>
      </div>
    </footer>
  );
}
