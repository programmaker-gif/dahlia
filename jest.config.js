module.exports = {
  testEnvironment: 'jsdom',
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverageFrom: ['src/js/**/*.js'],
  setupFiles: ['./tests/setup.js']
};
