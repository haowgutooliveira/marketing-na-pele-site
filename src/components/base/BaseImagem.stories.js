import BaseImagem from './BaseImagem.vue'

export default {
  title: 'Kit/BaseImagem',
  component: BaseImagem,
  args: { src: '/fotos/06.jpg', alt: 'Braço com tatuagem oriental colorida', sizes: '(min-width: 900px) 50vw, 100vw' },
  render: (args) => ({
    components: { BaseImagem },
    setup: () => ({ args }),
    template: '<BaseImagem v-bind="args" style="max-width:480px;height:auto" />',
  }),
}

export const Responsiva = {}
export const Prioridade = { args: { prioridade: true } }
export const Decorativa = { args: { alt: undefined, decorativa: true } }
export const ForaDoManifesto = { args: { src: '/favicon.svg', alt: 'Ícone', largura: 64, altura: 64 } }
