// Autocomplete de cidades com a Places API (New) do Google, via REST (sem SDK, para não pesar o bundle).
// A chave é pública por desenho: a proteção é a restrição por domínio e por API no Google Cloud.
// Falhas nunca expõem detalhes técnicos: o resultado é sempre { ok: true, ... } ou { ok: false }.

const BASE = 'https://places.googleapis.com/v1'
const IDIOMA = 'pt-BR'
export const MIN_LETRAS = 3
export const ATRASO_MS = 300

// Sem chave, o formulário segue com texto livre (cidade não verificada).
export function configPlaces(env = import.meta.env) {
  const key = String(env?.VITE_GOOGLE_MAPS_KEY || '').trim()
  return key ? { key } : null
}

// Um token por digitação até a escolha: o Google cobra autocomplete + detalhes como uma sessão.
export function novoSessionToken() {
  return globalThis.crypto.randomUUID()
}

const falha = (e) => (e?.name === 'AbortError' ? { ok: false, abortada: true } : { ok: false })

// "SP, Brasil" -> { uf: 'SP', pais: 'Brasil' }; qualquer outra forma é descartada.
function lerSecundario(texto = '') {
  const m = /^([A-Z]{2}),\s*(.+)$/.exec(texto)
  return m ? { uf: m[1], pais: m[2] } : null
}

function paraOpcao(s) {
  const p = s?.placePrediction
  const principal = p?.structuredFormat?.mainText?.text
  const sec = lerSecundario(p?.structuredFormat?.secondaryText?.text)
  if (!p?.placeId || !principal || !sec) return null
  return { id: p.placeId, texto: `${principal} - ${sec.uf}`, secundario: sec.pais }
}

export async function buscarCidades(texto, { key, sessionToken, fetch: enviar = globalThis.fetch, signal } = {}) {
  try {
    const r = await enviar(`${BASE}/places:autocomplete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key },
      body: JSON.stringify({
        input: texto,
        includedPrimaryTypes: ['(cities)'],
        includedRegionCodes: ['br'],
        languageCode: IDIOMA,
        sessionToken,
      }),
      signal,
    })
    if (!r.ok) return { ok: false }
    const corpo = await r.json()
    return { ok: true, opcoes: (corpo.suggestions || []).map(paraOpcao).filter(Boolean) }
  } catch (e) {
    return falha(e)
  }
}

const componente = (lista, tipo) => lista.find((c) => c.types?.includes(tipo))

export async function detalhesCidade(placeId, { key, sessionToken, fetch: enviar = globalThis.fetch, signal } = {}) {
  try {
    const url = `${BASE}/places/${encodeURIComponent(placeId)}?languageCode=${IDIOMA}&sessionToken=${encodeURIComponent(sessionToken)}`
    const r = await enviar(url, {
      method: 'GET',
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'id,displayName,addressComponents,location' },
      signal,
    })
    if (!r.ok) return { ok: false }
    const d = await r.json()
    const comps = d.addressComponents || []
    const uf = componente(comps, 'administrative_area_level_1')?.shortText
    const pais = componente(comps, 'country')?.shortText
    const nome = d.displayName?.text
    const { latitude, longitude } = d.location || {}
    if (pais !== 'BR' || !/^[A-Z]{2}$/.test(uf || '') || !nome || typeof latitude !== 'number') return { ok: false }
    return {
      ok: true,
      local: { cidade: `${nome} - ${uf}`, cidade_nome: nome, uf, place_id: d.id || placeId, latitude, longitude },
    }
  } catch (e) {
    return falha(e)
  }
}

// Debounce + cancelamento: só a última digitação gera resultado; respostas antigas são ignoradas.
// aoResultado(null) = voltou ao ocioso; aoResultado({ ok, opcoes }) = resposta da busca vigente.
export function criarBusca({ buscar, aoResultado, aoIniciar, atraso = ATRASO_MS, minimo = MIN_LETRAS }) {
  let timer = null
  let controle = null
  let geracao = 0

  function cancelar() {
    clearTimeout(timer)
    timer = null
    controle?.abort()
    controle = null
    geracao++
  }

  function digitar(texto) {
    cancelar()
    const termo = String(texto || '').trim()
    if (termo.length < minimo) {
      aoResultado(null)
      return
    }
    const minha = geracao
    timer = setTimeout(async () => {
      controle = new AbortController()
      aoIniciar?.()
      const r = await buscar(termo, { signal: controle.signal })
      if (minha !== geracao || r.abortada) return
      aoResultado(r)
    }, atraso)
  }

  return { digitar, cancelar }
}
