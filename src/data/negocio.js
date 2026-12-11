// Fonte única dos dados do negócio. Trocar o WhatsApp = mudar 1 linha.
export const negocio = {
  nome: 'Marketing na Pele',
  instagram: 'https://instagram.com/mktnapele',
  instagramHandle: '@mktnapele',
  instagramDm: 'https://ig.me/m/mktnapele',
  // Só dígitos, com DDI 55 + DDD + número. Ex.: '5511999999999'. Vazio = o site oferece "Copiar mensagem".
  whatsapp: '5511917420822',
  prazoRaioX: '3 dias úteis',
  prazoDiagnostico: '10 dias úteis',
}

export const temWhatsapp = (n = negocio) => /^55\d{10,11}$/.test(n?.whatsapp || '')
