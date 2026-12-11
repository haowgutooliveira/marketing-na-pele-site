import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const base = process.env.VITE_BASE || '/marketing-na-pele-site/'

export default defineConfig(({ command }) => ({
  // no dev local o site abre na raiz; o prefixo do GitHub Pages vale só no build
  base: command === 'serve' ? '/' : base,
  plugins: [vue()],
  ssgOptions: {
    dirStyle: 'nested',
    script: 'async',
    formatting: 'minify',
    includedRoutes(paths) {
      const fixas = paths.filter((p) => !p.includes(':') && !p.includes('*'))
      return [...new Set([...fixas, '/404'])]
    },
    onFinished() {
      // GitHub Pages serve /404.html para qualquer rota desconhecida
      const from = resolve('dist/404/index.html')
      if (existsSync(from)) copyFileSync(from, resolve('dist/404.html'))
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.spec.js', 'src/**/*.spec.js'],
    setupFiles: ['./tests/setup.js'],
    coverage: { provider: 'v8', include: ['src/lib/**', 'src/composables/**', 'src/components/**'] },
  },
}))
