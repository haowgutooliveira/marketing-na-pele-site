import ListaFiltro from './ListaFiltro.vue'

export default {
  title: 'Kit/ListaFiltro',
  component: ListaFiltro,
  render: (args) => ({
    components: { ListaFiltro },
    setup: () => ({ args }),
    template: '<div style="background: #141414; padding: 40px; max-width: 460px"><ListaFiltro v-bind="args" /></div>',
  }),
}

export const Sim = { args: { titulo: 'É para você se', itens: ['Primeiro critério.', 'Segundo critério.'] } }
export const Nao = { args: { titulo: 'Não é para você se', itens: ['Primeiro critério.'], variante: 'nao' } }
