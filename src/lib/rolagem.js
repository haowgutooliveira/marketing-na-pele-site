// Rolagem do roteador. Links de âncora (#form-raiox) descontam a barra fixa do topo, que o `scroll-padding-top` do CSS
// não cobre quando é o vue-router que rola; sem isso o topo do alvo fica escondido atrás da barra.
const FOLGA = 16

// /blog e /blog/pilar/:pilar são a mesma página; trocar de tema só filtra a lista e não deve rolar para o topo
export const ehListaDoBlog = (path) => path === '/blog' || (typeof path === 'string' && path.startsWith('/blog/pilar/'))

export const comportamentoRolagem = (to, from, salva) => {
  if (salva) return salva
  if (!to.hash && ehListaDoBlog(to.path) && ehListaDoBlog(from?.path)) return false
  if (!to.hash) return { top: 0 }
  const barra = document.querySelector('.cab')?.offsetHeight || 0
  return { el: to.hash, behavior: 'smooth', top: barra + FOLGA }
}
