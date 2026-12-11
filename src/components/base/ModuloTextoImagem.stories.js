import ModuloTextoImagem from './ModuloTextoImagem.vue'

export default {
  title: 'Módulos/ModuloTextoImagem',
  component: ModuloTextoImagem,
  args: {
    titulo: 'Quem está por trás',
    texto:
      'A Marketing na Pele nasceu de **anos olhando dados** de quem tatua.\n\nCada decisão parte do que o seu público já provou que engaja.',
    imagem: { src: '/fotos/06.jpg', alt: 'Braço com tatuagem oriental colorida' },
  },
  render: (args) => ({
    components: { ModuloTextoImagem },
    setup: () => ({ args }),
    template: '<ModuloTextoImagem v-bind="args" />',
  }),
}

export const ImagemADireita = {}
export const ImagemAEsquerda = { args: { lado: 'esquerda' } }
export const ImagemDecorativa = { args: { imagem: { src: '/fotos/06.jpg', decorativa: true } } }
export const ComLink = { args: { link: { texto: 'Entender o método', para: '/metodo' } } }
