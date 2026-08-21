/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#090D16',
        surface: '#111827',
        surfaceHover: '#1F2937',
        primary: {
          50: '#EEF2FF',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
        },
        emerald: {
          400: '#34D399',
          500: '#10B981',
        },
        amber: {
          400: '#FBBF24',
          500: '#F59E0B',
        },
        rose: {
          500: '#F43F5E',
          600: '#E11D48',
        },
        cyan: {
          400: '#22D3EE',
          500: '#06B6D4',
        }
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
        'emerald-glow': 'radial-gradient(circle at center, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
        'rose-glow': 'radial-gradient(circle at center, rgba(244, 63, 94, 0.2) 0%, transparent 70%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'neon-green': '0 0 20px rgba(16, 185, 129, 0.4)',
        'neon-rose': '0 0 20px rgba(244, 63, 94, 0.4)',
        'neon-cyan': '0 0 20px rgba(34, 211, 238, 0.4)',
      }
    },
  },
  plugins: [],
}
