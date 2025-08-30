/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        card: '#0B0B0C',
        ink: '#E7E7EA',
        muted: '#9CA3AF',
        accent: '#22d3ee', /* cyan-400 */
        good: '#4ade80',   /* green-400 */
        warn: '#f59e0b',   /* amber-500 */
        bad:  '#f87171',   /* red-400 */
      },
      boxShadow: {
        soft: '0 8px 28px -12px rgba(0,0,0,0.6)',
      }
    },
  },
  plugins: [],
}
