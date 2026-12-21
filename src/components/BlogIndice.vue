<script setup>
// Layout do /blog e das páginas de tema (spec docs/specs/blog-nova-ui.md): hero com o artigo mais recente, cartões
// de dor por tema, lista, faixa do Raio-X e convite ao método.
import { computed } from 'vue'
import ModuloStage from './base/ModuloStage.vue'
import ArticleCard from './base/ArticleCard.vue'
import EscolhaTema from './base/EscolhaTema.vue'
import BannerCta from './base/BannerCta.vue'
import SecaoCtaFinal from './secoes/SecaoCtaFinal.vue'
import { artigos } from '../content/index.js'
import { pilaresComArtigos, artigosDoPilar, dorDoPilar } from '../data/pilares.js'
import { FOTO_FUNDO } from '../data/fotos.js'
import { negocio } from '../data/negocio.js'

const props = defineProps({
  hero: { type: Object, required: true }, // { rotulo, titulo, destaque?, apoio }
  lista: { type: Array, required: true }, // artigos, do mais novo para o mais antigo
  atual: { type: String, default: '' }, // slug do tema aberto ('' = todos)
})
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
    <ArticleCard :artigo="lista[0]" :nivel="2" selo="Mais recente" />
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
      <div class="grid-cards blog-lista"><ArticleCard v-for="a in lista.slice(1)" :key="a.slug" :artigo="a" /></div>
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
