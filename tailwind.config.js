/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        charcoal: '#121318',
        slateDark: '#181A22',
        slateSurface: '#1F222C',
        ivory: '#F2EDE4',
        ivoryMuted: '#B7B0A4',
        dustyBlue: '#6B8499',
        dustyLavender: '#8D809B',
        sageGreen: '#768C7B',
        terracotta: '#AD7460',
        brass: '#C2A675',
      },
    },
  },
  plugins: [],
};
