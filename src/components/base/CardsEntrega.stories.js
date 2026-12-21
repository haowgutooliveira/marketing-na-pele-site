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

// Sem número e com a linha "Você recebe:" (a /metodo usa nas 3 fases)
export const ComEntrega = {
  args: {
    itens: [
      { titulo: 'Fase um', texto: 'O que acontece nesta fase.', entrega: 'o primeiro entregável.' },
      { titulo: 'Fase dois', texto: 'O que acontece nesta fase.', entrega: 'o segundo entregável.' },
    ],
  },
}
