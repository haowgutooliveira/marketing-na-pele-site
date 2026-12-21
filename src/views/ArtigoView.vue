<script setup>
import BaseImagem from '../components/base/BaseImagem.vue'
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import Breadcrumb from '../components/base/Breadcrumb.vue'
import TocSticky from '../components/base/TocSticky.vue'
import BarraLeitura from '../components/base/BarraLeitura.vue'
import SecaoLinhaPassos from '../components/secoes/SecaoLinhaPassos.vue'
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
import { negocio } from '../data/negocio.js'
import { useSeo, cfgSeo } from '../composables/useSeo.js'
import { schemaArtigo, schemaFaq, schemaBreadcrumb, urlImagemOg } from '../lib/seo.js'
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

// a trilha termina no tema: o título já é o H1 logo abaixo
const trilha = computed(() => [
  { texto: 'Blog', to: '/blog' },
  { texto: pilar.value?.nome || '', to: `/blog/pilar/${a.value?.pilar}` },
])
const ITENS_RAIOX = ['3 achados sobre o seu perfil', '20 minutos de conversa', `Gratuito, em até ${negocio.prazoRaioX}`]
// a escada da oferta, com a leitura como o passo atual
const PASSOS = [
  { rotulo: 'Agora', titulo: 'Ler e entender', texto: 'A causa do problema, explicada.', aqui: true },
  {
    rotulo: `Gratuito · ${negocio.prazoRaioX}`,
    titulo: 'Raio-X do Posicionamento',
    texto: '3 achados sobre o seu perfil.',
  },
  { rotulo: negocio.prazoDiagnostico, titulo: 'Diagnóstico de Território', texto: 'O plano, por escrito.' },
  { rotulo: 'Sob proposta', titulo: 'Agenda por Evidência', texto: 'O plano implantado, com a gente.' },
]

if (a.value) {
  useSeo({
    titulo: a.value.seoTitulo || a.value.titulo,
    descricao: a.value.resumo,
    caminho: `/blog/${a.value.slug}`,
    tipo: 'article',
    publicadoEm: a.value.data,
    ...(foto.value ? { imagem: a.value.slug, imagemAlt: foto.value.alt } : {}),
    jsonld: [
      schemaArtigo({ ...a.value, imagem: foto.value ? urlImagemOg(cfgSeo, a.value.slug) : undefined }, cfgSeo),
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
const lido = ref(0)
let obs
// progresso: quanto do corpo do texto já passou do meio da tela
const medir = () => {
  const r = document.querySelector('.corpo')?.getBoundingClientRect()
  if (r?.height) lido.value = ((innerHeight / 2 - r.top) / r.height) * 100
}
onMounted(() => {
  addEventListener('scroll', medir, { passive: true })
  medir()
  if (a.value) track('ver_artigo', { slug: a.value.slug })
  if (typeof IntersectionObserver === 'undefined') return
  obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (ativo.value = e.target.id)), {
    rootMargin: '-80px 0px -70% 0px',
  })
  document.querySelectorAll('.corpo h2[id]').forEach((h) => obs.observe(h))
})
onBeforeUnmount(() => {
  obs?.disconnect()
  removeEventListener('scroll', medir)
})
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
          >Por Guto Oliveira · <time :datetime="a.data">{{ dataFmt }}</time></span
        >
        <span class="artigo-meta__min">{{ a.minutos }} min de leitura</span>
      </p>
      <template v-if="foto" #lateral
        ><FotoArtigo :src="foto.src" :alt="foto.alt" proporcao="4/3" :largura="1200" :altura="900" carregamento="eager"
      /></template>
    </HeroEscuro>

    <div class="artigo-grid container">
      <aside class="artigo-lateral" aria-label="Leitura">
        <BarraLeitura :valor="lido" />
        <TocSticky :items="a.toc" :ativo="ativo" />
        <CtaLinha data-teste="cta-topo" posicao="topo-artigo" :origem="a.slug" />
      </aside>
      <article class="corpo">
        <aside class="resumo" data-teste="resumo" aria-label="Resumo">
          <p class="resumo__t">Resumo em 30 segundos</p>
          <ul v-if="a.emTrintaSegundos?.length"
            ><li v-for="l in a.emTrintaSegundos" :key="l">{{ l }}</li></ul
          >
          <p v-else>{{ a.resumo }}</p>
        </aside>
        <div v-html="partes[0]" />
        <BannerCta
          v-if="partes[1]"
          data-teste="cta-meio"
          aria-label="Convite"
          rotulo="Pausa rápida"
          :titulo="cta.titulo"
          :itens="ITENS_RAIOX"
          :foto="FOTO_FUNDO.meio"
          :texto="cta.botao"
          posicao="meio"
          :origem="a.slug"
        />
        <div v-html="partes[1]" />
        <AuthorBox />
      </article>
    </div>

    <SecaoLinhaPassos
      data-teste="cta-fim"
      rotulo="Depois da leitura"
      titulo="Você entendeu o problema."
      destaque="O próximo passo é ver no seu perfil."
      :passos="PASSOS"
      :cta="{ texto: cta.botao, posicao: 'fim', origem: a.slug }"
    />

    <section class="mais secao container" data-teste="relacionados" aria-labelledby="mais">
      <div class="cab-home">
        <h2 id="mais">Continue no mesmo tema</h2>
        <RouterLink :to="`/blog/pilar/${a.pilar}`">Ver todos de {{ pilar?.nome }} →</RouterLink>
      </div>
      <div class="grid-cards"><ArticleCard v-for="r in rel" :key="r.slug" :artigo="r" /></div>
    </section>
  </div>
</template>
