<script setup>
// Campo "Cidade e estado" com sugestões do Google (Places API New). Compõe o BaseAutocomplete.
// Emite `update:local` com { cidade, cidade_nome, uf, place_id, latitude, longitude } ao escolher,
// ou null quando o texto muda. Se o Google falhar, emite `indisponivel` e o campo segue como texto livre.
import { computed, onBeforeUnmount, ref } from 'vue'
import BaseAutocomplete from './base/BaseAutocomplete.vue'
import { buscarCidades, detalhesCidade, criarBusca, novoSessionToken, ATRASO_MS } from '../lib/places.js'

const props = defineProps({
  id: { type: String, default: 'rx-cidade' },
  modelValue: { type: String, default: '' },
  // { key } da Places API; sem isso o campo é texto livre
  places: { type: Object, default: null },
})
const emit = defineEmits(['update:modelValue', 'update:local', 'indisponivel'])

const MSG_INDISPONIVEL = 'Busca indisponível. Digite a sua cidade e estado.'

const opcoes = ref([])
const carregando = ref(false)
const semResultados = ref(false)
const erro = ref('')
let sessionToken = novoSessionToken()

const busca = criarBusca({
  atraso: props.places?.atraso ?? ATRASO_MS,
  buscar: (texto, { signal }) => buscarCidades(texto, { key: props.places.key, sessionToken, signal }),
  aoIniciar: () => {
    carregando.value = true
  },
  aoResultado: (r) => {
    carregando.value = false
    semResultados.value = false
    if (!r) {
      opcoes.value = []
    } else if (r.ok) {
      opcoes.value = r.opcoes
      semResultados.value = r.opcoes.length === 0
    } else {
      opcoes.value = []
      falhar()
    }
  },
})
onBeforeUnmount(() => busca.cancelar())

function falhar() {
  erro.value = MSG_INDISPONIVEL
  emit('indisponivel')
}

function aoDigitar(texto) {
  emit('update:modelValue', texto)
  emit('update:local', null) // editar descarta a escolha anterior
  if (props.places && !erro.value) busca.digitar(texto)
}

async function aoEscolher(opcao) {
  busca.cancelar()
  carregando.value = false
  opcoes.value = []
  const r = await detalhesCidade(opcao.id, { key: props.places.key, sessionToken })
  sessionToken = novoSessionToken() // sessão encerrada: a próxima digitação começa outra
  if (r.ok) {
    emit('update:modelValue', r.local.cidade)
    emit('update:local', r.local)
  } else {
    emit('update:modelValue', opcao.texto)
    falhar()
  }
}

function aoLimpar() {
  busca.cancelar()
  opcoes.value = []
  semResultados.value = false
  emit('update:modelValue', '')
  emit('update:local', null)
}

const selo = computed(() => (props.places ? 'Powered by Google' : ''))
</script>

<template>
  <BaseAutocomplete
    :id="id"
    :model-value="modelValue"
    :opcoes="opcoes"
    :carregando="carregando"
    :sem-resultados="semResultados"
    mensagem-sem-resultados="Nenhuma cidade encontrada"
    :erro="erro"
    :selo="selo"
    rotulo-limpar="Limpar cidade"
    @update:model-value="aoDigitar"
    @selecionar="aoEscolher"
    @limpar="aoLimpar"
  />
</template>
