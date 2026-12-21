<script setup>
// Jornada em abas: uma aba por etapa e um painel com "Para o seu cliente" e "Na sua agenda". No pré-render (servidor)
// e antes de o JS montar, as etapas aparecem em lista com todo o texto; as abas só ligam depois que o componente monta.
import { nextTick, onMounted, ref, useId } from 'vue'

const props = defineProps({
  titulo: { type: String, required: true }, // nome acessível do grupo de abas
  etapas: { type: Array, required: true }, // [{ nome, cliente, agenda }]
})

const base = useId()
const montado = ref(false)
const atual = ref(0)
const refs = ref([])
onMounted(() => {
  montado.value = true
})

const n = (i) => String(i + 1).padStart(2, '0')
const ir = async (i, foco = false) => {
  atual.value = (i + props.etapas.length) % props.etapas.length
  if (foco) {
    await nextTick()
    refs.value[atual.value]?.focus()
  }
}
const tecla = (e, i) => {
  const mapa = {
    ArrowRight: i + 1,
    ArrowLeft: i - 1,
    Home: 0,
    End: props.etapas.length - 1,
  }
  if (!(e.key in mapa)) return
  e.preventDefault()
  ir(mapa[e.key], true)
}
</script>

<template>
  <div v-if="etapas.length" class="jornada-abas">
    <ol v-if="!montado" class="jornada-abas__lista">
      <li v-for="(e, i) in etapas" :key="e.nome">
        <span class="jornada-abas__n">{{ n(i) }}</span>
        <strong>{{ e.nome }}</strong>
        <span>{{ e.cliente }}</span>
        <span>{{ e.agenda }}</span>
      </li>
    </ol>
    <template v-else>
      <div class="jornada-abas__abas" role="tablist" :aria-label="titulo">
        <button
          v-for="(e, i) in etapas"
          :id="`${base}-aba-${i}`"
          :key="e.nome"
          :ref="(el) => (refs[i] = el)"
          type="button"
          role="tab"
          class="jornada-abas__aba"
          :aria-selected="i === atual ? 'true' : 'false'"
          :aria-controls="`${base}-painel`"
          :tabindex="i === atual ? 0 : -1"
          @click="ir(i)"
          @keydown="tecla($event, i)"
        >
          <span class="jornada-abas__n">{{ n(i) }}</span><strong>{{ e.nome }}</strong>
        </button>
      </div>
      <div
        :id="`${base}-painel`"
        class="jornada-abas__painel"
        role="tabpanel"
        :aria-labelledby="`${base}-aba-${atual}`"
      >
        <p class="jornada-abas__titulo"
          ><span class="jornada-abas__n" aria-hidden="true">{{ n(atual) }}</span
          >{{ etapas[atual].nome }}</p
        >
        <div class="jornada-abas__bloco">
          <span class="jornada-abas__rotulo">Para o seu cliente</span>
          <p>{{ etapas[atual].cliente }}</p>
        </div>
        <div class="jornada-abas__bloco jornada-abas__bloco--escuro">
          <span class="jornada-abas__rotulo">Na sua agenda</span>
          <p>{{ etapas[atual].agenda }}</p>
        </div>
        <div class="jornada-abas__barra" aria-hidden="true"
          ><span v-for="(e, i) in etapas" :key="e.nome" :class="{ 'jornada-abas__barra--ativa': i <= atual }"></span
        ></div>
      </div>
    </template>
  </div>
</template>
