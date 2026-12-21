<script setup>
// "Qual destas dúvidas é a sua hoje?": DuvidasEscolha em fundo claro; o id permite o link "#duvidas" (módulo de seção
// de src/lib/paginas.js).
import DuvidasEscolha from '../base/DuvidasEscolha.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, default: '' },
  titulo: { type: String, required: true },
  lead: { type: String, default: '' },
  duvidas: { type: Array, required: true }, // [{ texto, numero, secao, resposta }]
})
</script>

<template>
  <section id="duvidas" class="secao secao-duvidas">
    <div class="container">
      <div class="cab-home">
        <div>
          <span v-if="rotulo" class="rotulo">{{ rotulo }}</span>
          <h2 v-reveal>{{ titulo }}</h2>
        </div>
        <p v-if="lead" v-reveal class="lead">{{ lead }}</p>
      </div>
      <DuvidasEscolha :titulo="titulo" :duvidas="duvidas" />
    </div>
  </section>
</template>
