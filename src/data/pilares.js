export const PILARES = [
  {
    slug: 'agenda',
    nome: 'Agenda cheia e previsível',
    descricao: 'Como sair do ciclo de mês cheio e mês vazio.',
    dor: '“Mês cheio, mês vazio.”',
  },
  {
    slug: 'cliente-certo-e-preco',
    nome: 'Cliente certo e preço',
    descricao: 'Como atrair quem valoriza o seu trabalho e cobrar o que ele vale.',
    dor: '“Só pedem desconto.”',
  },
  {
    slug: 'instagram-que-converte',
    nome: 'Instagram que converte',
    descricao: 'Do portfólio ao perfil que ajuda o cliente a decidir.',
    dor: '“Posto e não vira cliente.”',
  },
  {
    slug: 'autoridade-e-posicionamento',
    nome: 'Autoridade e posicionamento',
    descricao: 'Como ser escolhido pelo estilo, não pelo preço.',
    dor: '“Escolhem outro do mesmo estilo.”',
  },
  {
    slug: 'estudios-e-piercers',
    nome: 'Estúdios e body piercers',
    descricao: 'Estratégias para quem tem estúdio ou trabalha com piercing.',
    dor: '“O estúdio depende de um nome só.”',
  },
  {
    slug: 'anuncios-e-agencia',
    nome: 'Anúncios e como escolher agência',
    descricao: 'Quando anunciar e o que perguntar antes de contratar.',
    dor: '“Já paguei anúncio e não voltou.”',
  },
]

// frase da dor do leitor no cartão do tema (blog); sem frase, o nome do tema
export const dorDoPilar = (p) => p.dor || p.nome

const maisNovoPrimeiro = (a, b) => String(b.data).localeCompare(String(a.data))

export const artigosDoPilar = (artigos, pilar) => artigos.filter((a) => a.pilar === pilar).sort(maisNovoPrimeiro)
export const pilaresComArtigos = (artigos) => PILARES.filter((p) => artigos.some((a) => a.pilar === p.slug))

export function relacionados(artigos, atual, n = 3) {
  const mesmo = artigos.filter((a) => a.slug !== atual.slug && a.pilar === atual.pilar).sort(maisNovoPrimeiro)
  const outros = artigos.filter((a) => a.slug !== atual.slug && a.pilar !== atual.pilar).sort(maisNovoPrimeiro)
  return [...mesmo, ...outros].slice(0, n)
}

// CTA dos artigos por pilar (Raio-X do Posicionamento): título do banner do meio e texto do botão (meio e fim).
// Pilar sem copy própria (ou sem pilar) usa o fallback.
export const CTA_POR_PILAR = {
  agenda: {
    titulo: 'A agenda oscila. O seu perfil pode estar explicando por quê.',
    botao: 'Ver o que o meu perfil comunica',
  },
  'cliente-certo-e-preco': {
    titulo: 'Quem o seu perfil atrai hoje: o cliente certo ou quem pede desconto?',
    botao: 'Descobrir quem o meu perfil atrai',
  },
  'instagram-que-converte': {
    titulo: 'O seu feed mostra trabalho. Ele também ajuda o cliente a decidir?',
    botao: 'Ver o meu perfil com olhos de cliente',
  },
  'autoridade-e-posicionamento': {
    titulo: 'Por que o cliente escolhe outro tatuador do mesmo estilo?',
    botao: 'Ver onde o meu perfil se confunde',
  },
}
export const CTA_PADRAO = { titulo: 'Quer ver isso no seu perfil?', botao: 'Pedir meu Raio-X do Posicionamento' }

export const ctaDoPilar = (pilar) => {
  const c = Object.hasOwn(CTA_POR_PILAR, pilar ?? '') ? CTA_POR_PILAR[pilar] : null
  return c ? { ...c } : { ...CTA_PADRAO }
}
