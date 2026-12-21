export const TIPOS = ['Tatuador(a) autônomo(a)', 'Body piercer', 'Dono(a) de estúdio', 'Tatuador(a) em estúdio']
export const DORES = [
  'Agenda irregular',
  'Dependo só de indicação',
  'Atraio cliente que pede desconto',
  'Instagram não vira cliente',
  'Não sei como me posicionar',
  'Outro',
]

export const FATURAMENTOS = [
  'Até R$ 3.000',
  'De R$ 3.001 a R$ 6.000',
  'De R$ 6.001 a R$ 10.000',
  'De R$ 10.001 a R$ 15.000',
  'Acima de R$ 15.000',
]

// Triagem: quem marca a faixa mais baixa ainda não é o perfil do Raio-X (Fase 3 da spec).
// O lead é salvo normalmente; só muda a tela de agradecimento.
export const foraDoPerfil = (faturamento) => faturamento === FATURAMENTOS[0]

export function normalizarInsta(v = '') {
  const t = String(v).trim()
  if (!t) return ''
  const link = t.match(/instagram\.com\/([A-Za-z0-9._]+)/i)
  if (link) return `@${link[1]}`
  return t.startsWith('@') ? t : `@${t}`
}

export const MIN_REFERENCIAS = 3
export const MAX_REFERENCIAS = 8
const USUARIO = /^@[A-Za-z0-9._]{1,30}$/

// Adiciona um perfil de referência à lista: normaliza, recusa inválido, repetido e o excedente.
export function adicionarReferencia(lista, valor) {
  const insta = normalizarInsta(valor)
  if (!insta) return { lista, erro: '' }
  if (!USUARIO.test(insta))
    return { lista, erro: `"${String(valor).trim()}" não é um @ válido. Use letras, números, ponto ou sublinhado.` }
  if (lista.some((l) => l.toLowerCase() === insta.toLowerCase())) return { lista, erro: `${insta} já está na lista.` }
  if (lista.length >= MAX_REFERENCIAS) return { lista, erro: `Você chegou ao limite de ${MAX_REFERENCIAS} perfis.` }
  return { lista: [...lista, insta], erro: '' }
}

export function normalizarTelefone(v = '') {
  let d = String(v).replace(/\D/g, '')
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2)
  return d.length === 10 || d.length === 11 ? d : ''
}

// Máscara do WhatsApp: celular "(11) 9 9999 9999" (3º dígito 9) ou fixo "(11) 3333 4444".
// Ao digitar, 55 é DDD (RS); só em colagem/autopreenchimento (permitirDDI) vira DDI e sai.
export function mascararTelefone(v = '', { permitirDDI = true } = {}) {
  let d = String(v).replace(/\D/g, '')
  if (permitirDDI && (d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2)
  const celular = d[2] === '9'
  d = d.slice(0, celular ? 11 : 10)
  if (d.length <= 2) return d ? `(${d}` : ''
  const r = d.slice(2)
  const grupos = celular ? [r.slice(0, 1), r.slice(1, 5), r.slice(5, 9)] : [r.slice(0, 4), r.slice(4, 8)]
  return `(${d.slice(0, 2)}) ${grupos.filter(Boolean).join(' ')}`
}

// Com a lista do Google ativa, a cidade só vale se veio de uma sugestão escolhida.
export const ERRO_CIDADE_LISTA = 'Escolha a sua cidade na lista.'

export function validar(entrada = {}, { exigirLista = false } = {}) {
  const erros = {}
  const dados = {
    nome: String(entrada.nome || '').trim(),
    insta: normalizarInsta(entrada.insta),
    tipo: entrada.tipo,
    estilo: String(entrada.estilo || '').trim(),
    cidade: String(entrada.cidade || '').trim(),
    dor: entrada.dor,
    faturamento: entrada.faturamento,
    telefone: normalizarTelefone(entrada.telefone),
    referencias: (entrada.referencias || []).map(normalizarInsta).filter(Boolean),
    local: entrada.local || null,
  }
  if (dados.nome.length < 2) erros.nome = 'Informe o seu nome.'
  if (!/^@[A-Za-z0-9._]{1,30}$/.test(dados.insta)) erros.insta = 'Informe o seu @ do Instagram, por exemplo @seuperfil.'
  if (!TIPOS.includes(dados.tipo)) erros.tipo = 'Escolha como você atua.'
  if (dados.nome.length > 120) erros.nome = 'O nome pode ter no máximo 120 caracteres.'
  if (!dados.estilo) erros.estilo = 'Informe o seu estilo principal, por exemplo fineline ou realismo.'
  if (!dados.cidade) erros.cidade = 'Informe a sua cidade e estado.'
  if (dados.cidade && exigirLista && !dados.local) erros.cidade = ERRO_CIDADE_LISTA
  if (dados.estilo.length > 120) erros.estilo = 'O estilo pode ter no máximo 120 caracteres.'
  if (dados.cidade.length > 120) erros.cidade = 'A cidade pode ter no máximo 120 caracteres.'
  if (!FATURAMENTOS.includes(dados.faturamento)) erros.faturamento = 'Escolha a faixa de faturamento mensal.'
  if (!DORES.includes(dados.dor)) erros.dor = 'Escolha o que mais incomoda hoje.'
  if (dados.referencias.length < MIN_REFERENCIAS)
    erros.referencias = `Informe pelo menos ${MIN_REFERENCIAS} perfis do seu mercado (de 3 a ${MAX_REFERENCIAS}).`
  else if (dados.referencias.length > MAX_REFERENCIAS)
    erros.referencias = `Informe no máximo ${MAX_REFERENCIAS} perfis.`
  if (!dados.telefone) erros.telefone = 'Informe o WhatsApp com DDD, por exemplo (11) 9 9999 9999.'
  if (!entrada.consentimento) erros.consentimento = 'Marque a autorização para podermos enviar o seu Raio-X.'
  return { ok: Object.keys(erros).length === 0, erros, dados }
}

// Formulário em 3 etapas (spec raio-x-nova-ui). A ordem dos campos segue a de `validar`.
export const ETAPAS = [
  { nome: 'Seu perfil', campos: ['nome', 'insta', 'tipo', 'estilo'] },
  { nome: 'Seu mercado', campos: ['cidade', 'referencias', 'faturamento', 'dor'] },
  { nome: 'Contato', campos: ['telefone', 'consentimento'] },
]
export const etapaDoCampo = (campo) => ETAPAS.findIndex((e) => e.campos.includes(campo)) + 1

// Só os erros dos campos da etapa n (as regras são as mesmas de `validar`).
export function validarEtapa(entrada = {}, n, opcoes = {}) {
  const { erros } = validar(entrada, opcoes)
  const daEtapa = Object.fromEntries(Object.entries(erros).filter(([c]) => etapaDoCampo(c) === n))
  return { ok: Object.keys(daEtapa).length === 0, erros: daEtapa }
}
