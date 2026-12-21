<script setup>
// A jornada do cliente em abas (JornadaAbas), em fundo escuro; o id permite o link "#jornada" (módulo de seção de
// src/lib/paginas.js).
import JornadaAbas from '../base/JornadaAbas.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, default: '' },
  titulo: { type: String, required: true },
  lead: { type: String, default: '' },
  etapas: { type: Array, required: true }, // [{ nome, cliente, agenda }]
})
</script>

<template>
  <section id="jornada" class="secao secao--escura secao-jornada">
    <div class="container">
      <div class="cab-home">
        <div>
          <span v-if="rotulo" class="rotulo rotulo--amarelo rotulo--escuro">{{ rotulo }}</span>
          <h2 v-reveal>{{ titulo }}</h2>
        </div>
        <p v-if="lead" v-reveal class="lead">{{ lead }}</p>
      </div>
      <JornadaAbas :titulo="titulo" :etapas="etapas" />
    </div>
  </section>
</template>
