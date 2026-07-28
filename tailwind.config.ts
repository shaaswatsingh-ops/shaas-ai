import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        secondary: '#C0C0C0',
        accent: '#9D4EDD',
        surface: '#FFFFFF',
        'surface-dark': '#F5F5F5',
        gray: {
          50: '#F9F9F9',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#D3D3D3',
          500: '#999999',
          700: '#666666',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        xs: '12px',
        sm: '14px',
        base: '16px',
        lg: '18px',
        xl: '24px',
        '2xl': '32px',
        '3xl': '48px',
        '4xl': '64px',
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        6: '24px',
        8: '32px',
        12: '48px',
        16: '64px',
        20: '80px',
        24: '96px',
      },
      transitionDuration: {
        fast: '150ms',
        base: '300ms',
        slow: '600ms',
      },
      lineHeight: {
        tight: '1.2',
        snug: '1.4',
        normal: '1.6',
        reading: '1.8',
      },
      maxWidth: {
        'prose': '720px',
        'content': '1280px',
      },
    },
  },
  plugins: [],
}

export default config
