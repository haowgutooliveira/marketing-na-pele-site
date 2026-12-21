import { negocio, temWhatsapp } from '../data/negocio.js'

export function montarMensagem(d, origem = '') {
  const linhas = [
    'Oi! Quero meu Raio-X do Posicionamento.',
    `Nome: ${d.nome}`,
    `Instagram: ${d.insta}`,
    `Sou: ${d.tipo}`,
    `Estilo: ${d.estilo}`,
    `Cidade: ${d.cidade}`,
    `Faturamento mensal: ${d.faturamento}`,
    `Maior incômodo: ${d.dor}`,
    `Perfis do meu mercado: ${(d.referencias || []).join(', ')}`,
    `WhatsApp: ${d.telefone}`,
  ]
  if (origem) linhas.push(`Vim pelo artigo: ${origem}`)
  return linhas.join('\n')
}

// Com número: abre o WhatsApp. Sem número: o visitante copia a mensagem e vai ao direct.
export function urlEnvio(dados, { numero = negocio.whatsapp, origem = '' } = {}) {
  const mensagem = montarMensagem(dados, origem)
  if (temWhatsapp({ whatsapp: numero })) {
    return { tipo: 'whatsapp', url: `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`, mensagem }
  }
  return { tipo: 'copiar', url: negocio.instagramDm, mensagem }
}
