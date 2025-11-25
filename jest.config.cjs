// jest.config.cjs
module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.js$': 'babel-jest', // <-- используем babel для транспиляции JS
  },
  collectCoverageFrom: ['src/**/*.js'],
};