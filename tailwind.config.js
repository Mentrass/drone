/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0A0E1A',
        deepsky: '#0D1F3C',
        horizon: '#1A3A5C',
        amber: '#F59E0B',
        electric: '#38BDF8',
        fog: '#94A3B8',
        cloud: '#E2E8F0',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
