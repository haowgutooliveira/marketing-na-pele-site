import JornadaAbas from './JornadaAbas.vue'

export default {
  title: 'Kit/JornadaAbas',
  component: JornadaAbas,
  render: (args) => ({
    components: { JornadaAbas },
    setup: () => ({ args }),
    template: '<div style="background: #141414; padding: 40px"><JornadaAbas v-bind="args" /></div>',
  }),
}

export const SeisEtapas = {
  args: {
    titulo: 'Etapas da jornada',
    etapas: [
      {
        nome: 'Atrair',
        cliente: 'Encontra o seu trabalho e se reconhece nele.',
        agenda: 'Chegam mais contatos de quem gosta do seu estilo.',
      },
      {
        nome: 'Ativar',
        cliente: 'Decide antes do primeiro “oi”.',
        agenda: 'Menos curioso, mais conversa que vira orçamento.',
      },
      {
        nome: 'Converter',
        cliente: 'Vai do orçamento ao sinal pago.',
        agenda: 'Mais orçamentos viram horário marcado.',
      },
      { nome: 'Receita', cliente: 'Entende por que o trabalho vale o que custa.', agenda: 'Menos pedido de desconto.' },
      {
        nome: 'Recorrência',
        cliente: 'Volta para a próxima peça.',
        agenda: 'Parte da agenda vem de quem já conhece você.',
      },
      {
        nome: 'Recomendação',
        cliente: 'Indica você a quem tem o mesmo perfil.',
        agenda: 'Indicação vira parte do sistema.',
      },
    ],
  },
}
export const TresEtapas = { args: { titulo: 'Etapas', etapas: SeisEtapas.args.etapas.slice(0, 3) } }
