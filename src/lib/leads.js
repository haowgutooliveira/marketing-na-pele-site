// Grava o lead do Raio-X no Supabase via REST (sem SDK, para não pesar o bundle).
// A anon key é pública por desenho: a proteção é a RLS da tabela (ver supabase/migrations).

// Só aceita URL https e chave preenchida; sem isso o formulário segue direto ao WhatsApp.
export function configSupabase(env = import.meta.env) {
  const url = String(env?.VITE_SUPABASE_URL || '').trim()
  const key = String(env?.VITE_SUPABASE_ANON_KEY || '').trim()
  if (!key || !/^https:\/\//.test(url)) return null
  return { url, key }
}

// Campos da tabela `leads`. Escolhe um a um para que nada extra (ex.: honeypot) vá ao banco.
export function montarPayload(d, { origem = '' } = {}) {
  return {
    nome: d.nome,
    insta: d.insta,
    tipo: d.tipo,
    estilo: d.estilo,
    cidade: d.cidade,
    referencias: d.referencias,
    faturamento: d.faturamento,
    dor: d.dor,
    telefone: d.telefone,
    origem: origem || null,
    consentimento: true,
    // Dados estruturados do Google (nulos quando a cidade foi digitada à mão)
    cidade_nome: d.local?.cidade_nome ?? null,
    uf: d.local?.uf ?? null,
    place_id: d.local?.place_id ?? null,
    latitude: d.local?.latitude ?? null,
    longitude: d.local?.longitude ?? null,
    cidade_verificada: !!d.local,
  }
}

// Resultado sempre sem detalhes técnicos: { ok: true } ou { ok: false, motivo: 'duplicado' | 'erro' }.
export async function salvarLead(payload, { url, key, fetch: enviar = globalThis.fetch }) {
  try {
    const r = await enviar(`${url.replace(/\/+$/, '')}/rest/v1/leads`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(payload),
    })
    if (r.ok) return { ok: true }
    if (r.status === 409 || (await codigo(r)) === '23505') return { ok: false, motivo: 'duplicado' }
    return { ok: false, motivo: 'erro' }
  } catch {
    return { ok: false, motivo: 'erro' }
  }
}

async function codigo(r) {
  try {
    return JSON.parse(await r.text()).code
  } catch {
    return null
  }
}
