/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0284c7',
          hover: '#0369a1',
          tint: '#e0f2fe',
          light: '#f0f9ff',
        },
        surface: {
          DEFAULT: '#f8fafc',
          canvas: '#f9f9ff',
          card: '#ffffff',
          subtle: '#f1f5f9',
        },
        navy: {
          deep: '#0f172a',
          muted: '#1e293b',
        },
        eco: {
          DEFAULT: '#16a34a',
          bright: '#22c55e',
          soft: '#ecfdf5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(2, 132, 199, 0.07)',
        'card-hover': '0 10px 30px -4px rgba(15, 23, 42, 0.12)',
        nav: '0 -4px 20px rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [],
}
