<script setup>
// As fases do método em cards, cada uma com a linha "Você recebe:", em fundo azul (módulo de seção de src/lib/paginas.js).
import CardsEntrega from '../base/CardsEntrega.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, default: '' },
  titulo: { type: String, required: true },
  itens: { type: Array, required: true }, // [{ numero, titulo, texto, entrega, destaque? }]
})
</script>

<template>
  <section class="secao secao--azul secao-fases">
    <div class="container">
      <span v-if="rotulo" class="rotulo rotulo--amarelo">{{ rotulo }}</span>
      <h2 v-reveal>{{ titulo }}</h2>
      <CardsEntrega v-reveal :itens="itens" />
    </div>
  </section>
</template>
