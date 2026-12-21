<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import SkipLink from './components/base/SkipLink.vue'
import ConsentBanner from './components/base/ConsentBanner.vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { carregarTerceiros } from './lib/tracking.js'

const route = useRoute()
const reduzido = computed(() => !!route.meta?.semMenu)
// no /raio-x a barra reduzida ganha um botão que leva direto ao formulário (âncora da própria página)
const ctaForm = computed(() => route.meta?.ctaForm || '')

onMounted(() => carregarTerceiros({ gtmId: import.meta.env.VITE_GTM_ID, doc: document }))
</script>

<template>
  <SkipLink />
  <SiteHeader :reduzido="reduzido" :cta-form="ctaForm" />
  <main id="conteudo" tabindex="-1"><RouterView /></main>
  <SiteFooter />
  <ConsentBanner />
</template>
