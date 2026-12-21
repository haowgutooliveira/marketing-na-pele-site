import CardsCaminho from './CardsCaminho.vue'

const PASSOS = [
  { selo: 'Você começa aqui', meta: '01 · Gratuito', titulo: 'Primeiro passo', texto: 'Texto curto.', destaque: true },
  { meta: '02 · Pago', titulo: 'Segundo passo', texto: 'Texto curto.' },
  { meta: '03 · Sob proposta', titulo: 'Terceiro passo', texto: 'Texto curto.' },
]

export default {
  title: 'Kit/CardsCaminho',
  component: CardsCaminho,
  render: (args) => ({
    components: { CardsCaminho },
    setup: () => ({ args }),
    template:
      '<div style="background: #0736f5; padding: 40px"><CardsCaminho v-bind="args"><template #acao="{ passo }"><a href="#">Ver {{ passo.titulo }} →</a></template></CardsCaminho></div>',
  }),
}

export const ComDestaqueEAcao = { args: { passos: PASSOS } }
export const SemAcao = {
  args: { passos: PASSOS },
  render: (args) => ({
    components: { CardsCaminho },
    setup: () => ({ args }),
    template: '<div style="background: #0736f5; padding: 40px"><CardsCaminho v-bind="args" /></div>',
  }),
}
