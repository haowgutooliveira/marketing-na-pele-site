<script setup>
// Topo da tela Método (módulo de seção de src/lib/paginas.js). HTML idêntico ao da antiga MetodoView.
import PassosNumerados from '../base/PassosNumerados.vue'
import FotoArtigo from '../base/FotoArtigo.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, required: true },
  titulo: { type: String, required: true },
  lead: { type: String, required: true },
  foto: { type: Object, required: true }, // { src, alt }
  subtitulo: { type: String, required: true },
  passos: { type: Array, required: true }, // [{ titulo, texto }]
})
</script>

<template>
  <section class="pagina container metodo-topo">
    <span v-reveal class="rotulo">{{ rotulo }}</span>
    <div v-reveal class="blog-topo" style="margin-top: 24px">
      <h1>{{ titulo }}</h1>
      <p class="lead">{{ lead }}</p>
    </div>
    <div v-reveal style="margin-top: 56px"
      ><FotoArtigo :src="foto.src" :alt="foto.alt" proporcao="21/9" :largura="1600" :altura="686" carregamento="eager"
    /></div>
    <h2 v-reveal style="margin-top: 80px">{{ subtitulo }}</h2>
    <PassosNumerados v-reveal class="passos-num--duas" :itens="passos" />
  </section>
</template>
