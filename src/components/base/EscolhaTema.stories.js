import EscolhaTema from './EscolhaTema.vue'

export default {
  title: 'Kit/EscolhaTema',
  component: EscolhaTema,
  render: (args) => ({
    components: { EscolhaTema },
    setup: () => ({ args }),
    template: '<div style="background: #f2efe8; padding: 40px"><EscolhaTema v-bind="args" /></div>',
  }),
}

export const ComAtual = {
  args: {
    rotulo: 'Escolher pela dor',
    itens: [
      { frase: 'Ver todos os artigos', tema: 'Todos', info: '7 artigos', para: '/blog', atual: true },
      {
        frase: '“Mês cheio, mês vazio.”',
        tema: 'Agenda cheia e previsível',
        info: '3 artigos',
        para: '/blog/pilar/agenda',
      },
      { frase: '“Só pedem desconto.”', tema: 'Cliente certo e preço', info: '2 artigos', para: '/blog/pilar/preco' },
    ],
  },
}

export const SemInfo = {
  args: { rotulo: 'Temas', itens: ComAtual.args.itens.map(({ info, atual, ...i }) => i) }, // eslint-disable-line no-unused-vars
}
