<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import Breadcrumb from '../components/base/Breadcrumb.vue'
import TocSticky from '../components/base/TocSticky.vue'
import CtaButton from '../components/base/CtaButton.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import AuthorBox from '../components/base/AuthorBox.vue'
import ArticleCard from '../components/base/ArticleCard.vue'
import NotFoundView from './NotFoundView.vue'
import { artigos, artigoPorSlug } from '../content/index.js'
import { PILARES, CTA_POR_PILAR, relacionados } from '../data/pilares.js'
import { useSeo, cfgSeo } from '../composables/useSeo.js'
import { schemaArtigo, schemaFaq, schemaBreadcrumb } from '../lib/seo.js'
import { track } from '../lib/tracking.js'

const route = useRoute()
const a = computed(() => artigoPorSlug(route.params.slug))
const pilar = computed(() => PILARES.find((p) => p.slug === a.value?.pilar))
const rel = computed(() => (a.value ? relacionados(artigos, a.value) : []))
const ctaTexto = computed(() => CTA_POR_PILAR[a.value?.pilar] || 'Pedir meu Raio-X gratuito')

// o CTA do meio entra antes do h2 central; o corpo é dividido nesse ponto
const partes = computed(() => {
  const html = a.value?.html || ''
  const pos = [...html.matchAll(/<h2[ >]/g)].map((m) => m.index)
  if (pos.length < 3) return [html, '']
  const corte = pos[Math.floor(pos.length / 2)]
  return [html.slice(0, corte), html.slice(corte)]
})

const trilha = computed(() => [
  { texto: 'Blog', to: '/blog' },
  { texto: pilar.value?.nome || '', to: `/blog/pilar/${a.value?.pilar}` },
  { texto: a.value?.titulo || '' },
])

if (a.value) {
  useSeo({
    titulo: a.value.seoTitulo || a.value.titulo,
    descricao: a.value.resumo,
    caminho: `/blog/${a.value.slug}`,
    tipo: 'article',
    jsonld: [
      schemaArtigo(a.value, cfgSeo),
      schemaFaq(a.value.faq),
      schemaBreadcrumb([{ texto: 'Blog', caminho: '/blog' }, { texto: a.value.titulo, caminho: `/blog/${a.value.slug}` }], cfgSeo),
    ],
  })
}

const ativo = ref('')
let obs
onMounted(() => {
  if (a.value) track('ver_artigo', { slug: a.value.slug })
  if (typeof IntersectionObserver === 'undefined') return
  obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (ativo.value = e.target.id)), { rootMargin: '-80px 0px -70% 0px' })
  document.querySelectorAll('.corpo h2[id]').forEach((h) => obs.observe(h))
})
onBeforeUnmount(() => obs?.disconnect())
</script>

<template>
  <NotFoundView v-if="!a" />
  <div v-else>
    <header class="artigo-cab leitura">
      <Breadcrumb :items="trilha" />
      <h1>{{ a.titulo }}</h1>
      <p class="artigo-meta">Por Guto Oliveira · {{ a.data }} · {{ a.minutos }} min de leitura</p>
      <aside class="resumo" data-teste="resumo" aria-label="Resumo">
        <p><strong>Em 30 segundos</strong></p>
        <ul v-if="a.emTrintaSegundos?.length"><li v-for="l in a.emTrintaSegundos" :key="l">{{ l }}</li></ul>
        <p v-else style="margin: 0">{{ a.resumo }}</p>
      </aside>
    </header>

    <div class="artigo-grid">
      <TocSticky :items="a.toc" :ativo="ativo" />
      <article class="corpo">
        <div v-html="partes[0]" />
        <aside v-if="partes[1]" class="faixa-cta" data-teste="cta-meio" aria-label="Convite">
          <p>Quer ver isso no seu perfil?</p>
          <CtaButton :texto="ctaTexto" posicao="meio" :origem="a.slug" />
        </aside>
        <div v-html="partes[1]" />
      </article>
    </div>

    <div class="leitura">
      <div class="faixa-cta">
        <p>O próximo passo é ver o seu caso com dados.</p>
        <CtaButton :texto="ctaTexto" posicao="fim" :origem="a.slug" />
      </div>
      <AuthorBox />
      <section data-teste="relacionados" aria-labelledby="mais">
        <h2 id="mais">Continue lendo</h2>
        <div class="grid-cards"><ArticleCard v-for="r in rel" :key="r.slug" :artigo="r" /></div>
      </section>
    </div>
  </div>
</template>
