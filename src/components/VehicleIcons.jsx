import React from 'react';

/**
 * Ícono frontal de Auto (inspirado en la silueta limpia del flyer oficial)
 */
export function CarIcon({ className = 'w-12 h-9' }) {
  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Espejos laterales */}
      <path
        d="M11 18.5L7 17.5C5.9 17.2 5 18 5 19.2V20.5C5 21.4 5.7 22.1 6.6 22.1H10.5"
        fill="currentColor"
      />
      <path
        d="M53 18.5L57 17.5C58.1 17.2 59 18 59 19.2V20.5C59 21.4 58.3 22.1 57.4 22.1H53.5"
        fill="currentColor"
      />
      {/* Carrocería principal */}
      <path
        d="M16.5 9.5C18.2 7.3 21 6 24 6H40C43 6 45.8 7.3 47.5 9.5L53 17.8C55.7 19.1 57.5 21.8 57.5 24.9V32.5C57.5 34.4 55.9 36 54 36H52.5V38.5C52.5 39.9 51.4 41 50 41H45.5C44.1 41 43 39.9 43 38.5V36H21V38.5C21 39.9 19.9 41 18.5 41H14C12.6 41 11.5 39.9 11.5 38.5V36H10C8.1 36 6.5 34.4 6.5 32.5V24.9C6.5 21.8 8.3 19.1 11 17.8L16.5 9.5Z"
        fill="currentColor"
      />
      {/* Parabrisas oscuro */}
      <path
        d="M18.8 11.5C19.8 10.1 21.4 9.2 23.2 9.2H40.8C42.6 9.2 44.2 10.1 45.2 11.5L48.8 17.2H15.2L18.8 11.5Z"
        fill="#0D1624"
      />
      {/* Parrilla delantera */}
      <rect x="23" y="24.5" width="18" height="5.5" rx="2" fill="#0D1624" />
      <line x1="25.5" y1="27.2" x2="38.5" y2="27.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      {/* Focos deportivos */}
      <path d="M10.5 23.5L19.5 25V28.2H11.5C10.5 28.2 9.8 27.4 9.8 26.4V24.3C9.8 23.8 10.1 23.4 10.5 23.5Z" fill="#0D1624" />
      <path d="M53.5 23.5L44.5 25V28.2H52.5C53.5 28.2 54.2 27.4 54.2 26.4V24.3C54.2 23.8 53.9 23.4 53.5 23.5Z" fill="#0D1624" />
      <rect x="11.5" y="25.2" width="5.5" height="1.6" rx="0.8" fill="#FFFFFF" />
      <rect x="47" y="25.2" width="5.5" height="1.6" rx="0.8" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Ícono lateral de Camioneta Pick-up (inspirado en el flyer oficial)
 */
export function PickupIcon({ className = 'w-14 h-9' }) {
  return (
    <svg
      viewBox="0 0 76 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Carrocería pick-up doble cabina */}
      <path
        d="M5 17.5C5 16.4 5.9 15.5 7 15.5H27V9.5C27 7.6 28.6 6 30.5 6H45.2C47.5 6 49.6 7.2 50.8 9.2L55.2 16.2L66.8 18.2C69.2 18.6 71 20.7 71 23.2V28.5C71 30.2 69.6 31.5 68 31.5H64.5C64 26.8 60.1 23.2 55.3 23.2C50.5 23.2 46.6 26.8 46.1 31.5H26.9C26.4 26.8 22.5 23.2 17.7 23.2C12.9 23.2 9 26.8 8.5 31.5H6.5C5.7 31.5 5 30.8 5 30V17.5Z"
        fill="currentColor"
      />
      {/* Ventana trasera cabina */}
      <rect x="30" y="9" width="8" height="7" rx="1.2" fill="#0D1624" />
      {/* Ventana delantera cabina */}
      <path d="M40.5 9H45.3C46.5 9 47.6 9.6 48.2 10.6L51.2 16H40.5V9Z" fill="#0D1624" />
      {/* Línea pick-up caja */}
      <line x1="7.5" y1="18.5" x2="25.5" y2="18.5" stroke="#0D1624" strokeWidth="1.4" strokeLinecap="round" />
      {/* Rueda trasera */}
      <circle cx="17.7" cy="32.2" r="6.8" fill="currentColor" stroke="#0D1624" strokeWidth="2.2" />
      <circle cx="17.7" cy="32.2" r="2.7" fill="#0D1624" />
      {/* Rueda delantera */}
      <circle cx="55.3" cy="32.2" r="6.8" fill="currentColor" stroke="#0D1624" strokeWidth="2.2" />
      <circle cx="55.3" cy="32.2" r="2.7" fill="#0D1624" />
    </svg>
  );
}

/**
 * Ícono lateral de Furgoneta / Van comercial (inspirado en el flyer oficial)
 */
export function VanIcon({ className = 'w-14 h-9' }) {
  return (
    <svg
      viewBox="0 0 76 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Carrocería van/furgón */}
      <path
        d="M7 10.5C7 8 9 6 11.5 6H47.5C50.4 6 53 7.6 54.4 10.2L59 18.2L67.2 19.6C69.4 20 71 21.9 71 24.1V29.5C71 30.9 69.9 32 68.5 32H64.5C64 27.3 60.1 23.7 55.3 23.7C50.5 23.7 46.6 27.3 46.1 32H27.4C26.9 27.3 23 23.7 18.2 23.7C13.4 23.7 9.5 27.3 9 32H8.5C7.7 32 7 31.3 7 30.5V10.5Z"
        fill="currentColor"
      />
      {/* Panel lateral de carga */}
      <rect x="11" y="10" width="29" height="9.5" rx="1.5" fill="#0D1624" opacity="0.35" />
      {/* Ventana cabina */}
      <path d="M43 9.5H47.6C49.2 9.5 50.6 10.4 51.4 11.8L55 18.2H43V9.5Z" fill="#0D1624" />
      {/* División puerta corredera */}
      <line x1="40.5" y1="9" x2="40.5" y2="27" stroke="#0D1624" strokeWidth="1.5" />
      {/* Rueda trasera */}
      <circle cx="18.2" cy="32.5" r="6.5" fill="currentColor" stroke="#0D1624" strokeWidth="2.2" />
      <circle cx="18.2" cy="32.5" r="2.6" fill="#0D1624" />
      {/* Rueda delantera */}
      <circle cx="55.3" cy="32.5" r="6.5" fill="currentColor" stroke="#0D1624" strokeWidth="2.2" />
      <circle cx="55.3" cy="32.5" r="2.6" fill="#0D1624" />
    </svg>
  );
}

/**
 * Ícono oficial de WhatsApp limpio en SVG
 */
export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.93-11.92a11.85 11.85 0 0 0-3.48-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.86-9.92 9.86Zm5.44-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

/**
 * Helper para renderizar el ícono correspondiente a cada tipo de vehículo
 */
export function VehicleIconByKey({ iconKey, className }) {
  switch (iconKey) {
    case 'pickup':
      return <PickupIcon className={className} />;
    case 'van':
      return <VanIcon className={className} />;
    case 'car':
    default:
      return <CarIcon className={className} />;
  }
}
