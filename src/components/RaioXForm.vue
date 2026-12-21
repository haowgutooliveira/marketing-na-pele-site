<script setup>
import { reactive, ref, computed, nextTick } from 'vue'
import {
  validar,
  adicionarReferencia,
  mascararTelefone,
  MAX_REFERENCIAS,
  TIPOS,
  DORES,
  FATURAMENTOS,
  foraDoPerfil,
  ETAPAS,
  etapaDoCampo,
  validarEtapa,
} from '../lib/raioxForm.js'
import { urlEnvio } from '../lib/whatsapp.js'
import { negocio } from '../data/negocio.js'
import { track, lerConsentimento } from '../lib/tracking.js'
import { configSupabase, montarPayload, salvarLead } from '../lib/leads.js'
import { configPlaces } from '../lib/places.js'
import CidadeAutocomplete from './CidadeAutocomplete.vue'
import BaseButton from './base/BaseButton.vue'
import BaseAlert from './base/BaseAlert.vue'
import ProgressoEtapas from './base/ProgressoEtapas.vue'

const props = defineProps({
  origem: { type: String, default: '' },
  numero: { type: String, default: negocio.whatsapp },
  // { url, key } do Supabase; sem isso o formulário vai direto ao WhatsApp, sem gravar o lead
  supabase: { type: Object, default: () => configSupabase() },
  // { key } da Places API (Google); sem isso a cidade é texto livre, salva como não verificada
  places: { type: Object, default: () => configPlaces() },
})

const campos = [
  'nome',
  'insta',
  'tipo',
  'estilo',
  'cidade',
  'referencias',
  'faturamento',
  'dor',
  'telefone',
  'consentimento',
]
const f = reactive({
  nome: '',
  insta: '',
  tipo: '',
  estilo: '',
  cidade: '',
  dor: '',
  faturamento: '',
  telefone: '',
  referencias: [],
  local: null, // cidade escolhida na lista do Google
  consentimento: false,
  website: '', // honeypot: pessoas não veem nem preenchem
})
const triagem = ref(false) // faixa mais baixa: agradece sem prometer o Raio-X
const refTexto = ref('')
const erroRef = ref('')
const cheio = computed(() => f.referencias.length >= MAX_REFERENCIAS)
const erroRefVisivel = computed(() => erroRef.value || erros.value.referencias || '')
const erros = ref({})
const etapa = ref(1)
// Leva à etapa n e foca o campo pedido (ou o primeiro da etapa) depois que ela aparece.
async function irPara(n, campo) {
  etapa.value = Math.min(Math.max(n, 1), ETAPAS.length)
  await nextTick()
  if (campo) document.getElementById(`rx-${campo}`)?.focus()
}
async function avancar() {
  if (etapa.value === 2 && refTexto.value.trim()) confirmarRef()
  const r = validarEtapa(f, etapa.value, { exigirLista: listaAtiva.value })
  erros.value = r.erros
  if (!r.ok)
    return irPara(
      etapa.value,
      ETAPAS[etapa.value - 1].campos.find((c) => r.erros[c]),
    )
  irPara(etapa.value + 1, ETAPAS[etapa.value].campos[0])
}
const voltar = () => irPara(etapa.value - 1)
defineExpose({ irPara })
const envio = ref(null)
const salvando = ref(false)
const falha = ref('') // '' | 'erro' | 'duplicado'
const aviso = ref('')
// A lista vale enquanto o Google responde; se falhar, vira texto livre (não verificado)
const listaAtiva = ref(!!props.places)
let iniciou = false

function aoEditar() {
  if (iniciou) return
  iniciou = true
  track('iniciar_raio_x', { origem: props.origem })
}

// Confirma o que está no campo: aceita vários @ colados (espaço, vírgula ou linha).
function confirmarRef() {
  erroRef.value = ''
  for (const t of refTexto.value.split(/[\s,;]+/).filter(Boolean)) {
    const r = adicionarReferencia(f.referencias, t)
    f.referencias = r.lista
    if (r.erro) {
      erroRef.value = r.erro
      break
    }
  }
  refTexto.value = erroRef.value ? refTexto.value : ''
  if (!erroRef.value) delete erros.value.referencias
}
// Espaço, vírgula ou ponto e vírgula no fim do texto confirmam o perfil (vale também no teclado do celular).
function aoDigitarRef() {
  erroRef.value = ''
  if (/[\s,;]$/.test(refTexto.value)) confirmarRef()
}
function aoTeclarRef(e) {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault()
    confirmarRef()
  } else if (e.key === 'Backspace' && !refTexto.value && f.referencias.length) {
    f.referencias = f.referencias.slice(0, -1)
  }
}
async function removerRef(i) {
  f.referencias = f.referencias.filter((_, k) => k !== i)
  erroRef.value = ''
  await nextTick()
  document.getElementById('rx-referencias')?.focus()
}

// Aplica a máscara a cada edição, mantendo o cursor no mesmo dígito.
function aoDigitarTelefone(e) {
  const el = e.target
  const bruto = el.value
  const contar = (t) => t.replace(/\D/g, '').length
  const cresceu = contar(bruto) - contar(f.telefone)
  let digitos = bruto.replace(/\D/g, '')
  let k = contar(bruto.slice(0, el.selectionStart ?? bruto.length))
  // Backspace sobre um separador: remove o dígito anterior em vez de travar
  if (e.inputType?.startsWith('delete') && cresceu === 0 && k > 0) {
    digitos = digitos.slice(0, k - 1) + digitos.slice(k)
    k -= 1
  }
  const emBloco = cresceu > 1
  const mascarado = mascararTelefone(digitos, { permitirDDI: emBloco })
  f.telefone = mascarado
  el.value = mascarado
  let pos = mascarado.length
  if (!emBloco) {
    let vistos = 0
    pos = 0
    while (pos < mascarado.length && vistos < k) if (/\d/.test(mascarado[pos++])) vistos++
  }
  el.setSelectionRange(pos, pos)
}

async function enviar() {
  if (refTexto.value.trim()) confirmarRef()
  if (envio.value || salvando.value) return // CI-12 e CI-03: envio duplo
  falha.value = ''
  const r = validar(f, { exigirLista: listaAtiva.value })
  erros.value = r.erros
  if (!r.ok) {
    const primeiro = campos.find((c) => r.erros[c])
    return irPara(etapaDoCampo(primeiro), primeiro)
  }
  etapa.value = ETAPAS.length
  if (f.website) {
    // bot: mostra o sucesso sem gravar nem medir
    envio.value = urlEnvio(r.dados, { numero: props.numero, origem: props.origem })
    return
  }
  if (props.supabase) {
    salvando.value = true
    let res
    try {
      res = await salvarLead(montarPayload(r.dados, { origem: props.origem }), props.supabase)
    } catch {
      res = { ok: false, motivo: 'erro' }
    } finally {
      salvando.value = false
    }
    if (!res.ok) {
      falha.value = res.motivo
      return
    }
  }
  if (foraDoPerfil(r.dados.faturamento)) {
    triagem.value = true
    track('enviar_raio_x_triagem')
    return
  }
  envio.value = urlEnvio(r.dados, { numero: props.numero, origem: props.origem })
  // a faixa de faturamento só vai à medição com aceite no aviso (o GTM carrega sempre)
  const aceitou = lerConsentimento(window.localStorage) === 'aceito'
  track('enviar_raio_x', { origem: props.origem, ...(aceitou && { faturamento: f.faturamento }) })
}

// Canal para quem já tem pedido: WhatsApp do negócio, ou o direct se não houver número.
const canalContato = computed(() => (props.numero ? `https://wa.me/${props.numero}` : negocio.instagramDm))

async function copiar() {
  try {
    await navigator.clipboard.writeText(envio.value.mensagem)
    aviso.value = 'Mensagem copiada. Agora cole no direct.'
  } catch {
    aviso.value = 'Não foi possível copiar automaticamente. Selecione o texto acima e copie manualmente.'
  }
}

const descreve = (c) => (erros.value[c] ? `erro-${c}` : undefined)
</script>

<template>
  <div class="raiox">
    <form
      v-show="!envio && !triagem"
      novalidate
      class="form"
      @submit.prevent="enviar"
      @input="aoEditar"
      @change="aoEditar"
    >
      <ProgressoEtapas :atual="etapa" :total="ETAPAS.length" :nome="ETAPAS[etapa - 1].nome" />
      <fieldset v-show="etapa === 1" class="form__etapa"
        ><legend class="form__legenda">{{ ETAPAS[0].nome }}</legend>
        <div class="form__linha">
          <div class="campo">
            <label for="rx-nome">Seu nome</label>
            <input
              id="rx-nome"
              maxlength="120"
              v-model="f.nome"
              autocomplete="name"
              :aria-invalid="erros.nome ? 'true' : undefined"
              :aria-describedby="descreve('nome')"
            />
            <p v-if="erros.nome" id="erro-nome" class="erro">{{ erros.nome }}</p>
          </div>
          <div class="campo">
            <label for="rx-insta">Seu @ no Instagram</label>
            <input
              id="rx-insta"
              v-model="f.insta"
              placeholder="@seuperfil"
              autocapitalize="none"
              :aria-invalid="erros.insta ? 'true' : undefined"
              :aria-describedby="descreve('insta')"
            />
            <p v-if="erros.insta" id="erro-insta" class="erro">{{ erros.insta }}</p>
          </div>
        </div>
        <div class="form__linha">
          <div class="campo">
            <label for="rx-tipo">Você é</label>
            <select
              id="rx-tipo"
              v-model="f.tipo"
              :aria-invalid="erros.tipo ? 'true' : undefined"
              :aria-describedby="descreve('tipo')"
            >
              <option value="">Selecione</option>
              <option v-for="t in TIPOS" :key="t">{{ t }}</option>
            </select>
            <p v-if="erros.tipo" id="erro-tipo" class="erro">{{ erros.tipo }}</p>
          </div>
          <div class="campo">
            <label for="rx-estilo">Seu estilo principal</label>
            <input
              id="rx-estilo"
              maxlength="120"
              v-model="f.estilo"
              placeholder="fineline, realismo, blackwork..."
              :aria-invalid="erros.estilo ? 'true' : undefined"
              :aria-describedby="descreve('estilo')"
            />
            <p v-if="erros.estilo" id="erro-estilo" class="erro">{{ erros.estilo }}</p>
          </div>
        </div>
      </fieldset>
      <fieldset v-show="etapa === 2" class="form__etapa"
        ><legend class="form__legenda">{{ ETAPAS[1].nome }}</legend>
        <div class="campo">
          <label for="rx-referencias">Perfis do seu mercado (de 3 a {{ MAX_REFERENCIAS }})</label>
          <p id="dica-ref" class="dica"
            >Tatuadores ou estúdios que você acompanha. Digite o @ e aperte Enter, espaço, vírgula ou ponto e
            vírgula.</p
          >
          <div class="chips-ref" :class="{ 'chips-ref--erro': erroRefVisivel }">
            <div v-for="(r, i) in f.referencias" :key="r" class="chip" data-teste="chip">
              <span>{{ r }}</span>
              <button type="button" :aria-label="`Remover ${r}`" @click="removerRef(i)">×</button>
            </div>
            <input
              id="rx-referencias"
              v-model="refTexto"
              :disabled="cheio"
              :placeholder="cheio ? 'Limite atingido' : '@perfil'"
              autocapitalize="none"
              autocomplete="off"
              :aria-invalid="erroRefVisivel ? 'true' : undefined"
              :aria-describedby="erroRefVisivel ? 'erro-referencias dica-ref' : 'dica-ref'"
              @keydown="aoTeclarRef"
              @paste="$nextTick(confirmarRef)"
              @input="aoDigitarRef"
            />
            <button
              type="button"
              class="chips-ref__add"
              data-teste="adicionar-ref"
              :disabled="cheio"
              @click="confirmarRef"
              >Adicionar</button
            >
          </div>
          <p data-teste="contador" class="dica">{{ f.referencias.length }} de {{ MAX_REFERENCIAS }} perfis</p>
          <p v-if="cheio" data-teste="status-ref" role="status" class="dica"
            >Você chegou ao limite de {{ MAX_REFERENCIAS }} perfis. Remova um para trocar.</p
          >
          <p v-if="erroRefVisivel" id="erro-referencias" role="alert" class="erro">{{ erroRefVisivel }}</p>
        </div>
        <div class="form__linha">
          <div class="campo">
            <label for="rx-cidade">Cidade e estado</label>
            <CidadeAutocomplete
              id="rx-cidade"
              v-model="f.cidade"
              :places="props.places"
              maxlength="120"
              autocomplete="address-level2"
              :aria-invalid="erros.cidade ? 'true' : undefined"
              :aria-describedby="descreve('cidade')"
              @update:local="f.local = $event"
              @indisponivel="listaAtiva = false"
            />
            <p v-if="erros.cidade" id="erro-cidade" class="erro">{{ erros.cidade }}</p>
          </div>
          <div class="campo">
            <label for="rx-faturamento">Faturamento mensal</label>
            <select
              id="rx-faturamento"
              v-model="f.faturamento"
              :aria-invalid="erros.faturamento ? 'true' : undefined"
              :aria-describedby="descreve('faturamento')"
            >
              <option value="">Selecione</option>
              <option v-for="x in FATURAMENTOS" :key="x">{{ x }}</option>
            </select>
            <p v-if="erros.faturamento" id="erro-faturamento" class="erro">{{ erros.faturamento }}</p>
          </div>
        </div>
        <div class="campo">
          <label for="rx-dor">O que mais incomoda hoje</label>
          <select
            id="rx-dor"
            v-model="f.dor"
            :aria-invalid="erros.dor ? 'true' : undefined"
            :aria-describedby="descreve('dor')"
          >
            <option value="">Selecione</option>
            <option v-for="d in DORES" :key="d">{{ d }}</option>
          </select>
          <p v-if="erros.dor" id="erro-dor" class="erro">{{ erros.dor }}</p>
        </div>
      </fieldset>
      <fieldset v-show="etapa === 3" class="form__etapa"
        ><legend class="form__legenda">{{ ETAPAS[2].nome }}</legend>
        <div class="campo">
          <label for="rx-telefone">WhatsApp (com DDD)</label>
          <input
            id="rx-telefone"
            :value="f.telefone"
            type="tel"
            inputmode="tel"
            placeholder="(11) 9 9999 9999"
            autocomplete="tel"
            :aria-invalid="erros.telefone ? 'true' : undefined"
            :aria-describedby="descreve('telefone') || 'dica-telefone'"
            @input="aoDigitarTelefone"
          />
          <p id="dica-telefone" class="dica">Usamos só para enviar o seu Raio-X.</p>
          <p v-if="erros.telefone" id="erro-telefone" class="erro">{{ erros.telefone }}</p>
        </div>
        <div class="campo campo--check">
          <input
            id="rx-consentimento"
            v-model="f.consentimento"
            type="checkbox"
            :aria-invalid="erros.consentimento ? 'true' : undefined"
            :aria-describedby="descreve('consentimento')"
          />
          <label for="rx-consentimento"
            >Concordo em compartilhar esses dados com a Marketing na Pele para receber o Raio-X e para contato sobre
            ele. Posso pedir a exclusão a qualquer momento.
            <RouterLink to="/privacidade">Privacidade</RouterLink></label
          >
        </div>
        <p v-if="erros.consentimento" id="erro-consentimento" class="erro">{{ erros.consentimento }}</p>
      </fieldset>
      <div class="campo-hp" aria-hidden="true">
        <label for="rx-confirma-x">Não preencha este campo</label>
        <input
          id="rx-confirma-x"
          v-model="f.website"
          name="rx_confirma_x"
          data-teste="honeypot"
          tabindex="-1"
          autocomplete="off"
        />
      </div>
      <BaseAlert v-if="falha === 'erro'" tipo="erro" data-teste="erro-envio">
        <p>Não conseguimos enviar agora. Seus dados continuam aqui. Tente de novo ou fale com a gente pelo direct.</p>
        <div class="sucesso__acoes">
          <BaseButton data-teste="tentar-de-novo" @click="enviar">Tentar de novo</BaseButton>
          <BaseButton variante="secundario" :href="negocio.instagramDm" target="_blank" rel="noopener"
            >Chamar no direct do {{ negocio.instagramHandle }}</BaseButton
          >
        </div>
      </BaseAlert>
      <BaseAlert v-if="falha === 'duplicado'" tipo="info" data-teste="duplicado">
        <p
          >Já recebemos um pedido com esse WhatsApp. Fale com a gente pelo canal abaixo para acompanhar o seu Raio-X.</p
        >
        <BaseButton :href="canalContato" target="_blank" rel="noopener">Falar com a gente</BaseButton>
      </BaseAlert>
      <div class="form__nav">
        <BaseButton v-if="etapa > 1" variante="secundario" class="btn--sem-seta" data-teste="voltar" @click="voltar"
          >Voltar</BaseButton
        >
        <BaseButton v-if="etapa < ETAPAS.length" data-teste="continuar" @click="avancar">Continuar</BaseButton>
        <BaseButton v-show="etapa === ETAPAS.length" type="submit" :desabilitado="salvando">{{
          salvando ? 'Enviando...' : 'Quero meu Raio-X'
        }}</BaseButton>
      </div>
    </form>

    <section v-if="triagem" class="sucesso" data-teste="triagem" aria-labelledby="titulo-triagem">
      <h2 id="titulo-triagem">Recebemos os seus dados.</h2>
      <p>Retornamos pelo WhatsApp que você informou.</p>
    </section>

    <section v-if="envio" class="sucesso" data-teste="sucesso" aria-labelledby="titulo-sucesso">
      <h2 id="titulo-sucesso">Quase lá. Falta só enviar a sua aplicação.</h2>
      <ol>
        <li>Envie a mensagem abaixo para a gente.</li>
        <li>Analisamos o seu perfil público em até {{ negocio.prazoRaioX }}.</li>
        <li>Você recebe os 3 achados e marcamos uma conversa de 20 minutos.</li>
      </ol>
      <template v-if="envio.tipo === 'whatsapp'">
        <BaseButton :href="envio.url" target="_blank" rel="noopener">Enviar pelo WhatsApp</BaseButton>
      </template>
      <template v-else>
        <pre class="mensagem" data-teste="mensagem">{{ envio.mensagem }}</pre>
        <div class="sucesso__acoes">
          <BaseButton data-teste="copiar" @click="copiar">Copiar mensagem</BaseButton>
          <BaseButton variante="secundario" :href="envio.url" target="_blank" rel="noopener"
            >Abrir direct do {{ negocio.instagramHandle }}</BaseButton
          >
        </div>
        <p v-if="aviso" role="status" class="dica">{{ aviso }}</p>
      </template>
    </section>
  </div>
</template>
