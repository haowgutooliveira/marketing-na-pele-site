<script setup>
// Seção única da tela Sobre (módulo de seção de src/lib/paginas.js). HTML idêntico ao da antiga SobreView.
import CtaButton from '../base/CtaButton.vue'
import FotoArtigo from '../base/FotoArtigo.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, required: true },
  titulo: { type: String, required: true },
  foto: { type: Object, required: true }, // { src, alt }
  lead: { type: String, required: true },
  texto: { type: String, required: true },
  // Só fatos confirmados. Vazio = o bloco não aparece (nada de história inventada).
  trajetoria: { type: Array, default: () => [] },
  cta: { type: Object, required: true }, // { texto, posicao }
})
</script>

<template>
  <section class="pagina container">
    <div class="grid-2 sobre-grid">
      <FotoArtigo
        v-reveal
        :src="foto.src"
        :alt="foto.alt"
        proporcao="3/4"
        :largura="900"
        :altura="1200"
        carregamento="eager"
      />
      <div>
        <span v-reveal class="rotulo">{{ rotulo }}</span>
        <h1 v-reveal>{{ titulo }}</h1>
        <p
          v-reveal
          class="lead"
          style="
            color: var(--tinta);
            font-family: var(--display);
            font-stretch: 90%;
            font-weight: 600;
            font-size: clamp(1.4rem, 2vw, 1.75rem);
            line-height: 1.2;
          "
          >{{ lead }}</p
        >
        <p v-reveal>{{ texto }}</p>
        <section v-if="trajetoria.length" data-teste="trajetoria">
          <h2>Trajetória</h2>
          <ul class="lista-simples"
            ><li v-for="t in trajetoria" :key="t">{{ t }}</li></ul
          >
        </section>
        <p v-reveal style="margin-top: 32px"><CtaButton :texto="cta.texto" :posicao="cta.posicao" /></p>
      </div>
    </div>
  </section>
</template>
