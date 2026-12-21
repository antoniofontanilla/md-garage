import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  User,
  CarFront,
  Wrench,
  FileText,
  Phone,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  BOOKING_VEHICLE_OPTIONS,
  BOOKING_SERVICE_OPTIONS,
  STOCK_IMAGES,
} from '../data/businessData';
import {
  getBookingFormWhatsAppUrl,
  getGeneralScannerWhatsAppUrl,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './VehicleIcons';

export default function BookingFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    vehicleType: BOOKING_VEHICLE_OPTIONS[0].value,
    service: BOOKING_SERVICE_OPTIONS[0],
    vehicleDetails: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Ingresa tu nombre para poder dirigirnos a ti.';
    }
    if (!formData.vehicleDetails.trim()) {
      nextErrors.vehicleDetails =
        'Indícanos marca, modelo y año aproximado de tu vehículo.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const whatsappLink = getBookingFormWhatsAppUrl(formData);
    setSubmitted(true);
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="agendar"
      className="relative py-20 sm:py-24 bg-[#0B0D12] overflow-hidden border-t border-white/5"
    >
      {/* Fondo sutil */}
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 w-[520px] h-[360px] rounded-full bg-racing-red/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Columna izquierda: información directa y respaldo visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl relative overflow-hidden border border-navy-border bg-navy-gradient p-6 sm:p-8 shadow-card-dark"
          >
            {/* Imagen de apoyo oscura sutil */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <img
                src={STOCK_IMAGES.garageDark}
                alt=""
                className="w-full h-full object-cover opacity-15"
                loading="lazy"
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0D1624]/90 via-[#0B111E]/95 to-[#08090D]" />
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-7 h-[3px] bg-racing-red -skew-x-12" />
                <span className="font-display font-bold uppercase tracking-[0.18em] text-sm text-racing-red">
                  Agenda sin Fricción
                </span>
              </div>

              <h2 className="font-display font-black italic uppercase text-4xl sm:text-5xl text-white leading-[0.98]">
                AGENDAR O <span className="text-racing-red">COTIZAR</span> POR
                WHATSAPP
              </h2>

              <p className="mt-4 text-sm sm:text-base text-metallic leading-relaxed">
                Completa estos datos breves y abriremos tu WhatsApp con el mensaje
                ordenado y listo para enviar. Sin registros ni formularios eternos.
              </p>

              {/* Resumen de tarifas */}
              <div className="mt-6 rounded-xl bg-[#08090D]/80 border border-white/10 p-4 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-metallic">
                  Tarifas Escáner Automotriz
                </p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {BOOKING_VEHICLE_OPTIONS.map((opt) => (
                    <div
                      key={opt.value}
                      className="rounded-lg bg-navy-surface/90 border border-white/10 py-2.5 px-2"
                    >
                      <p className="text-[11px] uppercase font-semibold text-metallic">
                        {opt.short}
                      </p>
                      <p className="font-display font-extrabold italic text-xl text-white mt-0.5">
                        {opt.price}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-1 text-xs text-smoke/90">
                  <Cpu className="w-4 h-4 text-racing-red shrink-0" />
                  <span>{BUSINESS_INFO.reprogrammingNotice}</span>
                </div>
              </div>
            </div>

            {/* Tarjeta de contacto directo */}
            <div className="relative z-10 mt-8 pt-6 border-t border-white/10">
              <p className="text-xs uppercase tracking-[0.16em] text-metallic mb-2">
                ¿Prefieres escribir directo?
              </p>
              <a
                href={getGeneralScannerWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#08090D]/90 border border-racing-red/40 hover:border-[#25D366] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#25D366]/15 border border-[#25D366]/50 flex items-center justify-center text-[#25D366]">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-metallic">WhatsApp Oficial MD</p>
                    <p className="font-display font-extrabold tracking-wider text-xl text-white group-hover:text-[#25D366] transition-colors">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>
                <WhatsAppIcon className="w-6 h-6 text-[#25D366] shrink-0" />
              </a>
            </div>
          </motion.div>

          {/* Columna derecha: Formulario rápido hacia WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl bg-navy-gradient border border-racing-red/40 p-6 sm:p-8 shadow-card-dark relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-racing-red via-racing-crimson to-transparent" />

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Nombre */}
              <div>
                <label
                  htmlFor="booking-name"
                  className="flex items-center gap-2 text-sm font-semibold text-smoke mb-2"
                >
                  <User className="w-4 h-4 text-racing-red" />
                  <span>Tu nombre *</span>
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Ej: Carlos Muñoz"
                  className={`w-full px-4 py-3 rounded-lg bg-[#08090D] border text-white placeholder:text-metallic/60 focus:outline-none focus:ring-2 focus:ring-racing-red/60 transition-all ${
                    errors.name ? 'border-racing-red' : 'border-navy-border hover:border-white/25'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-racing-glow font-medium">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Tipo de vehículo (selector visual + accesible) */}
              <div>
                <span className="flex items-center gap-2 text-sm font-semibold text-smoke mb-2">
                  <CarFront className="w-4 h-4 text-racing-red" />
                  <span>Tipo de vehículo *</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {BOOKING_VEHICLE_OPTIONS.map((option) => {
                    const isSelected = formData.vehicleType === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleChange('vehicleType', option.value)}
                        className={`px-3.5 py-3 rounded-lg border text-left transition-all duration-200 flex sm:flex-col items-center sm:items-start justify-between gap-1 ${
                          isSelected
                            ? 'bg-racing-red/15 border-racing-red text-white shadow-red-glow'
                            : 'bg-[#08090D] border-navy-border text-metallic hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span className="text-xs font-bold uppercase tracking-wider">
                          {option.short}
                        </span>
                        <span className="font-display font-extrabold italic text-xl text-white">
                          {option.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Servicio requerido + Marca/Modelo/Año */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="flex items-center gap-2 text-sm font-semibold text-smoke mb-2"
                  >
                    <Wrench className="w-4 h-4 text-racing-red" />
                    <span>Servicio requerido *</span>
                  </label>
                  <select
                    id="booking-service"
                    value={formData.service}
                    onChange={(e) => handleChange('service', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#08090D] border border-navy-border hover:border-white/25 text-white focus:outline-none focus:ring-2 focus:ring-racing-red/60 transition-all"
                  >
                    {BOOKING_SERVICE_OPTIONS.map((serviceOption) => (
                      <option key={serviceOption} value={serviceOption}>
                        {serviceOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-vehicle-details"
                    className="flex items-center gap-2 text-sm font-semibold text-smoke mb-2"
                  >
                    <CarFront className="w-4 h-4 text-racing-red" />
                    <span>Marca, modelo y año *</span>
                  </label>
                  <input
                    id="booking-vehicle-details"
                    type="text"
                    value={formData.vehicleDetails}
                    onChange={(e) => handleChange('vehicleDetails', e.target.value)}
                    placeholder="Ej: Toyota Hilux 2020"
                    className={`w-full px-4 py-3 rounded-lg bg-[#08090D] border text-white placeholder:text-metallic/60 focus:outline-none focus:ring-2 focus:ring-racing-red/60 transition-all ${
                      errors.vehicleDetails
                        ? 'border-racing-red'
                        : 'border-navy-border hover:border-white/25'
                    }`}
                  />
                  {errors.vehicleDetails && (
                    <p className="mt-1.5 text-xs text-racing-glow font-medium">
                      {errors.vehicleDetails}
                    </p>
                  )}
                </div>
              </div>

              {/* Descripción breve del problema (opcional) */}
              <div>
                <label
                  htmlFor="booking-notes"
                  className="flex items-center gap-2 text-sm font-semibold text-smoke mb-2"
                >
                  <FileText className="w-4 h-4 text-racing-red" />
                  <span>
                    Descripción breve del problema o testigo encendido{' '}
                    <span className="text-metallic font-normal">(opcional)</span>
                  </span>
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                  placeholder="Ej: Se encendió la luz Check Engine, tironea al acelerar o quiero revisión preventiva..."
                  className="w-full px-4 py-3 rounded-lg bg-[#08090D] border border-navy-border hover:border-white/25 text-white placeholder:text-metallic/60 focus:outline-none focus:ring-2 focus:ring-racing-red/60 transition-all resize-none"
                />
              </div>

              {/* Botón enviar */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-racing-red to-racing-crimson hover:from-[#F20A1E] hover:to-racing-red text-white font-display font-extrabold italic uppercase tracking-wider text-xl shadow-red-glow hover:shadow-red-glow-lg transition-all duration-200 hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white shrink-0" />
                  <span>Agendar y Enviar por WhatsApp</span>
                  <Send className="w-4 h-4 shrink-0" />
                </button>

                {submitted && (
                  <p className="mt-3 flex items-center justify-center gap-2 text-xs sm:text-sm text-emerald-400 font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Mensaje generado correctamente. Si no se abrió WhatsApp, revisa
                      las ventanas emergentes de tu navegador.
                    </span>
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
