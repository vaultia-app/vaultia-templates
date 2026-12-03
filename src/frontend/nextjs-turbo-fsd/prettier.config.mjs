// Prettier config for the whole monorepo. ESLint does not check formatting (eslint-config-prettier).
/** @type {import('prettier').Config} */
export default {
  printWidth: 120,
  singleQuote: true,
  jsxSingleQuote: true,
  trailingComma: 'none',
  semi: true,
  arrowParens: 'always',
  endOfLine: 'lf'
};
