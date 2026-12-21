import { vi } from 'vitest'

// Os testes não dependem do .env de quem roda: chaves de terceiros começam vazias.
// Quem precisa da chave passa a config por prop (ex.: places no RaioXForm).
vi.stubEnv('VITE_GOOGLE_MAPS_KEY', '')
vi.stubEnv('VITE_SUPABASE_URL', '')
vi.stubEnv('VITE_SUPABASE_ANON_KEY', '')

// jsdom não implementa <dialog>.showModal/close; simulamos o suficiente para testar o foco e o estado.
if (typeof HTMLDialogElement !== 'undefined' && !HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
}
