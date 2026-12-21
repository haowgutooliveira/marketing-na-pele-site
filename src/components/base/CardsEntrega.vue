<script setup>
// Cards do que a pessoa recebe. O item com destaque ganha o fundo escuro. `numero` e `entrega` são opcionais; os dois
// usam v-for sobre lista de 0 ou 1 item (em vez de v-if) para não deixar <!--v-if--> no HTML de quem não os usa.
defineProps({ itens: { type: Array, required: true } }) // [{ numero?, titulo, texto, destaque?, entrega? }]
const lista = (v) => (v ? [v] : [])
</script>

<template>
  <div class="cards-entrega">
    <article
      v-for="it in itens"
      :key="it.titulo"
      :class="['cards-entrega__item', { 'cards-entrega__item--destaque': it.destaque }]"
    >
      <span v-for="n in lista(it.numero)" :key="n" class="cards-entrega__n" aria-hidden="true">{{ n }}</span>
      <h3>{{ it.titulo }}</h3>
      <p>{{ it.texto }}</p>
      <p v-for="e in lista(it.entrega)" :key="e" class="cards-entrega__entrega"
        ><strong>Você recebe:</strong> {{ e }}</p
      >
    </article>
  </div>
</template>
