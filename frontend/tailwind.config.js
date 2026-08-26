/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#070D1B',
          800: '#0A1128',
          700: '#141E3C',
          600: '#1C2B54',
          500: '#2A3C6E',
        },
        electric: {
          blue: '#3A86FF',
          purple: '#8338EC',
          indigo: '#4338CA',
        },
        charcoal: {
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(58, 134, 255, 0.35)',
        'glow-purple': '0 0 25px -5px rgba(131, 56, 236, 0.35)',
        'glass': '0 8px 32px 0 rgba(10, 17, 40, 0.37)',
      },
    },
  },
  plugins: [],
}
