import LinhaPassos from './LinhaPassos.vue'

export default {
  title: 'Kit/LinhaPassos',
  component: LinhaPassos,
  render: (args) => ({
    components: { LinhaPassos },
    setup: () => ({ args }),
    template: '<div style="background: #fbfaf7; padding: 40px"><LinhaPassos v-bind="args" /></div>',
  }),
}

export const ComPassoAtual = {
  args: {
    passos: [
      { rotulo: 'Gratuito · 5 dias úteis', titulo: 'Raio-X do Posicionamento', texto: '3 achados sobre o perfil.' },
      { rotulo: '20 minutos', titulo: 'Conversa sobre o seu caso', texto: 'Explicamos os achados.' },
      { rotulo: '10 dias úteis', titulo: 'Diagnóstico de Território', texto: 'O plano, por escrito.', aqui: true },
      { rotulo: 'Você decide', titulo: 'Devolutiva', texto: 'Cada ponto explicado.' },
    ],
  },
}

export const SemPassoAtual = {
  args: { passos: ComPassoAtual.args.passos.map(({ aqui, ...p }) => p) }, // eslint-disable-line no-unused-vars
}
