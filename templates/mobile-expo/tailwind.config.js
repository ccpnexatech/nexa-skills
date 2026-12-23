const { colors } = require('./palette')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    // Calculated from one main color in palette.js. Do not add colors here.
    colors,
    extend: { borderRadius: { control: '14px', card: '24px' } },
  },
}
