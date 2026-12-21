import DuvidasEscolha from './DuvidasEscolha.vue'

export default {
  title: 'Kit/DuvidasEscolha',
  component: DuvidasEscolha,
  render: (args) => ({
    components: { DuvidasEscolha },
    setup: () => ({ args }),
    template: '<div style="background: #f2efe8; padding: 40px"><DuvidasEscolha v-bind="args" /></div>',
  }),
}

export const CincoDuvidas = {
  args: {
    titulo: 'Dúvidas',
    duvidas: [
      {
        texto: 'Não sei o que postar esta semana.',
        numero: '03',
        secao: 'Plano de conteúdo',
        resposta: 'Você sai sabendo o que postar, para quem e por quê.',
      },
      {
        texto: 'Chega muita gente que só quer saber o preço.',
        numero: '01',
        secao: 'Quem é o seu cliente ideal',
        resposta: 'Fica claro quem paga o que o seu trabalho vale.',
      },
      {
        texto: 'Pedem orçamento e depois somem.',
        numero: '02',
        secao: 'O que faz ele escolher você, ou desistir',
        resposta: 'Você entende o que pesa na decisão desse cliente.',
      },
    ],
  },
}
