import ModuloStage from './ModuloStage.vue'

export default {
  title: 'Módulos/ModuloStage',
  component: ModuloStage,
  args: {
    titulo: 'Sua agenda cheia com os clientes certos',
    imagem: { src: '/fotos/06.jpg', alt: 'Braço com tatuagem oriental colorida' },
  },
  render: (args) => ({
    components: { ModuloStage },
    setup: () => ({ args }),
    template: '<ModuloStage v-bind="args" />',
  }),
}

export const SoTitulo = {}
export const ComApoio = { args: { apoio: 'Auditamos quem já atrai o seu cliente. Sem palpite.' } }
export const ComCta = { args: { apoio: 'Sem palpite.', cta: { texto: 'Pedir meu Raio-X gratuito', posicao: 'stage' } } }
export const TituloH1 = { args: { nivel: 1, cta: { posicao: 'stage' } } }
export const ImagemDecorativa = { args: { imagem: { src: '/fotos/06.jpg', decorativa: true } } }
export const ComLinkSecundario = {
  args: { nivel: 1, cta: { posicao: 'hero' }, link: { texto: 'Ver como funciona', para: '/metodo' } },
}
export const ComDestaque = {
  args: { nivel: 1, titulo: 'Sua agenda cheia e previsível, com os', destaque: 'clientes certos.' },
}
export const ComRotulo = {
  args: {
    nivel: 1,
    rotulo: 'Marketing de performance para tatuagem',
    titulo: 'Agenda Cheia e Previsível com o Cliente que',
    destaque: 'Paga o que o Seu Trabalho Vale.',
  },
}

// Selos abaixo das ações e coluna lateral pelo slot padrão (a Home usa com a AgendaComparativa)
export const ComSelosELateral = {
  args: { nivel: 1, cta: { posicao: 'hero' }, selos: ['Só tatuagem', 'Começa grátis'] },
  render: (args) => ({
    components: { ModuloStage },
    setup: () => ({ args }),
    template:
      '<ModuloStage v-bind="args"><div style="background: #fbfaf7; padding: 40px; border-radius: 10px">Coluna lateral</div></ModuloStage>',
  }),
}
