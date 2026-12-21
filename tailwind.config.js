/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        carbon: {
          DEFAULT: '#08090D',
          light: '#0B0D12',
          elevated: '#10131C',
        },
        navy: {
          surface: '#0D1624',
          card: '#111A2B',
          border: '#1B2A42',
        },
        racing: {
          red: '#D90416',
          crimson: '#C8102E',
          dark: '#990616',
          glow: '#FF1E32',
        },
        smoke: '#EAEAEA',
        metallic: '#A0AAB8',
        whatsapp: {
          DEFAULT: '#25D366',
          dark: '#1DA851',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'red-glow': '0 0 24px rgba(217, 4, 22, 0.28)',
        'red-glow-lg': '0 0 38px rgba(217, 4, 22, 0.42)',
        'card-dark': '0 14px 40px rgba(0, 0, 0, 0.55)',
      },
      backgroundImage: {
        'navy-gradient': 'linear-gradient(135deg, #0D1624 0%, #111A2B 55%, #0A111D 100%)',
        'red-gradient': 'linear-gradient(135deg, #E30618 0%, #C8102E 55%, #9B081A 100%)',
      },
    },
  },
  plugins: [],
};
