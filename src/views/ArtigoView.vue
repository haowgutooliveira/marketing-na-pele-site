<script setup>
import BaseImagem from '../components/base/BaseImagem.vue'
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import Breadcrumb from '../components/base/Breadcrumb.vue'
import TocSticky from '../components/base/TocSticky.vue'
import AuthorBox from '../components/base/AuthorBox.vue'
import HeroEscuro from '../components/base/HeroEscuro.vue'
import BannerCta from '../components/base/BannerCta.vue'
import CtaLinha from '../components/base/CtaLinha.vue'
import FotoArtigo from '../components/base/FotoArtigo.vue'
import ArticleCard from '../components/base/ArticleCard.vue'
import NotFoundView from './NotFoundView.vue'
import { artigos, artigoPorSlug } from '../content/index.js'
import { PILARES, ctaDoPilar, relacionados } from '../data/pilares.js'
import { FOTO_ARTIGO, FOTO_FUNDO, FOTO_GUTO } from '../data/fotos.js'
import { useSeo, cfgSeo } from '../composables/useSeo.js'
import { schemaArtigo, schemaFaq, schemaBreadcrumb } from '../lib/seo.js'
import { track } from '../lib/tracking.js'

const route = useRoute()
const a = computed(() => artigoPorSlug(route.params.slug))
const pilar = computed(() => PILARES.find((p) => p.slug === a.value?.pilar))
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const dataFmt = computed(() => {
  const m = String(a.value?.data || '').match(/^(\d{4})-(\d{2})-(\d{2})/)
  return m ? `${+m[3]} ${MESES[+m[2] - 1]} ${m[1]}` : a.value?.data
})
const foto = computed(() => FOTO_ARTIGO[a.value?.slug])
const rel = computed(() => (a.value ? relacionados(artigos, a.value) : []))
const cta = computed(() => ctaDoPilar(a.value?.pilar))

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
      schemaBreadcrumb(
        [
          { texto: 'Blog', caminho: '/blog' },
          { texto: a.value.titulo, caminho: `/blog/${a.value.slug}` },
        ],
        cfgSeo,
      ),
    ],
  })
}

const ativo = ref('')
let obs
onMounted(() => {
  if (a.value) track('ver_artigo', { slug: a.value.slug })
  if (typeof IntersectionObserver === 'undefined') return
  obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (ativo.value = e.target.id)), {
    rootMargin: '-80px 0px -70% 0px',
  })
  document.querySelectorAll('.corpo h2[id]').forEach((h) => obs.observe(h))
})
onBeforeUnmount(() => obs?.disconnect())
</script>

<template>
  <NotFoundView v-if="!a" />
  <div v-else>
    <HeroEscuro class="artigo-hero" palavra="BLOG">
      <Breadcrumb :items="trilha" />
      <h1>{{ a.titulo }}</h1>
      <p class="artigo-meta">
        <BaseImagem :src="FOTO_GUTO.src" decorativa :largura="40" :altura="40" sizes="40px" carregamento="eager" />
        <span
          >Por Guto Oliveira · <time :datetime="a.data">{{ dataFmt }}</time> · {{ a.minutos }} min de leitura</span
        >
      </p>
    </HeroEscuro>
    <div v-if="foto" class="artigo-capa">
      <div class="container"
        ><FotoArtigo
          :src="foto.src"
          :alt="foto.alt"
          proporcao="21/9"
          :largura="1600"
          :altura="686"
          carregamento="eager"
      /></div>
    </div>

    <div class="leitura">
      <aside class="resumo" data-teste="resumo" aria-label="Resumo">
        <p class="resumo__t">Em 30 segundos</p>
        <ul v-if="a.emTrintaSegundos?.length"
          ><li v-for="l in a.emTrintaSegundos" :key="l">{{ l }}</li></ul
        >
        <p v-else>{{ a.resumo }}</p>
      </aside>
      <CtaLinha data-teste="cta-topo" class="cta-topo" posicao="topo-artigo" :origem="a.slug" />
    </div>

    <div class="artigo-grid container">
      <TocSticky :items="a.toc" :ativo="ativo" />
      <article class="corpo">
        <div v-html="partes[0]" />
        <BannerCta
          v-if="partes[1]"
          data-teste="cta-meio"
          aria-label="Convite"
          :titulo="cta.titulo"
          :foto="FOTO_FUNDO.meio"
          :texto="cta.botao"
          posicao="meio"
          :origem="a.slug"
        />
        <div v-html="partes[1]" />
        <BannerCta
          data-teste="cta-fim"
          aria-label="Convite"
          titulo="Você leu o diagnóstico geral. Quer o do seu perfil?"
          :foto="FOTO_FUNDO.fim"
          :texto="cta.botao"
          posicao="fim"
          :origem="a.slug"
        />
        <AuthorBox />
      </article>
    </div>

    <section class="mais container" data-teste="relacionados" aria-labelledby="mais">
      <h2 id="mais">Continue lendo</h2>
      <div class="grid-cards"><ArticleCard v-for="r in rel" :key="r.slug" :artigo="r" /></div>
    </section>
  </div>
</template>
