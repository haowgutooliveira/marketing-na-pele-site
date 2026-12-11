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

// Terceiros só carregam com ID configurado E consentimento "aceito".
export function carregarTerceiros({ ga4Id, pixelId, consentimento, doc }) {
  const carregados = []
  if (consentimento !== 'aceito' || !doc) return carregados
  if (ga4Id) {
    add(doc, 'ga4', { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}` })
    add(doc, 'ga4-config', {
      text: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(ga4Id)});`,
    })
    carregados.push('ga4')
  }
  if (pixelId) {
    add(doc, 'pixel', {
      text: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(String(pixelId))});fbq('track','PageView');`,
    })
    carregados.push('pixel')
  }
  return carregados
}
