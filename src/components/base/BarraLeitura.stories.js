import BarraLeitura from './BarraLeitura.vue'

export default {
  title: 'Kit/BarraLeitura',
  component: BarraLeitura,
  render: (args) => ({
    components: { BarraLeitura },
    setup: () => ({ args }),
    template: '<div style="background: #f2efe8; padding: 40px; max-width: 280px"><BarraLeitura v-bind="args" /></div>',
  }),
}

export const NoComeco = { args: { valor: 0 } }
export const NoMeio = { args: { valor: 35 } }
export const NoFim = { args: { valor: 100 } }
