"use strict";Object.defineProperty(exports, "__esModule", {value: true});/** @type {import('tailwindcss').Config} */
exports. default = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        oracle: {
          black: '#0a0a0a',
          white: '#e5e5e5',
          muted: '#a3a3a3',
          art: '#d4a017',
          tech: '#39ff14',
          finance: '#dc2626',
        },
      },
      fontFamily: {
        headline: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      typography: {
        oracle: {
          css: {
            '--tw-prose-body': '#e5e5e5',
            '--tw-prose-headings': '#e5e5e5',
            '--tw-prose-links': '#e5e5e5',
            '--tw-prose-bold': '#ffffff',
            '--tw-prose-quotes': '#a3a3a3',
            '--tw-prose-quote-borders': '#404040',
            '--tw-prose-code': '#e5e5e5',
            '--tw-prose-hr': '#262626',
            maxWidth: '700px',
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
 /* v7-cf4e450007e4ed0d */