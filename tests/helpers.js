import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import App from '../src/App.vue'
import { routes } from '../src/router/routes.js'

export async function abrir(caminho) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  router.push(caminho)
  await router.isReady()
  const w = mount(App, { global: { plugins: [router, createHead()] }, attachTo: document.body })
  await flushPromises()
  await flushPromises()
  return w
}
