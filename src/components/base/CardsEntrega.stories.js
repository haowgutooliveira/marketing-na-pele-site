import CardsEntrega from './CardsEntrega.vue'

export default {
  title: 'Kit/CardsEntrega',
  component: CardsEntrega,
  render: (args) => ({
    components: { CardsEntrega },
    setup: () => ({ args }),
    template: '<div style="background: #0736f5; padding: 40px"><CardsEntrega v-bind="args" /></div>',
  }),
}

export const ComDestaque = {
  args: {
    itens: [
      { numero: '01', titulo: 'Primeiro item', texto: 'Uma linha curta sobre o item.' },
      { numero: '02', titulo: 'Segundo item', texto: 'Uma linha curta sobre o item.' },
      { numero: '+20', titulo: 'Item em destaque', texto: 'Fundo escuro e número amarelo.', destaque: true },
    ],
  },
}
export const SemDestaque = { args: { itens: [{ numero: '01', titulo: 'Item único', texto: 'Texto.' }] } }
