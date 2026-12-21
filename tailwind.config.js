/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.{html,js}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'] },
      colors: { ink: '#0A0E17', panel: '#111827', brand: '#2563EB', go: '#10B981', gold: '#F5B82E' }
    }
  },
  plugins: []
}
