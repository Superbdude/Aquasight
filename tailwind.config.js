/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        chart: {
          bar: {
            primary: '#38bdf8',
            secondary: '#0ea5e9',
            hover: '#0284c7',
          },
          line: {
            primary: '#10b981',
            secondary: '#059669',
            hover: '#047857',
          },
          area: {
            primary: '#8b5cf6',
            secondary: '#7c3aed',
            hover: '#6d28d9',
          },
          pie: {
            primary: '#f59e0b',
            secondary: '#d97706',
            hover: '#b45309',
          },
          scatter: {
            primary: '#ec4899',
            secondary: '#db2777',
            hover: '#be185d',
          }
        },
      },
      animation: {
        'chart-fade': 'chartFade 0.5s ease-in-out',
        'chart-scale': 'chartScale 0.3s ease-in-out',
      },
      keyframes: {
        chartFade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        chartScale: {
          '0%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      boxShadow: {
        'chart': '0 2px 4px rgba(0, 0, 0, 0.1)',
        'chart-hover': '0 4px 6px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'chart': '0.375rem',
      },
      spacing: {
        'chart-legend': '1.5rem',
        'chart-tooltip': '0.5rem',
      },
      fontSize: {
        'chart-title': ['1.25rem', '1.75rem'],
        'chart-label': ['0.875rem', '1.25rem'],
        'chart-value': ['1rem', '1.5rem'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
