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
          DEFAULT: '#0B1F4B',
          50: '#EEF2FA',
          100: '#D6E0F3',
          200: '#B0C2E6',
          700: '#142F6B',
          800: '#0E265B',
          900: '#0B1F4B',
          950: '#061230',
        },
        saffron: {
          DEFAULT: '#F5A623',
          50: '#FEF7E8',
          100: '#FDEBC6',
          400: '#F7B84B',
          500: '#F5A623',
          600: '#D98C0F',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(11, 31, 75, 0.08)',
        card: '0 16px 40px -12px rgba(11, 31, 75, 0.12)',
        glow: '0 10px 28px -6px rgba(245, 166, 35, 0.45)',
      },
    },
  },
  plugins: [],
}
