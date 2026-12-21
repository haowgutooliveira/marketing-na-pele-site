<script setup>
// Cards numerados do que a pessoa recebe. O item com destaque ganha o fundo escuro.
defineProps({ itens: { type: Array, required: true } }) // [{ numero, titulo, texto, destaque? }]
</script>

<template>
  <div class="cards-entrega">
    <article
      v-for="it in itens"
      :key="it.titulo"
      :class="['cards-entrega__item', { 'cards-entrega__item--destaque': it.destaque }]"
    >
      <span class="cards-entrega__n" aria-hidden="true">{{ it.numero }}</span>
      <h3>{{ it.titulo }}</h3>
      <p>{{ it.texto }}</p>
    </article>
  </div>
</template>
