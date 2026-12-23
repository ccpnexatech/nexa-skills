/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    // Three colors, always. For softer tones use opacity: text-ink/70, border-ink/20.
    // src/three-colors.test.ts blocks a fourth color.
    colors: {
      transparent: 'transparent',
      night: '#0d1b1e',
      ink: '#e9f1ee',
      accent: '#ffb000',
    },
  },
}
