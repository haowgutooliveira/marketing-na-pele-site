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

onMounted(() => carregarTerceiros({ gtmId: import.meta.env.VITE_GTM_ID, doc: document }))
</script>

<template>
  <SkipLink />
  <SiteHeader :reduzido="reduzido" />
  <main id="conteudo" tabindex="-1"><RouterView /></main>
  <SiteFooter />
  <ConsentBanner />
</template>
