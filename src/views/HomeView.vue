<script setup>
import CtaButton from '../components/base/CtaButton.vue'
import BaseButton from '../components/base/BaseButton.vue'
import ArticleCard from '../components/base/ArticleCard.vue'
import { artigos } from '../content/index.js'
import { useSeo, cfgSeo } from '../composables/useSeo.js'
import { schemaOrganizacao } from '../lib/seo.js'

useSeo({
  titulo: 'Marketing na Pele | Marketing para tatuadores, body piercers e estúdios',
  descricao: 'Agenda previsível com o cliente certo. Auditamos quem já atrai o seu cliente e criamos o seu marketing a partir do que o mercado já provou que funciona.',
  caminho: '/',
  jsonld: [schemaOrganizacao(cfgSeo)],
})
const destaques = artigos.slice(0, 3)
const dores = ['"Dependo só de indicação."', '"Minha agenda tá vazia essa semana."', '"O Instagram não tá mostrando meu trabalho."', '"Cliente me pediu desconto de novo."', '"Posto todo dia e a agenda não enche."', '"Quero cobrar mais, mas tenho medo de perder cliente."']
</script>

<template>
  <section class="hero container">
    <span class="eyebrow">Para tatuadores, body piercers e estúdios</span>
    <h1>Agenda previsível, com o cliente certo.</h1>
    <p class="lead">A Marketing na Pele audita quem já atrai o cliente que você quer e cria o seu marketing a partir do que esse público já provou que engaja. Sem palpite.</p>
    <div class="acoes">
      <CtaButton posicao="hero" />
      <BaseButton to="/metodo" variante="secundario">Ver como funciona</BaseButton>
    </div>
  </section>

  <section class="secao secao--papel">
    <div class="container">
      <h2>Você já pensou isso?</h2>
      <p class="lead">Se alguma frase é sua, o problema provavelmente não é o seu trabalho.</p>
      <ul class="dores"><li v-for="d in dores" :key="d">{{ d }}</li></ul>
    </div>
  </section>

  <section class="secao">
    <div class="container">
      <h2>O método Agenda por Evidência, em 3 passos</h2>
      <ol class="passos">
        <li><strong>Auditamos o seu mercado</strong>Olhamos os concorrentes diretos, indiretos e as referências que já atendem o cliente que você quer.</li>
        <li><strong>Descobrimos o que já engajou</strong>O que esse público curtiu, comentou e salvou, comprovado com dados.</li>
        <li><strong>Desenhamos a jornada</strong>Do primeiro olhar no Instagram até a agenda marcada e o cliente que volta.</li>
      </ol>
      <p style="margin-top: 28px"><BaseButton to="/metodo" variante="secundario">Entender o método</BaseButton></p>
    </div>
  </section>

  <section class="secao secao--papel">
    <div class="container">
      <h2>Para começar a entender</h2>
      <div class="grid-cards"><ArticleCard v-for="a in destaques" :key="a.slug" :artigo="a" /></div>
      <p style="margin-top: 24px"><RouterLink to="/blog">Ver todos os artigos</RouterLink></p>
    </div>
  </section>

  <section class="secao">
    <div class="container">
      <h2>Quem cuida do seu caso</h2>
      <p class="lead">Guto Oliveira é o fundador da Marketing na Pele e quem atende cada cliente. <RouterLink to="/sobre">Conheça o Guto</RouterLink></p>
    </div>
  </section>

  <section class="secao secao--azul">
    <div class="container">
      <h2>Comece pelo Raio-X do seu Instagram</h2>
      <p class="lead">Gratuito. Mostramos 3 achados sobre o que o seu perfil comunica e para quem.</p>
      <CtaButton posicao="fim" />
    </div>
  </section>
</template>
