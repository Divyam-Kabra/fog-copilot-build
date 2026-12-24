module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  ignorePatterns: ['dist', 'node_modules'],
  overrides: [
    {
      // contracts holds only shared types — no runtime imports allowed
      files: ['packages/contracts/**/*.ts'],
      rules: {
        'no-restricted-imports': ['error', { patterns: ['@fog/*', '../../*', 'react*'] }],
      },
    },
    {
      // core holds pure math/safety logic — no DOM, React, or ONNX runtime
      files: ['packages/core/**/*.ts'],
      rules: {
        'no-restricted-imports': ['error', { patterns: ['@fog/app', '../../app/*', 'react*', 'onnxruntime*'] }],
      },
    },
  ],
};