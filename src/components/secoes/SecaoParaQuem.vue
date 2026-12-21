<script setup>
// "É para você se" / "Ainda não é para você se" em fundo escuro (2 ListaFiltro; módulo de seção de src/lib/paginas.js).
import ListaFiltro from '../base/ListaFiltro.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, default: '' },
  titulo: { type: String, required: true },
  sim: { type: Object, required: true }, // { titulo, itens: [texto] }
  nao: { type: Object, required: true }, // { titulo, itens: [texto] }
})
</script>

<template>
  <section class="secao secao--escura secao-para-quem">
    <div class="container">
      <span v-if="rotulo" class="rotulo rotulo--amarelo rotulo--escuro">{{ rotulo }}</span>
      <h2 v-reveal>{{ titulo }}</h2>
      <div class="secao-para-quem__listas">
        <ListaFiltro v-reveal :titulo="sim.titulo" :itens="sim.itens" />
        <ListaFiltro v-reveal :titulo="nao.titulo" :itens="nao.itens" variante="nao" />
      </div>
    </div>
  </section>
</template>
