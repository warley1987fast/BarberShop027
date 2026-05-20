import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        coal: '#080807',
        night: '#10100f',
        copper: '#c47b36',
        gold: '#e4b15f',
        cream: '#f8efe2'
      },
      boxShadow: { glow: '0 0 40px rgba(228,177,95,.18)' },
      backgroundImage: {
        'barber-gradient': 'radial-gradient(circle at top left, rgba(228,177,95,.25), transparent 30%), linear-gradient(135deg, #080807 0%, #15110d 52%, #090807 100%)'
      }
    }
  },
  plugins: []
}
export default config
