<script setup>
import { computed } from 'vue'
// Progresso de leitura de um texto longo (0 a 100). No celular vira uma barra fina presa no topo (CSS).
const props = defineProps({ valor: { type: Number, default: 0 } })
const pct = computed(() => Math.round(Math.min(100, Math.max(0, props.valor || 0))))
</script>

<template>
  <div class="barra-leitura">
    <span class="barra-leitura__t">Você leu {{ pct }}%</span>
    <div
      class="barra-leitura__trilho"
      role="progressbar"
      aria-label="Progresso de leitura"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="pct"
      ><i :style="{ width: `${pct}%` }"></i
    ></div>
  </div>
</template>
