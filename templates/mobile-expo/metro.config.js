const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')

module.exports = withNativeWind(getDefaultConfig(__dirname), {
  input: './src/global.css',
  // Without this, 1rem is 14 on phones and every text comes out smaller than on the web.
  inlineRem: 16,
})
