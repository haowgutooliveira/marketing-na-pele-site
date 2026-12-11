<script setup>
import CtaButton from '../components/base/CtaButton.vue'
import FotoArtigo from '../components/base/FotoArtigo.vue'
import { guto } from '../data/guto.js'
import { FOTO_GUTO } from '../data/fotos.js'
import { vReveal } from '../lib/reveal.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({
  titulo: 'Sobre o Guto Oliveira | Marketing na Pele',
  descricao: 'Guto Oliveira é o fundador da Marketing na Pele e quem atende cada cliente.',
  caminho: '/sobre',
})
</script>

<template>
  <section class="pagina container">
    <div class="grid-2 sobre-grid">
      <FotoArtigo
        v-reveal
        :src="FOTO_GUTO.src"
        :alt="FOTO_GUTO.alt"
        proporcao="3/4"
        :largura="900"
        :altura="1200"
        carregamento="eager"
      />
      <div>
        <span v-reveal class="rotulo">Sobre</span>
        <h1 v-reveal>Guto Oliveira</h1>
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
          >Fundador da Marketing na Pele e a pessoa que atende cada cliente, do primeiro Raio-X ao acompanhamento do
          projeto.</p
        >
        <p v-reveal
          >A Marketing na Pele nasceu Para tatuadores, body piercers e estúdios de tatuagem terem uma Agenda cheia e
          previsível com o cliente certo, a partir de dados e não de palpite.</p
        >
        <section v-if="guto.trajetoria.length" data-teste="trajetoria">
          <h2>Trajetória</h2>
          <ul class="lista-simples"
            ><li v-for="t in guto.trajetoria" :key="t">{{ t }}</li></ul
          >
        </section>
        <p v-reveal style="margin-top: 32px"><CtaButton texto="Pedir o meu Raio-X" posicao="fim" /></p>
      </div>
    </div>
  </section>
</template>
