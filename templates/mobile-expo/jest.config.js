module.exports = {
  preset: 'jest-expo',
  // Animations run in native code. This picks the version the library made for tests.
  resolver: 'react-native-reanimated/jest/resolver.js',
  setupFiles: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
}
