import globals from 'globals'
import tseslint from 'typescript-eslint'

// root lint covers src/ and angular/projects/lib/src (see "lint" script) - react/ and vue/ have their own config
export default tseslint.config(
  { ignores: ['dist/**', 'demo/**', 'spec/**', 'doc/**', 'react/**', 'vue/**', 'angular/dist/**', 'angular/doc/**', 'coverage/**'] },
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      'indent': ['error', 2],
      'max-len': 0,
      'no-trailing-spaces': 1,
      'prefer-const': 0,
      '@typescript-eslint/ban-ts-comment': 0,
      '@typescript-eslint/no-explicit-any': 'error',
      // `!` is used throughout as a deliberate style where the compiler can't follow the reasoning
      '@typescript-eslint/no-non-null-assertion': 0,
      // `a ? b() : c()` and `x && y()` statements are used on purpose
      '@typescript-eslint/no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }],
      '@typescript-eslint/no-unused-vars': ['error', { caughtErrors: 'none' }],
    },
  },
)
