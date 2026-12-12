<script setup>
// Campo de texto com lista de sugestões (padrão ARIA combobox + listbox). Sem regra de negócio:
// quem usa busca as opções e decide o que fazer ao escolher. Atributos (maxlength, aria-*,
// autocomplete) vão para o <input>, não para a raiz.
import { computed, ref, useId, useTemplateRef } from 'vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  id: { type: String, default: '' },
  modelValue: { type: String, default: '' },
  // [{ id, texto, secundario? }]
  opcoes: { type: Array, default: () => [] },
  carregando: { type: Boolean, default: false },
  semResultados: { type: Boolean, default: false },
  mensagemSemResultados: { type: String, default: 'Nenhum resultado' },
  mensagemCarregando: { type: String, default: 'Buscando...' },
  erro: { type: String, default: '' },
  rotuloLimpar: { type: String, default: 'Limpar' },
  selo: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue', 'selecionar', 'limpar'])

const input = useTemplateRef('input')
const idAuto = useId()
const base = computed(() => props.id || `ac-${idAuto}`)
const idLista = computed(() => `${base.value}-lista`)
const idOpcao = (i) => `${base.value}-op-${i}`

const aberto = ref(false)
const ativo = ref(-1)

const mensagem = computed(() => {
  if (props.erro) return props.erro
  if (props.carregando) return props.mensagemCarregando
  if (props.semResultados && !props.opcoes.length) return props.mensagemSemResultados
  return ''
})
const comLista = computed(() => aberto.value && props.opcoes.length > 0)
const painelVisivel = computed(() => aberto.value && (props.opcoes.length > 0 || !!mensagem.value))
const anuncio = computed(() => {
  const n = props.opcoes.length
  if (!aberto.value || !n) return ''
  return `${n} ${n === 1 ? 'resultado' : 'resultados'}`
})

function aoDigitar(e) {
  aberto.value = true
  ativo.value = -1
  emit('update:modelValue', e.target.value)
}
function aoFocar() {
  aberto.value = true
}
function fechar() {
  aberto.value = false
  ativo.value = -1
}
function escolher(opcao) {
  emit('selecionar', opcao)
  fechar()
}
function aoTeclar(e) {
  const n = props.opcoes.length
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!n) return
    e.preventDefault()
    aberto.value = true
    const passo = e.key === 'ArrowDown' ? 1 : -1
    ativo.value = ativo.value === -1 ? (passo === 1 ? 0 : n - 1) : (ativo.value + passo + n) % n
  } else if (e.key === 'Enter') {
    if (!comLista.value) return
    e.preventDefault() // com a lista aberta, Enter nunca envia o formulário
    if (ativo.value >= 0) escolher(props.opcoes[ativo.value])
  } else if (e.key === 'Escape') {
    if (aberto.value) e.preventDefault()
    fechar()
  } else if (e.key === 'Tab') {
    fechar()
  }
}
function limpar() {
  emit('limpar')
  input.value?.focus()
}
</script>

<template>
  <div class="autocomplete">
    <div class="autocomplete__campo">
      <input
        :id="base"
        ref="input"
        v-bind="$attrs"
        :value="modelValue"
        type="text"
        role="combobox"
        aria-autocomplete="list"
        :aria-expanded="comLista ? 'true' : 'false'"
        :aria-controls="idLista"
        :aria-activedescendant="comLista && ativo >= 0 ? idOpcao(ativo) : undefined"
        autocomplete="off"
        @input="aoDigitar"
        @focus="aoFocar"
        @blur="fechar"
        @keydown="aoTeclar"
      />
      <button
        v-if="modelValue"
        type="button"
        class="autocomplete__limpar"
        data-teste="limpar"
        :aria-label="rotuloLimpar"
        @click="limpar"
        >×</button
      >
    </div>
    <div v-if="painelVisivel" class="autocomplete__painel">
      <ul v-if="comLista" :id="idLista" role="listbox" class="autocomplete__lista">
        <li
          v-for="(o, i) in opcoes"
          :id="idOpcao(i)"
          :key="o.id"
          role="option"
          :aria-selected="i === ativo ? 'true' : 'false'"
          :class="{ 'autocomplete__opcao--ativa': i === ativo }"
          class="autocomplete__opcao"
          @mousedown.prevent
          @click="escolher(o)"
        >
          <span>{{ o.texto }}</span>
          <small v-if="o.secundario">{{ o.secundario }}</small>
        </li>
      </ul>
      <p v-if="mensagem" role="status" class="autocomplete__estado" data-teste="estado">{{ mensagem }}</p>
      <p v-if="selo" class="autocomplete__selo" data-teste="selo">{{ selo }}</p>
    </div>
    <span class="autocomplete__anuncio" aria-live="polite">{{ anuncio }}</span>
  </div>
</template>
