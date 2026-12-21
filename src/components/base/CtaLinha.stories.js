import CtaLinha from './CtaLinha.vue'

export default {
  title: 'Kit/CtaLinha',
  component: CtaLinha,
  render: (args) => ({
    components: { CtaLinha },
    setup: () => ({ args }),
    template: '<CtaLinha v-bind="args" />',
  }),
}

export const Padrao = {}
export const TopoDeArtigo = { args: { posicao: 'topo-artigo', origem: 'agenda-cheia-tatuador' } }
export const TextoProprio = {
  args: { frase: 'Quer ver isso no seu perfil?', texto: 'Pedir meu Raio-X do Posicionamento' },
}
export const SoLink = { args: { frase: '' } }
