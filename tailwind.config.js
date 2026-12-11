/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        lavender: {
          50: '#f7f4ff',
          100: '#efe9fe',
          200: '#e2d7fd',
          300: '#cbb7fb',
          900: '#130e26',
          950: '#0b0818',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 50%, #06b6d4 100%)',
        'brand-gradient-subtle':
          'linear-gradient(135deg, rgba(124,58,237,0.14) 0%, rgba(79,70,229,0.12) 50%, rgba(6,182,212,0.14) 100%)',
      },
      boxShadow: {
        glow: '0 8px 28px -6px rgba(124, 58, 237, 0.35)',
        'glow-purple': '0 10px 36px -6px rgba(139, 92, 246, 0.45)',
        glass: '0 8px 32px 0 rgba(76, 29, 149, 0.12)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shimmer: 'shimmer 2.4s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
    },
  },
  plugins: [],
};
