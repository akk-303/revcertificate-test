/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f7ff',
          100: '#e0effe',
          500: '#3b82f6',
          600: '#2563eb',
          900: '#1e3a8a',
        },
        premium: {
          dark: '#0f172a',
          panel: '#ffffff',
          gold: '#d4af37',
          goldLight: '#f5e7b8',
          ink: '#111827',
          muted: '#6b7280',
          line: '#e5e7eb',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'premium-certificate': 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 40%, #ffffff 100%)',
        'certificate-border': 'linear-gradient(90deg, #3b82f6 0%, #1e3a8a 50%, #0f172a 100%)',
      },
      boxShadow: {
        'premium': '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        'certificate': '0 20px 40px -10px rgba(15, 23, 42, 0.08)',
      },
      borderRadius: {
        'certificate': '12px',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
