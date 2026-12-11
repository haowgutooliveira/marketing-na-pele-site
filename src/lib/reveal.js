// v-reveal: anima a entrada do elemento ao rolar. Nunca esconde o conteúdo antes (sem JS ou sem animação ele já está visível).
const reduzido = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const tocar = (el, atraso = 0) => {
  if (typeof el.animate !== 'function') return
  el.animate(
    [
      { opacity: 0, transform: 'translateY(22px)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 750, delay: atraso, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
  )
}
let fila = 0
export const vReveal = {
  mounted(el) {
    if (reduzido() || typeof window.IntersectionObserver !== 'function') return
    if (el.getBoundingClientRect().top < window.innerHeight) {
      tocar(el, 80 * (fila++ % 5))
      return
    }
    const io = new window.IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            io.unobserve(e.target)
            tocar(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    io.observe(el)
    el._reveal = io
  },
  unmounted(el) {
    el._reveal?.disconnect()
  },
  getSSRProps: () => ({}),
}
