/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset'), require('./src/design/tailwind-preset')],
  theme: { extend: { fontFamily: { display: ['PlusJakartaSans_600SemiBold'] } } },
}
