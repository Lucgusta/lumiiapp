module.exports = {
  root: true,
  ignorePatterns: [
    'node_modules/',
    'build/',
    'dist/',
    '.expo/',
    'android/',
    'ios/',
    'src/**/*.tsx',
  ],
  extends: [
    '@react-native',
  ],
  rules: {
    'prettier/prettier': 'off',
    'react-native/no-inline-styles': 'warn',
    'react-native/no-unused-styles': 'warn',
    'react-native/split-platform-components': 'warn',
    'react-native/no-color-literals': 'warn',
    'react-native/no-raw-text': 'off',
    'react-native/no-single-element-style-arrays': 'warn',
    'react-hooks/exhaustive-deps': 'warn',
    'no-console': 'warn',
    'no-unused-vars': 'warn',
  },
  env: {
    es2021: true,
    node: true,
    browser: true,
    jest: true,
    serviceworker: true,
    'react-native/react-native': true,
  },
  plugins: [
    'react-native',
  ],
};
