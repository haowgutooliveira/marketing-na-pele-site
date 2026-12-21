import BannerCta from './BannerCta.vue'

export default {
  title: 'Kit/BannerCta',
  component: BannerCta,
  args: { titulo: 'Quer ver isso no seu perfil?', foto: '/fotos/35.jpg' },
  render: (args) => ({
    components: { BannerCta },
    setup: () => ({ args }),
    template: '<BannerCta v-bind="args" />',
  }),
}

export const Padrao = {}
export const TextoDoPilar = {
  args: {
    titulo: 'A agenda oscila. O seu perfil pode estar explicando por quê.',
    texto: 'Ver o que o meu perfil comunica',
    origem: 'agenda-cheia-tatuador',
    posicao: 'meio',
  },
}
export const ComNota = {
  args: {
    titulo: 'Lendo sobre agenda, preço e posicionamento? Veja como isso aparece no seu perfil.',
    nota: 'Gratuito. Análise individual. Resposta em até 5 dias úteis.',
    posicao: 'blog-lista',
  },
}
export const ComRotuloEItens = {
  args: {
    rotulo: 'Pausa rápida',
    titulo: 'A agenda oscila. O seu perfil pode estar explicando por quê.',
    texto: 'Ver o que o meu perfil comunica',
    itens: ['3 achados sobre o seu perfil', '20 minutos de conversa', 'Gratuito, em até 5 dias úteis'],
    posicao: 'meio',
  },
}
