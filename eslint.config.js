// Adaptado do gp-vue-boilerplate (Grabarz & Partner, MIT). Ver THIRD_PARTY_NOTICES.md.
import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import globals from 'globals'
import security from 'eslint-plugin-security'
import noSecrets from 'eslint-plugin-no-secrets'
import prettier from 'eslint-config-prettier'

export default [
  { ignores: ['dist/**', 'coverage/**', 'storybook-static/**', 'node_modules/**', 'public/_img/**'] },
  js.configs.recommended,
  ...vue.configs['flat/recommended'],
  security.configs.recommended,
  {
    files: ['**/*.{js,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node, ...globals.vitest },
    },
    plugins: { 'no-secrets': noSecrets },
    rules: {
      'no-secrets/no-secrets': ['error', { tolerance: 4.5 }],
      'no-empty-function': 'error',
      complexity: ['warn', { max: 10 }],
      'vue/multi-word-component-names': 'off',
      // conteúdo do blog é markdown nosso, renderizado por markdown-it
      'vue/no-v-html': 'off',
      'security/detect-non-literal-fs-filename': 'off',
      'security/detect-object-injection': 'off',
    },
  },
  {
    // mocks de teste podem ter métodos vazios e regex dinâmicas
    files: ['tests/**', '**/*.spec.js'],
    rules: {
      'no-empty-function': 'off',
      'security/detect-non-literal-regexp': 'off',
      'security/detect-unsafe-regex': 'off',
    },
  },
  prettier,
]
