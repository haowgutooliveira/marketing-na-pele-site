<script setup>
import CtaButton from '../components/base/CtaButton.vue'
import { guto } from '../data/guto.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({ titulo: 'Sobre o Guto Oliveira | Marketing na Pele', descricao: 'Guto Oliveira é o fundador da Marketing na Pele e quem atende cada cliente.', caminho: '/sobre' })
</script>

<template>
  <section class="pagina leitura">
    <span class="eyebrow">Sobre</span>
    <h1>Guto Oliveira</h1>
    <img v-if="guto.foto" :src="guto.foto" alt="Guto Oliveira" width="240" height="240" />
    <p class="lead">Fundador da Marketing na Pele e a pessoa que atende cada cliente, do primeiro Raio-X ao acompanhamento do projeto.</p>
    <p>A Marketing na Pele nasceu para tatuadores, body piercers e estúdios terem uma agenda previsível com o cliente certo, a partir de dados e não de palpite.</p>
    <section v-if="guto.trajetoria.length" data-teste="trajetoria">
      <h2>Trajetória</h2>
      <ul class="lista-simples"><li v-for="t in guto.trajetoria" :key="t">{{ t }}</li></ul>
    </section>
    <p style="margin: 28px 0"><CtaButton texto="Pedir o meu Raio-X" posicao="fim" /></p>
  </section>
</template>
