const CHAVE = 'mnp_consent'

export function track(evento, dados = {}, win = typeof window !== 'undefined' ? window : null) {
  if (!win) return
  win.dataLayer = win.dataLayer || []
  win.dataLayer.push({ event: evento, ...dados })
}

export function lerConsentimento(storage) {
  try {
    const v = storage?.getItem(CHAVE)
    return v === 'aceito' || v === 'recusado' ? v : null
  } catch {
    return null
  }
}

export function salvarConsentimento(storage, valor) {
  try {
    storage?.setItem(CHAVE, valor)
  } catch {
    /* armazenamento bloqueado: segue sem persistir */
  }
}

function add(doc, id, props) {
  if (doc.querySelector(`script[data-mnp="${id}"]`)) return false
  const s = doc.createElement('script')
  s.setAttribute('data-mnp', id)
  Object.assign(s, props)
  doc.head.appendChild(s)
  return true
}

const ID_GTM = /^GTM-[A-Z0-9]{4,10}$/

// Terceiros só carregam com ID válido E consentimento "aceito". Hoje o único é o GTM
// (GA4, Pixel e demais tags vivem dentro do contêiner).
export function carregarTerceiros({ gtmId, consentimento, doc, win = typeof window !== 'undefined' ? window : null }) {
  const carregados = []
  if (consentimento !== 'aceito' || !doc || !win) return carregados
  if (typeof gtmId === 'string' && ID_GTM.test(gtmId)) {
    if (!doc.querySelector('script[data-mnp="gtm"]')) {
      win.dataLayer = win.dataLayer || []
      win.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
      add(doc, 'gtm', { async: true, src: `https://www.googletagmanager.com/gtm.js?id=${gtmId}` })
    }
    carregados.push('gtm')
  }
  return carregados
}

// <noscript> do GTM para o HTML estático (vazio se o ID não for válido).
export function gtmNoscript(gtmId) {
  if (typeof gtmId !== 'string' || !ID_GTM.test(gtmId)) return ''
  return `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`
}
