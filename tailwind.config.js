/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        voluntraBg: '#FAF9F6',
        accentMagenta: '#F2547A',
        accentOrange: '#F59E0B',
        brandDark: '#1E293B',
        brandMuted: '#64748B',
        brandLight: '#F1F5F9',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #F2547A 0%, #F59E0B 100%)',
        'accent-gradient-hover': 'linear-gradient(135deg, #E04369 0%, #E08E00 100%)',
      },
      boxShadow: {
        'soft': '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.03)',
        'card': '0 20px 30px -10px rgba(242, 84, 122, 0.07), 0 10px 15px -5px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}
