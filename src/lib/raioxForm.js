export const TIPOS = ['Tatuador(a) autônomo(a)', 'Body piercer', 'Dono(a) de estúdio', 'Tatuador(a) em estúdio']
export const DORES = ['Agenda irregular', 'Dependo só de indicação', 'Atraio cliente que pede desconto', 'Instagram não vira cliente', 'Não sei como me posicionar', 'Outro']

export function normalizarInsta(v = '') {
  const t = String(v).trim()
  if (!t) return ''
  const link = t.match(/instagram\.com\/([A-Za-z0-9._]+)/i)
  if (link) return `@${link[1]}`
  return t.startsWith('@') ? t : `@${t}`
}

export function normalizarTelefone(v = '') {
  let d = String(v).replace(/\D/g, '')
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2)
  return d.length === 10 || d.length === 11 ? d : ''
}

export function validar(entrada = {}) {
  const erros = {}
  const dados = {
    nome: String(entrada.nome || '').trim(),
    insta: normalizarInsta(entrada.insta),
    tipo: entrada.tipo,
    estilo: String(entrada.estilo || '').trim(),
    cidade: String(entrada.cidade || '').trim(),
    dor: entrada.dor,
    telefone: normalizarTelefone(entrada.telefone),
  }
  if (dados.nome.length < 2) erros.nome = 'Informe o seu nome.'
  if (!/^@[A-Za-z0-9._]{1,30}$/.test(dados.insta)) erros.insta = 'Informe o seu @ do Instagram, por exemplo @seuperfil.'
  if (!TIPOS.includes(dados.tipo)) erros.tipo = 'Escolha como você atua.'
  if (!dados.estilo) erros.estilo = 'Informe o seu estilo principal, por exemplo fineline ou realismo.'
  if (!dados.cidade) erros.cidade = 'Informe a sua cidade e estado.'
  if (!DORES.includes(dados.dor)) erros.dor = 'Escolha o que mais incomoda hoje.'
  if (!dados.telefone) erros.telefone = 'Informe o WhatsApp com DDD, por exemplo (11) 99999-8888.'
  if (!entrada.consentimento) erros.consentimento = 'Marque a autorização para podermos enviar o seu Raio-X.'
  return { ok: Object.keys(erros).length === 0, erros, dados }
}
