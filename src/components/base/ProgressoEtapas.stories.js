import ProgressoEtapas from './ProgressoEtapas.vue'

export default {
  title: 'Kit/ProgressoEtapas',
  component: ProgressoEtapas,
  render: (args) => ({
    components: { ProgressoEtapas },
    setup: () => ({ args }),
    template: '<div style="max-width: 560px"><ProgressoEtapas v-bind="args" /></div>',
  }),
}

export const Inicio = { args: { atual: 1, total: 3, nome: 'Seu perfil' } }
export const Meio = { args: { atual: 2, total: 3, nome: 'Seu mercado' } }
export const SemNome = { args: { atual: 3, total: 3 } }
