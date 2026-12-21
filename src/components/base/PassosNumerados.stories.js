import PassosNumerados from './PassosNumerados.vue'

export default {
  title: 'Kit/PassosNumerados',
  component: PassosNumerados,
  render: (args) => ({
    components: { PassosNumerados },
    setup: () => ({ args }),
    template: '<PassosNumerados v-bind="args" />',
  }),
}

export const Padrao = {
  args: {
    itens: [
      { titulo: 'Primeiro passo', texto: 'O que acontece.' },
      { titulo: 'Segundo passo', texto: 'E depois.' },
    ],
  },
}
export const ComRotulo = {
  args: {
    itens: [
      { titulo: 'Primeiro passo', texto: 'O que acontece.', rotulo: '3 minutos' },
      { titulo: 'Segundo passo', texto: 'E depois.', rotulo: 'Até 5 dias úteis' },
    ],
  },
}
