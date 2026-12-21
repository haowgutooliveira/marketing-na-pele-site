<script setup>
// Layout do /blog (spec docs/specs/blog-nova-ui.md): hero fixa com o artigo mais recente, cartões de dor por tema e,
// abaixo deles, a lista (filtrada pelo tema escolhido, com o último artigo do tema em destaque), faixa do Raio-X e método.
import { computed } from 'vue'
import ModuloStage from './base/ModuloStage.vue'
import ArticleCard from './base/ArticleCard.vue'
import EscolhaTema from './base/EscolhaTema.vue'
import BannerCta from './base/BannerCta.vue'
import SecaoCtaFinal from './secoes/SecaoCtaFinal.vue'
import { artigos } from '../content/index.js'
import { PILARES, pilaresComArtigos, artigosDoPilar, dorDoPilar } from '../data/pilares.js'
import { FOTO_FUNDO } from '../data/fotos.js'
import { negocio } from '../data/negocio.js'

const props = defineProps({
  hero: { type: Object, required: true }, // { rotulo, titulo, destaque?, apoio }
  atual: { type: String, default: '' }, // slug do tema aberto ('' = todos)
})
const pilar = computed(() => PILARES.find((p) => p.slug === props.atual))
const doTema = computed(() => (pilar.value ? artigosDoPilar(artigos, pilar.value.slug) : []))
const resto = computed(() => (pilar.value ? doTema.value.slice(1) : artigos.slice(1)))
const qtd = (n) => `${n} ${n === 1 ? 'artigo' : 'artigos'}`
const dores = computed(() => [
  { frase: 'Ver todos os artigos', tema: 'Todos', info: qtd(artigos.length), para: '/blog', atual: !props.atual },
  ...pilaresComArtigos(artigos).map((p) => ({
    frase: dorDoPilar(p),
    tema: p.nome,
    info: qtd(artigosDoPilar(artigos, p.slug).length),
    para: `/blog/pilar/${p.slug}`,
    atual: p.slug === props.atual,
  })),
])
const ITENS_RAIOX = ['3 achados sobre o seu perfil', '20 minutos de conversa sobre eles']
</script>

<template>
  <ModuloStage
    :nivel="1"
    :rotulo="hero.rotulo"
    :titulo="hero.titulo"
    :destaque="hero.destaque || ''"
    :apoio="hero.apoio"
    :imagem="{ src: FOTO_FUNDO.blog, decorativa: true }"
    :link="{ texto: 'Escolher por onde começar', para: '#dores' }"
  >
    <ArticleCard :artigo="artigos[0]" :nivel="2" selo="Mais recente" />
  </ModuloStage>

  <section id="dores" class="secao" aria-labelledby="dores-t">
    <div class="container">
      <div class="cab-home">
        <div>
          <span class="rotulo">Comece pela sua dor</span>
          <h2 id="dores-t">O que mais pesa na sua agenda hoje?</h2>
        </div>
        <p class="lead">Toque em uma para ver só os artigos sobre ela.</p>
      </div>
      <EscolhaTema data-teste="pilares" rotulo="Escolher pela dor" :itens="dores" />
      <div :id="pilar ? 'tema' : undefined" :class="{ 'bloco-tema': pilar }">
        <div v-for="p in pilar ? [pilar] : []" :key="p.slug" aria-live="polite">
          <span class="rotulo">Tema · {{ qtd(doTema.length) }}</span>
          <h2>{{ p.nome }}</h2>
          <p class="lead">{{ p.descricao }}</p>
          <ArticleCard :artigo="doTema[0]" :nivel="3" selo="Mais recente do tema" />
        </div>
        <div class="grid-cards blog-lista"><ArticleCard v-for="a in resto" :key="a.slug" :artigo="a" /></div>
      </div>
      <BannerCta
        data-teste="cta-lista"
        rotulo="Do artigo para o seu perfil"
        titulo="O artigo explica o problema. O Raio-X mostra onde ele está no seu perfil."
        :itens="ITENS_RAIOX"
        :nota="`Gratuito. Análise individual. Resposta em até ${negocio.prazoRaioX}.`"
        :foto="FOTO_FUNDO.meio"
        posicao="blog-lista"
      />
    </div>
  </section>

  <SecaoCtaFinal
    :foto="FOTO_FUNDO.fim"
    rotulo="Por trás dos artigos"
    titulo="Cada artigo parte do mesmo método:"
    destaque="a Agenda por Evidência."
    texto="Antes do próximo post, a gente entende quem é o cliente que você quer atender e o que faz ele escolher você. Os artigos mostram o porquê; o método mostra como."
    :cta="{ texto: 'Ver como o método funciona', href: '/metodo' }"
  />
</template>
