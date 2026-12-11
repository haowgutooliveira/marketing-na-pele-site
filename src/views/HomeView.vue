<script setup>
import CtaButton from '../components/base/CtaButton.vue'
import BaseButton from '../components/base/BaseButton.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import ArticleCard from '../components/base/ArticleCard.vue'
import HeroEscuro from '../components/base/HeroEscuro.vue'
import PilhaPolaroid from '../components/base/PilhaPolaroid.vue'
import MuralDores from '../components/base/MuralDores.vue'
import PassosNumerados from '../components/base/PassosNumerados.vue'
import FotoArtigo from '../components/base/FotoArtigo.vue'
import TracoMarca from '../components/base/TracoMarca.vue'
import { artigos } from '../content/index.js'
import { FOTO_HERO, FOTO_FUNDO, FOTOS_DOR } from '../data/fotos.js'
import { comBase } from '../lib/base.js'
import { vReveal } from '../lib/reveal.js'
import { useSeo, cfgSeo } from '../composables/useSeo.js'
import { schemaOrganizacao } from '../lib/seo.js'

useSeo({
  titulo: 'Marketing na Pele | Marketing Para tatuadores, body piercers e estúdios de tatuagem',
  descricao:
    'Agenda cheia e previsível com o cliente certo. Auditamos quem já atrai o seu cliente e criamos o seu marketing a partir do que o mercado já provou que funciona.',
  caminho: '/',
  jsonld: [schemaOrganizacao(cfgSeo)],
})
const destaques = artigos.slice(0, 3)
const fotos = [FOTO_HERO.estilo, FOTO_HERO.trabalho, FOTO_HERO.cliente]
const passos = [
  {
    titulo: 'Auditamos o seu mercado',
    texto: 'Olhamos os concorrentes diretos, indiretos e as referências que já atendem o cliente que você quer.',
  },
  {
    titulo: 'Descobrimos o que já engajou',
    texto: 'O que esse público curtiu, comentou e salvou, comprovado com dados.',
  },
  {
    titulo: 'Desenhamos a jornada',
    texto: 'Do primeiro olhar no Instagram até a agenda marcada e o cliente que volta.',
  },
]
</script>

<template>
  <HeroEscuro palavra="NA PELE">
    <span v-reveal class="rotulo rotulo--amarelo rotulo--escuro"
      >Para tatuadores, body piercers e estúdios de tatuagem</span
    >
    <h1 v-reveal
      >Sua agenda cheia e previsível, com os <span class="traco">clientes certos.<TracoMarca /></span
    ></h1>
    <p v-reveal class="lead"
      >A Marketing na Pele audita quem já atrai o cliente que você quer e cria o seu marketing a partir do que esse
      público já provou que engaja. Sem palpite.</p
    >
    <div v-reveal class="acoes">
      <CtaButton posicao="hero" />
      <BaseButton to="/metodo" variante="secundario">Ver como funciona</BaseButton>
    </div>
    <template #lateral>
      <PilhaPolaroid v-reveal :fotos="fotos" />
    </template>
  </HeroEscuro>

  <section class="secao">
    <div class="container">
      <h2 v-reveal>Você já pensou <span style="color: var(--azul)">isso?</span></h2>
      <p v-reveal class="lead">Se alguma frase é sua, o problema provavelmente não é o seu trabalho.</p>
      <MuralDores :frases="FOTOS_DOR" />
    </div>
  </section>

  <section class="secao secao--claro">
    <div class="container grid-2">
      <FotoArtigo
        v-reveal
        :src="FOTO_HERO.passos.src"
        :alt="FOTO_HERO.passos.alt"
        proporcao="4/5"
        :largura="800"
        :altura="1000"
      />
      <div>
        <h2 v-reveal>O método Agenda por Evidência, em 3 passos</h2>
        <PassosNumerados v-reveal :itens="passos" />
        <p v-reveal style="margin-top: 36px"
          ><BaseButton to="/metodo" variante="secundario">Entender o método</BaseButton></p
        >
      </div>
    </div>
  </section>

  <section class="secao">
    <div class="container">
      <div v-reveal class="cab-secao">
        <h2 style="margin: 0">Para começar a entender</h2>
        <RouterLink to="/blog">Ver todos os artigos →</RouterLink>
      </div>
      <div class="grid-cards"><ArticleCard v-for="a in destaques" :key="a.slug" v-reveal :artigo="a" /></div>
    </div>
  </section>

  <section class="secao">
    <div class="container faq-grid">
      <h2 v-reveal>Perguntas frequentes</h2>
      <div v-reveal>
        <BaseDetails titulo="É realmente grátis?"
          ><p
            >Sim. O Raio-X não tem custo. Depois dele, se fizer sentido, apresentamos o Diagnóstico de Território, que é
            um serviço pago e aprofundado. Não há obrigação.</p
          ></BaseDetails
        >
        <BaseDetails titulo="Precisam da minha senha?"
          ><p>Não. Analisamos só o que é público no seu perfil.</p></BaseDetails
        >
        <BaseDetails titulo="Vocês vão me vender alguma coisa?"
          ><p
            >Ao final da conversa sobre o Raio-X, explicamos como seria trabalhar juntos. Se não fizer sentido, você
            fica com o relatório.</p
          ></BaseDetails
        >
        <BaseDetails titulo="Vocês prometem agenda cheia?"
          ><p
            >Não. Não prometemos resultado antes de analisar o seu caso. O Raio-X mostra onde está o problema, com
            dados, para você decidir com clareza.</p
          ></BaseDetails
        >
        <BaseDetails titulo="Funciona para body piercer e estúdio?"
          ><p>Sim. A análise considera o seu tipo de serviço e os perfis de referência da sua área.</p></BaseDetails
        >
      </div>
    </div>
  </section>

  <section class="cta-final">
    <img :src="comBase(FOTO_FUNDO.home)" alt="" width="1600" height="900" loading="lazy" decoding="async" />
    <div v-reveal class="container">
      <h2>Comece pelo Raio-X do seu Instagram</h2>
      <p>Gratuito. Mostramos 3 achados sobre o que o seu perfil comunica e para quem.</p>
      <CtaButton posicao="fim" />
    </div>
  </section>
</template>
