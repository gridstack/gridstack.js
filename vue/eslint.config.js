import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'

// .ts only: linting .vue files would need eslint-plugin-vue
export default tseslint.config(
  { ignores: ['dist', 'doc'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.ts'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
)
