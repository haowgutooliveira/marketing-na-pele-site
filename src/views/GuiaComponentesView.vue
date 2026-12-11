<script setup>
import BaseButton from '../components/base/BaseButton.vue'
import CtaButton from '../components/base/CtaButton.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import BaseAlert from '../components/base/BaseAlert.vue'
import Breadcrumb from '../components/base/Breadcrumb.vue'
import { useSeo } from '../composables/useSeo.js'
useSeo({ titulo: 'Guia de componentes | Marketing na Pele', descricao: 'Kit de componentes do site.', caminho: '/guia-de-componentes', noindex: true })
</script>

<template>
  <section class="pagina container">
    <h1>Guia de componentes</h1>
    <h2>BaseButton</h2>
    <p>Botão ou link com variante. <BaseButton>Primário</BaseButton> <BaseButton variante="secundario">Secundário</BaseButton></p>
    <h2>CtaButton</h2>
    <p>Único CTA do site, sempre leva ao Raio-X. <CtaButton posicao="guia" /></p>
    <h2>BaseDetails</h2>
    <BaseDetails titulo="Pergunta de exemplo"><p>Resposta de exemplo.</p></BaseDetails>
    <h2>BaseAlert</h2>
    <BaseAlert tipo="erro">Mensagem de erro.</BaseAlert>
    <h2>Breadcrumb</h2>
    <Breadcrumb :items="[{ texto: 'Blog', to: '/blog' }, { texto: 'Artigo' }]" />
    <p>Também: SkipLink, TocSticky, ConsentBanner, ArticleCard e AuthorBox.</p>
  </section>
</template>
