export default {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.test.mjs'],
  setupFiles: ['<rootDir>/src/__tests__/setup.mjs'],
  transform: {},
  verbose: true,
  roots: ['<rootDir>/src'],
};
