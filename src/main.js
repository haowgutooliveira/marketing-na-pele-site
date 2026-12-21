import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router/routes.js'
import { track } from './lib/tracking.js'
import { comportamentoRolagem, ehListaDoBlog } from './lib/rolagem.js'
import './assets/main.css'

export const createApp = ViteSSG(
  App,
  {
    routes,
    base: import.meta.env.BASE_URL,
    scrollBehavior: comportamentoRolagem,
  },
  ({ router, isClient }) => {
    if (!isClient) return
    router.afterEach((to, from) => {
      track('page_view', { pagina: to.path })
      // leva o foco ao conteúdo ao trocar de página (leitores de tela e teclado)
      if (ehListaDoBlog(to.path) && ehListaDoBlog(from.path)) return // filtrar por tema: o foco fica no cartão clicado
      requestAnimationFrame(() => document.getElementById('conteudo')?.focus({ preventScroll: true }))
    })
  },
)
