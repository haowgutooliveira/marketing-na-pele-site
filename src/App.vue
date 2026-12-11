<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import SkipLink from './components/base/SkipLink.vue'
import ConsentBanner from './components/base/ConsentBanner.vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { carregarTerceiros, lerConsentimento } from './lib/tracking.js'

const route = useRoute()
const reduzido = computed(() => !!route.meta?.semMenu)

function terceiros(consentimento) {
  carregarTerceiros({
    ga4Id: import.meta.env.VITE_GA4_ID,
    pixelId: import.meta.env.VITE_META_PIXEL_ID,
    consentimento,
    doc: document,
  })
}
onMounted(() => terceiros(lerConsentimento(window.localStorage)))
</script>

<template>
  <SkipLink />
  <SiteHeader :reduzido="reduzido" />
  <main id="conteudo" tabindex="-1"><RouterView /></main>
  <SiteFooter />
  <ConsentBanner @escolha="terceiros" />
</template>
