<script setup>
// "Por que a gente": pilares em CardsEntrega e a lista do que a gente não faz (módulo de seção de src/lib/paginas.js).
import CardsEntrega from '../base/CardsEntrega.vue'
import ListaFiltro from '../base/ListaFiltro.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, default: '' },
  titulo: { type: String, required: true },
  lead: { type: String, default: '' },
  itens: { type: Array, required: true }, // [{ numero, titulo, texto, destaque? }]
  sem: { type: Object, default: null }, // { titulo, itens: [texto] } → ListaFiltro variante "nao"
})
</script>

<template>
  <section class="secao secao-diferenciais">
    <div class="container">
      <div class="cab-home">
        <div>
          <span v-if="rotulo" class="rotulo">{{ rotulo }}</span>
          <h2 v-reveal>{{ titulo }}</h2>
        </div>
        <p v-if="lead" v-reveal class="lead">{{ lead }}</p>
      </div>
      <CardsEntrega v-reveal :itens="itens" />
      <ListaFiltro v-if="sem" :titulo="sem.titulo" :itens="sem.itens" variante="nao" />
    </div>
  </section>
</template>
