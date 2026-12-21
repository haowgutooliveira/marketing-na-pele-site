<script setup>
// Passos de um caminho em cards (lista ordenada). O passo com destaque ganha o fundo amarelo; a ação de cada passo
// (botão ou link) vem pelo slot "acao", que recebe { passo, indice }.
defineProps({
  passos: { type: Array, required: true }, // [{ selo?, meta, titulo, texto, destaque? }]
})
</script>

<template>
  <ol class="cards-caminho">
    <li
      v-for="(p, i) in passos"
      :key="p.titulo"
      :class="['cards-caminho__passo', { 'cards-caminho__passo--destaque': p.destaque }]"
    >
      <span v-if="p.selo" class="cards-caminho__selo">{{ p.selo }}</span>
      <span class="cards-caminho__meta">{{ p.meta }}</span>
      <h3>{{ p.titulo }}</h3>
      <p>{{ p.texto }}</p>
      <div v-if="$slots.acao" class="cards-caminho__acao"><slot name="acao" :passo="p" :indice="i" /></div>
    </li>
  </ol>
</template>
