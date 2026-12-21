import PilhaCamadas from './PilhaCamadas.vue'

export default {
  title: 'Kit/PilhaCamadas',
  component: PilhaCamadas,
  render: (args) => ({
    components: { PilhaCamadas },
    setup: () => ({ args }),
    template: '<div style="background: #141414; padding: 40px"><PilhaCamadas v-bind="args" /></div>',
  }),
}

export const TresCamadas = {
  args: {
    camadas: [
      { numero: '01', titulo: 'Primeira camada', texto: 'Uma linha curta.' },
      { numero: '02', titulo: 'Segunda camada', texto: 'Uma linha curta.' },
      { numero: '03', titulo: 'Terceira camada', texto: 'Com destaque.', destaque: true },
    ],
  },
}
