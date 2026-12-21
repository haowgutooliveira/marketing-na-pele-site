import CardsDor from './CardsDor.vue'
import { FOTOS_DOR } from '../../data/fotos.js'

export default {
  title: 'Kit/CardsDor',
  component: CardsDor,
  render: (args) => ({
    components: { CardsDor },
    setup: () => ({ args }),
    template: '<CardsDor v-bind="args" />',
  }),
}

export const Quatro = { args: { frases: FOTOS_DOR.slice(0, 4) } }
export const Duas = { args: { frases: FOTOS_DOR.slice(0, 2) } }
export const Vazio = { args: { frases: [] } }
