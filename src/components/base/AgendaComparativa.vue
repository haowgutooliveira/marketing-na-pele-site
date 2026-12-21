<script setup>
// Cartão de agenda que alterna entre estados (ex.: "Hoje" e "Com o perfil certo"). A grade é ilustrativa
// (aria-hidden); quem usa leitor de tela recebe a legenda do estado, anunciada em role="status".
import { computed, ref } from 'vue'

const props = defineProps({
  titulo: { type: String, required: true },
  // [{ rotulo, titulo, texto, semanas: [[1, 0, ...], ...] }]: 1 = dia com sessão marcada
  estados: { type: Array, required: true },
  dias: { type: Array, default: () => ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'] },
  nota: { type: String, default: '' },
})

const atual = ref(0)
const estado = computed(() => props.estados[atual.value])
</script>

<template>
  <div v-if="estados.length" :class="['agenda-comp', `agenda-comp--estado-${atual + 1}`]">
    <div class="agenda-comp__topo">
      <p class="agenda-comp__titulo">{{ titulo }}</p>
      <div class="agenda-comp__botoes" role="group" :aria-label="`Comparar: ${titulo}`">
        <button
          v-for="(e, i) in estados"
          :key="e.rotulo"
          type="button"
          class="agenda-comp__botao"
          :aria-pressed="i === atual ? 'true' : 'false'"
          @click="atual = i"
          >{{ e.rotulo }}</button
        >
      </div>
    </div>
    <div class="agenda-comp__grade" aria-hidden="true">
      <div class="agenda-comp__linha agenda-comp__linha--dias">
        <span></span><span v-for="d in dias" :key="d">{{ d }}</span>
      </div>
      <div v-for="(sem, s) in estado.semanas" :key="s" class="agenda-comp__linha">
        <span>Sem {{ s + 1 }}</span>
        <span
          v-for="(marcado, d) in sem"
          :key="d"
          :class="['agenda-comp__dia', { 'agenda-comp__dia--marcado': marcado }]"
        ></span>
      </div>
    </div>
    <div class="agenda-comp__legenda" role="status">
      <strong>{{ estado.titulo }}</strong>
      <span>{{ estado.texto }}</span>
    </div>
    <p v-if="nota" class="agenda-comp__nota">{{ nota }}</p>
  </div>
</template>
