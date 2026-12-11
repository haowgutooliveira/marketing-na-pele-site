import ModuloImagem from './ModuloImagem.vue'

export default {
  title: 'Módulos/ModuloImagem',
  component: ModuloImagem,
  args: {
    imagem: { src: '/fotos/06.jpg', alt: 'Braço com tatuagem oriental colorida' },
  },
  render: (args) => ({
    components: { ModuloImagem },
    setup: () => ({ args }),
    template: '<ModuloImagem v-bind="args" />',
  }),
}

export const SemLegenda = {}
export const ComLegenda = { args: { legenda: 'Trabalho de um cliente da Marketing na Pele.' } }
export const ImagemDecorativa = { args: { imagem: { src: '/fotos/06.jpg', decorativa: true } } }
