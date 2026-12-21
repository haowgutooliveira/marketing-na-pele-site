<script setup>
import { computed } from 'vue'
// Barra de progresso de um fluxo em etapas (ex.: formulário). Sem regra de negócio.
const props = defineProps({
  atual: { type: Number, required: true },
  total: { type: Number, required: true },
  nome: { type: String, default: '' },
})
const passo = computed(() => Math.min(Math.max(props.atual, 1), props.total))
const largura = computed(() => `${(passo.value / props.total) * 100}%`)
</script>

<template>
  <div class="progresso">
    <p class="progresso__texto"
      ><span>Etapa {{ passo }} de {{ total }}</span
      ><span v-if="nome">{{ nome }}</span></p
    >
    <div
      class="progresso__barra"
      role="progressbar"
      aria-label="Progresso"
      aria-valuemin="1"
      :aria-valuemax="total"
      :aria-valuenow="passo"
      :aria-valuetext="nome ? `Etapa ${passo} de ${total}: ${nome}` : `Etapa ${passo} de ${total}`"
      ><span :style="{ width: largura }"></span
    ></div>
  </div>
</template>
