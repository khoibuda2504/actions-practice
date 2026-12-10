const js = require('@eslint/js');

module.exports = [
  js.configs.recommended,      // use the recommended rules
  {
    languageOptions: {
      sourceType: 'commonjs',  // we use require/module.exports
      ecmaVersion: 'latest',
    },
  },
];