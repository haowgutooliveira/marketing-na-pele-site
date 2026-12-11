export const PILARES = [
  { slug: 'agenda', nome: 'Agenda cheia e previsível', descricao: 'Como sair do ciclo de mês cheio e mês vazio.' },
  {
    slug: 'cliente-certo-e-preco',
    nome: 'Cliente certo e preço',
    descricao: 'Como atrair quem valoriza o seu trabalho e cobrar o que ele vale.',
  },
  {
    slug: 'instagram-que-converte',
    nome: 'Instagram que converte',
    descricao: 'Do portfólio ao perfil que ajuda o cliente a decidir.',
  },
  {
    slug: 'autoridade-e-posicionamento',
    nome: 'Autoridade e posicionamento',
    descricao: 'Como ser escolhido pelo estilo, não pelo preço.',
  },
  {
    slug: 'estudios-e-piercers',
    nome: 'Estúdios e body piercers',
    descricao: 'Estratégias para quem tem estúdio ou trabalha com piercing.',
  },
  {
    slug: 'anuncios-e-agencia',
    nome: 'Anúncios e como escolher agência',
    descricao: 'Quando anunciar e o que perguntar antes de contratar.',
  },
]

const maisNovoPrimeiro = (a, b) => String(b.data).localeCompare(String(a.data))

export const artigosDoPilar = (artigos, pilar) => artigos.filter((a) => a.pilar === pilar).sort(maisNovoPrimeiro)
export const pilaresComArtigos = (artigos) => PILARES.filter((p) => artigos.some((a) => a.pilar === p.slug))

export function relacionados(artigos, atual, n = 3) {
  const mesmo = artigos.filter((a) => a.slug !== atual.slug && a.pilar === atual.pilar).sort(maisNovoPrimeiro)
  const outros = artigos.filter((a) => a.slug !== atual.slug && a.pilar !== atual.pilar).sort(maisNovoPrimeiro)
  return [...mesmo, ...outros].slice(0, n)
}

// Texto do CTA do meio do artigo, por pilar (a promessa do botão é a do artigo).
export const CTA_POR_PILAR = {
  agenda: 'Ver o que o meu perfil comunica',
  'cliente-certo-e-preco': 'Descobrir quem o meu perfil atrai',
  'instagram-que-converte': 'Ver o meu Instagram com olhos de cliente',
  'autoridade-e-posicionamento': 'Comparar o meu perfil com os de referência',
}
