import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { gerarImagens } from './scripts/imagens.js'
import { gerarOg } from './scripts/og.js'
import { pluginPaginas } from './scripts/paginas.js'
import { gtmNoscript } from './src/lib/tracking.js'

const base = process.env.VITE_BASE || '/marketing-na-pele-site/'
const site = (process.env.VITE_SITE_URL || 'https://haowgutooliveira.github.io').replace(/\/$/, '')
const dirBlog = resolve('src/content/blog')
const arquivos = readdirSync(dirBlog).filter((f) => f.endsWith('.md'))
const slugs = arquivos.map((f) => f.replace(/\.md$/, ''))
// só pilares com artigo publicado viram rota (e entram no sitemap)
const pilares = [
  ...new Set(
    arquivos
      .map((f) =>
        readFileSync(resolve(dirBlog, f), 'utf-8')
          .match(/^pilar:\s*(.+)$/m)?.[1]
          .trim(),
      )
      .filter(Boolean),
  ),
]
const fora = ['/obrigado', '/guia-de-componentes', '/404']

// Gera manifesto e variações AVIF/WebP antes do dev/build (fora dos testes, que só leem o manifesto)
const imagens = () => ({
  name: 'mnp-imagens',
  apply: () => !process.env.VITEST,
  async buildStart() {
    await gerarImagens({ log: (m) => this.info(m) })
    await gerarOg({ log: (m) => this.info(m) })
  },
})

// <noscript> do GTM logo após <body>, só se VITE_GTM_ID for válido
const gtm = () => ({
  name: 'mnp-gtm-noscript',
  transformIndexHtml: {
    order: 'post',
    handler: (html) => html.replace('<body>', `<body>${gtmNoscript(process.env.VITE_GTM_ID)}`),
  },
})

export default defineConfig(({ command }) => ({
  // no dev local o site abre na raiz; o prefixo do GitHub Pages vale só no build
  base: command === 'serve' ? '/' : base,
  plugins: [vue(), imagens(), pluginPaginas(), gtm()],
  ssgOptions: {
    dirStyle: 'nested',
    script: 'async',
    formatting: 'minify',
    includedRoutes(paths) {
      const fixas = paths.filter((p) => !p.includes(':') && !p.includes('*'))
      return [
        ...new Set([...fixas, '/404', ...slugs.map((x) => `/blog/${x}`), ...pilares.map((x) => `/blog/pilar/${x}`)]),
      ]
    },
    onFinished() {
      // GitHub Pages serve /404.html para qualquer rota desconhecida
      const from = resolve('dist/404/index.html')
      if (existsSync(from)) copyFileSync(from, resolve('dist/404.html'))
      const b = base.replace(/\/$/, '')
      const rotas = [
        '/',
        '/raio-x',
        '/diagnostico',
        '/metodo',
        '/blog',
        '/privacidade',
        ...pilares.map((x) => `/blog/pilar/${x}`),
        ...slugs.map((x) => `/blog/${x}`),
      ]
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rotas
        .filter((r) => !fora.includes(r))
        .map((r) => `  <url><loc>${site}${b}${r === '/' ? '/' : `${r}/`}</loc></url>`)
        .join('\n')}\n</urlset>\n`
      writeFileSync(resolve('dist/sitemap.xml'), xml)
      writeFileSync(
        resolve('dist/robots.txt'),
        `User-agent: *\nAllow: /\nDisallow: ${b}/obrigado\nDisallow: ${b}/guia-de-componentes\n\nSitemap: ${site}${b}/sitemap.xml\n`,
      )
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.spec.js', 'src/**/*.spec.js'],
    setupFiles: ['./tests/setup.js'],
    coverage: {
      provider: 'v8',
      include: ['src/lib/**', 'src/composables/**', 'src/components/**'],
      exclude: ['**/*.stories.js'], // stories documentam o kit no Storybook, não são código do site
    },
  },
}))
