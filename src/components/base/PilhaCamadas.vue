<script setup>
// Cards numerados e escalonados (cada um recuado em relação ao anterior). O item com destaque fica amarelo.
defineProps({
  camadas: { type: Array, required: true }, // [{ numero, titulo, texto, destaque? }]
})
</script>

<template>
  <ol v-if="camadas.length" class="pilha-camadas">
    <li
      v-for="c in camadas"
      :key="c.numero"
      :class="['pilha-camadas__item', { 'pilha-camadas__item--destaque': c.destaque }]"
    >
      <strong class="pilha-camadas__n" aria-hidden="true">{{ c.numero }}</strong>
      <span
        ><strong class="pilha-camadas__titulo">{{ c.titulo }}</strong
        ><span class="pilha-camadas__texto">{{ c.texto }}</span></span
      >
    </li>
  </ol>
</template>
