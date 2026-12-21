// Fotos do redesenho. Os arquivos ficam em public/fotos/ (banco Pexels e foto do Guto).
// Caminhos sem prefixo de base: quem exibe usa comBase() de lib/base.js.
export const FOTO_GUTO = { src: '/fotos/guto.jpg', alt: 'Guto Oliveira, fundador da Marketing na Pele' }

export const FOTO_HERO = {
  estilo: { src: '/fotos/06.jpg', alt: 'Braço com tatuagem oriental colorida', legenda: 'Estilo' },
  trabalho: { src: '/fotos/28.jpg', alt: 'Tatuador trabalhando no estúdio', legenda: 'Seu trabalho' },
  cliente: { src: '/fotos/36.jpg', alt: 'Mãos com dedos tatuados', legenda: 'Cliente certo' },
  raiox: { src: '/fotos/17.jpg', alt: 'Mãos tatuadas com anéis em fundo escuro', legenda: 'Seu perfil' },
}

// fundos decorativos de CTA (alt vazio)
export const FOTO_FUNDO = {
  blog: '/fotos/dor/anderson-perei.jpg',
  meio: '/fotos/dor/pascal-kuffer-.jpg',
  fim: '/fotos/dor/batupicture-13.jpg',
}

export const FOTO_ARTIGO = {
  'como-nao-depender-de-indicacao-tatuador': { src: '/fotos/17.jpg', alt: 'Mãos tatuadas com anéis em fundo escuro' },
  'como-cobrar-mais-tatuagem': {
    src: '/fotos/01.jpg',
    alt: 'Mão com tatuagem colorida ajustando a gravata de um terno',
  },
  'tatuador-nichado': { src: '/fotos/22.jpg', alt: 'Antebraços com fechamento de tatuagem oriental colorida' },
  'agenda-cheia-tatuador': {
    src: '/fotos/39.jpg',
    alt: 'Tatuador de luvas pretas fazendo o traço de uma tatuagem no antebraço',
  },
  'cliente-certo-tatuagem': {
    src: '/fotos/32.jpg',
    alt: 'Mão com rosa tatuada em estilo tradicional, em frente a uma janela',
  },
  'agenda-vazia-tatuador': { src: '/fotos/40.jpg', alt: 'Mão com tatuagem realista de um rosto e um relógio' },
  'faturamento-tatuador': {
    src: '/fotos/artigo/faturamento-tatuador-capa.jpg',
    alt: 'Pessoa tatuada de braços abertos diante do horizonte de uma cidade, sob o céu azul',
  },
  'bio-instagram-tatuador': {
    src: '/fotos/artigo/bio-instagram-tatuador-capa.jpg',
    alt: 'Mãos de um tatuador segurando um celular com o Instagram abrindo, sobre uma mesa de café',
  },
  'como-atrair-clientes-tatuagem': {
    src: '/fotos/41.jpg',
    alt: 'Costas e braços muito tatuados diante de uma parede azul',
  },
}

// frases do carrossel "Você já pensou isso?" (fotos decorativas)
export const FOTOS_DOR = [
  { frase: '"Dependo só de indicação."', src: '/fotos/dor/taylen-hippoly.jpg', pos: '50% 20%' },
  { frase: '"Minha agenda tá vazia essa semana."', src: '/fotos/dor/pavel-danilyuk.jpg', pos: '60% 50%' },
  { frase: '"O Instagram não tá mostrando meu trabalho."', src: '/fotos/dor/chuck-2738466.jpg', pos: '50% 30%' },
  { frase: '"Cliente me pediu desconto de novo."', src: '/fotos/dor/miguel-rodrigu.jpg', pos: '50% 35%' },
  { frase: '"Posto todo dia e a agenda não enche."', src: '/fotos/dor/cottonbro-5319.jpg', pos: '50% 25%' },
  {
    frase: '"Quero cobrar mais, mas tenho medo de perder cliente."',
    src: '/fotos/dor/ralph-rabago-3.jpg',
    pos: '50% 40%',
  },
]
