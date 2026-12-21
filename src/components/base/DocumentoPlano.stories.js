import DocumentoPlano from './DocumentoPlano.vue'

export default {
  title: 'Kit/DocumentoPlano',
  component: DocumentoPlano,
  render: (args) => ({
    components: { DocumentoPlano },
    setup: () => ({ args }),
    template: '<div style="background: #141414; padding: 60px 40px"><DocumentoPlano v-bind="args" /></div>',
  }),
}

export const Plano = {
  args: {
    selo: 'Entrega em 10 dias úteis',
    para: 'Preparado para: o seu estúdio',
    titulo: 'Diagnóstico de Território',
    itens: [
      { numero: '01', texto: 'Quem é o seu cliente ideal' },
      { numero: '02', texto: 'O que faz ele escolher você, ou desistir' },
      { numero: '03', texto: 'Plano de posicionamento e de conteúdo' },
      { numero: '04', texto: 'Conversa de devolutiva' },
    ],
  },
}
