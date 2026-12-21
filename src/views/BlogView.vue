<script setup>
import ArticleCard from '../components/base/ArticleCard.vue'
import BannerCta from '../components/base/BannerCta.vue'
import FotoArtigo from '../components/base/FotoArtigo.vue'
import { artigos } from '../content/index.js'
import { pilaresComArtigos, PILARES } from '../data/pilares.js'
import { FOTO_ARTIGO, FOTO_FUNDO } from '../data/fotos.js'
import { negocio } from '../data/negocio.js'
import { vReveal } from '../lib/reveal.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({
  titulo: 'Blog | Marketing na Pele',
  descricao:
    'Artigos Para tatuadores, body piercers e estúdios de tatuagem sobre agenda, cliente certo, preço, Instagram e posicionamento.',
  caminho: '/blog',
})
const pilares = pilaresComArtigos(artigos)
const [destaque, ...resto] = artigos
const pilarNome = (s) => PILARES.find((p) => p.slug === s)?.nome || ''
</script>

<template>
  <section class="pagina container">
    <div v-reveal class="blog-topo">
      <h1>Blog</h1>
      <p class="lead">Artigos para quem quer uma Agenda cheia e previsível com os clientes certos.</p>
    </div>
    <nav data-teste="pilares" class="chips" aria-label="Filtrar por tema">
      <RouterLink v-for="p in pilares" :key="p.slug" :to="`/blog/pilar/${p.slug}`">{{ p.nome }}</RouterLink>
    </nav>
    <article v-if="destaque" v-reveal class="destaque card-artigo">
      <FotoArtigo :src="FOTO_ARTIGO[destaque.slug].src" alt="" proporcao="16/11" />
      <div class="destaque__texto">
        <p class="card-artigo__pilar">{{ pilarNome(destaque.pilar) }}</p>
        <h2
          ><RouterLink :to="`/blog/${destaque.slug}`">{{ destaque.titulo }}</RouterLink></h2
        >
        <p>{{ destaque.resumo }}</p>
        <p class="meta">{{ destaque.minutos }} min de leitura</p>
      </div>
    </article>
    <!-- o banner entra depois da 1ª fileira (3 cards); com 3 ou menos, depois da lista -->
    <div class="grid-cards"
      ><ArticleCard v-for="a in resto.slice(0, 3)" :key="a.slug" v-reveal :artigo="a" :nivel="2"
    /></div>
    <BannerCta
      data-teste="cta-lista"
      titulo="Lendo sobre agenda, preço e posicionamento? Veja como isso aparece no seu perfil."
      :foto="FOTO_FUNDO.blog"
      :nota="`Gratuito. Análise individual. Resposta em até ${negocio.prazoRaioX}.`"
      posicao="blog-lista"
    />
    <div v-if="resto.length > 3" class="grid-cards"
      ><ArticleCard v-for="a in resto.slice(3)" :key="a.slug" v-reveal :artigo="a" :nivel="2"
    /></div>
  </section>
</template>
