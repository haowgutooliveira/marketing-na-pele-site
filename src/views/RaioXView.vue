<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import RaioXForm from '../components/RaioXForm.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import HeroEscuro from '../components/base/HeroEscuro.vue'
import PilhaPolaroid from '../components/base/PilhaPolaroid.vue'
import TracoMarca from '../components/base/TracoMarca.vue'
import { origemValida } from '../content/index.js'
import { negocio } from '../data/negocio.js'
import { FOTO_HERO } from '../data/fotos.js'
import { vReveal } from '../lib/reveal.js'
import { useSeo } from '../composables/useSeo.js'

useSeo({
  titulo: 'Raio-X do Posicionamento: análise gratuita do seu Instagram | Marketing na Pele',
  descricao:
    'Tatuador, body piercer ou estúdio: analisamos à mão o posicionamento do seu Instagram e mostramos 3 achados sobre o que atrai ou afasta o cliente certo, mais uma conversa de 20 minutos.',
  caminho: '/raio-x',
})
const route = useRoute()
const origem = computed(() => origemValida(route.query.de))
const fotos = [FOTO_HERO.raiox, { ...FOTO_HERO.cliente, legenda: 'Referência' }]
</script>

<template>
  <HeroEscuro palavra="RAIO-X">
    <span v-reveal class="rotulo rotulo--amarelo rotulo--escuro"
      >Raio-X do Posicionamento · gratuito · feito à mão · sem senha</span
    >
    <h1 v-reveal
      >O cliente que paga o que você vale já passou pelo seu perfil.
      <span class="traco">O que ele viu?<TracoMarca /></span
    ></h1>
    <p v-reveal class="lead"
      >Peça o Raio-X do Posicionamento do seu Instagram. Analisamos à mão a sua bio, o seu feed e os seus destaques para
      descobrir para quem o seu perfil está falando hoje, comparamos com os perfis que você admira e mostramos 3 achados
      sobre o que está atraindo ou afastando o cliente certo. Depois, uma conversa de 20 minutos para explicar cada um.
      Resposta em até {{ negocio.prazoRaioX }}.</p
    >
    <div v-reveal class="acoes"
      ><a class="btn btn--primario desce" href="#form-raiox">Quero meu Raio-X do Posicionamento</a></div
    >
    <template #lateral><PilhaPolaroid v-reveal :fotos="fotos" /></template>
  </HeroEscuro>

  <section class="secao">
    <div class="container raiox-grid">
      <div id="form-raiox"><RaioXForm :origem="origem" /></div>
      <aside v-reveal>
        <h2>O que você recebe</h2>
        <ol class="beneficios">
          <li
            ><span class="passo__n" aria-hidden="true">01</span
            ><div
              ><strong>3 achados sobre o seu posicionamento</strong
              ><span>O que a bio, o feed e os destaques comunicam hoje, e para quem.</span></div
            ></li
          >
          <li
            ><span class="passo__n" aria-hidden="true">02</span
            ><div
              ><strong>Comparação com as suas referências</strong
              ><span>Como os perfis do seu estilo que atraem o cliente certo se posicionam.</span></div
            ></li
          >
          <li
            ><span class="passo__n" aria-hidden="true">03</span
            ><div
              ><strong>Uma conversa de 20 minutos</strong
              ><span>Por WhatsApp ou vídeo, para explicar cada achado e responder às suas dúvidas.</span></div
            ></li
          >
        </ol>
        <p class="nota-mono" style="margin-top: 28px"
          >Gratuito. Feito à mão. Sem senha. Resposta em até {{ negocio.prazoRaioX }}.</p
        >
      </aside>
    </div>
  </section>

  <section class="secao secao--claro">
    <div class="container faq-grid">
      <h2>Perguntas frequentes</h2>
      <div>
        <BaseDetails titulo="É realmente grátis?"
          ><p
            >Sim. O Raio-X não tem custo. Depois dele, se fizer sentido, apresentamos o Diagnóstico de Território, que é
            um serviço pago e aprofundado. Não há obrigação.</p
          ></BaseDetails
        >
        <BaseDetails titulo="Por que é gratuito?"
          ><p
            >É assim que entendemos o seu caso antes de falar de qualquer projeto. Como a análise é feita à mão,
            atendemos um número limitado de perfis por semana.</p
          ></BaseDetails
        >
        <BaseDetails titulo="Por que postar mais não resolve?"
          ><p
            >Porque o problema pode estar antes do post: um perfil que mostra bom trabalho, mas não diz para quem ele é.
            Mais posts de um perfil assim trazem mais contatos do mesmo tipo. O Raio-X do Posicionamento mostra para
            quem o seu perfil está falando hoje.</p
          ></BaseDetails
        >
        <BaseDetails titulo="Precisam da minha senha?"
          ><p>Não. Analisamos só o que é público no seu perfil.</p></BaseDetails
        >
        <BaseDetails titulo="Vocês prometem agenda cheia?"
          ><p
            >Não. Não prometemos resultado antes de analisar o seu caso. O Raio-X do Posicionamento mostra onde está o
            problema, para você decidir com clareza.</p
          ></BaseDetails
        >
        <BaseDetails titulo="Funciona para body piercer e estúdio?"
          ><p>Sim. A análise considera o seu tipo de serviço e os perfis de referência da sua área.</p></BaseDetails
        >
      </div>
    </div>
  </section>
</template>
