import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-vazirmatn)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
        },
        neon: {
          bg: '#060714',
          card: '#0d102b',
          cyan: '#00f5d4',
          pink: '#f15bb5',
          yellow: '#fee440',
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 16px rgba(0, 245, 212, 0.35)',
        'neon-pink': '0 0 16px rgba(241, 91, 181, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
