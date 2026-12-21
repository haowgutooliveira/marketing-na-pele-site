import AgendaComparativa from './AgendaComparativa.vue'

const ANTES = [
  [1, 1, 1, 1, 1, 1],
  [0, 1, 0, 0, 0, 0],
  [1, 1, 0, 1, 1, 1],
  [0, 0, 0, 0, 1, 0],
]
const DEPOIS = [
  [1, 1, 0, 1, 1, 1],
  [1, 0, 1, 1, 1, 1],
  [1, 1, 1, 0, 1, 1],
  [1, 1, 0, 1, 1, 1],
]

export default {
  title: 'Kit/AgendaComparativa',
  component: AgendaComparativa,
  render: (args) => ({
    components: { AgendaComparativa },
    setup: () => ({ args }),
    template: '<div style="background: #141414; padding: 40px"><AgendaComparativa v-bind="args" /></div>',
  }),
}

export const DoisEstados = {
  args: {
    titulo: 'Sua agenda do mês',
    estados: [
      { rotulo: 'Hoje', titulo: 'Semana cheia, semana vazia.', texto: 'Não dá para planejar.', semanas: ANTES },
      { rotulo: 'Depois', titulo: 'Semanas no mesmo ritmo.', texto: 'Dá para planejar o mês.', semanas: DEPOIS },
    ],
    nota: 'Ilustração · não é um resultado prometido',
  },
}
export const SemNota = { args: { ...DoisEstados.args, nota: '' } }
