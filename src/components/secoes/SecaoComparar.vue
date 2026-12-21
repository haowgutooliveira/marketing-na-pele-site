<script setup>
// Frase grande + colunas comparando ofertas (módulo de seção de src/lib/paginas.js). HTML idêntico ao da antiga DiagnosticoView.
// A classe do destaque vai por v-bind de objeto: :class vazio deixaria class="" no HTML e mudaria o golden.
import { vReveal } from '../../lib/reveal.js'

// slot padrão (opcional): fecho abaixo das colunas, ex.: frase com link para o formulário.
defineProps({
  frase: { type: String, required: true },
  fraseDestaque: { type: String, required: true }, // segunda parte da frase, em <span>
  colunas: { type: Array, required: true }, // [{ rotulo, titulo, simbolo, itens: [texto], destaque? }]
})
</script>

<template>
  <section class="secao">
    <div class="container">
      <p v-reveal class="frase-grande"
        >{{ frase }} <span>{{ fraseDestaque }}</span></p
      >
      <div class="comparar">
        <div v-for="c in colunas" :key="c.rotulo" v-reveal v-bind="c.destaque ? { class: 'comparar--azul' } : {}">
          <span class="mono-dim">{{ c.rotulo }}</span>
          <strong>{{ c.titulo }}</strong>
          <ul
            ><li v-for="item in c.itens" :key="item"
              ><span>{{ c.simbolo }}</span
              >{{ item }}</li
            ></ul
          >
        </div>
      </div>
      <slot />
    </div>
  </section>
</template>
