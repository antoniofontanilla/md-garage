import { BUSINESS_INFO } from '../data/businessData';

/**
 * Construye una URL oficial de WhatsApp con mensaje codificado.
 * @param {string} message - Texto del mensaje a prellenar.
 * @returns {string} Enlace listo para abrir WhatsApp.
 */
export function buildWhatsAppUrl(message) {
  const cleanMessage = (message || '').trim();
  if (!cleanMessage) {
    return BUSINESS_INFO.whatsappBaseUrl;
  }
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(cleanMessage)}`;
}

/**
 * Enlace general para agendar un escáner automotriz.
 */
export function getGeneralScannerWhatsAppUrl() {
  return buildWhatsAppUrl(
    'Hola MD, quiero agendar un Escáner y Diagnóstico Automotriz. ¿Tienen disponibilidad?'
  );
}

/**
 * Enlace prellenado según la tarifa seleccionada en la Lista de Precios.
 * @param {string} singularLabel - Ej: "Auto", "Camioneta", "Furgoneta"
 * @param {string} priceFormatted - Ej: "$20.000"
 */
export function getVehicleBookingWhatsAppUrl(singularLabel, priceFormatted) {
  const article = singularLabel === 'Auto' ? 'un' : 'una';
  return buildWhatsAppUrl(
    `Hola MD, quiero agendar un Escáner Automotriz para ${article} ${singularLabel} (${priceFormatted}).`
  );
}

/**
 * Enlace rápido para cotizar reprogramación ECU (servicio aparte).
 */
export function getReprogrammingQuoteWhatsAppUrl() {
  return buildWhatsAppUrl(
    'Hola MD, quiero cotizar el servicio de Reprogramación Automotriz para mi vehículo.'
  );
}

/**
 * Construye el mensaje estructurado desde el formulario de agendamiento/cotizador rápido.
 * @param {{ name: string, vehicleType: string, service: string, vehicleDetails: string, notes: string }} formData
 */
export function getBookingFormWhatsAppUrl(formData) {
  const lines = [
    'Hola *MD — Escáner y Diagnóstico Automotriz*, quiero solicitar atención:',
    '',
    `• *Nombre:* ${formData.name.trim()}`,
    `• *Tipo de vehículo:* ${formData.vehicleType}`,
    `• *Servicio requerido:* ${formData.service}`,
    `• *Vehículo (Marca/Modelo/Año):* ${formData.vehicleDetails.trim()}`,
  ];

  if (formData.notes && formData.notes.trim()) {
    lines.push(`• *Detalle / Testigo:* ${formData.notes.trim()}`);
  }

  lines.push('', 'Quedo atento para coordinar horario. ¡Muchas gracias!');

  return buildWhatsAppUrl(lines.join('\n'));
}
