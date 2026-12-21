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
    'Tatuador, body piercer ou estúdio: analisamos o posicionamento do seu Instagram e mostramos 3 achados sobre o que atrai ou afasta o cliente certo, mais uma conversa de 20 minutos.',
  caminho: '/raio-x',
})
const route = useRoute()
const origem = computed(() => origemValida(route.query.de))
const fotos = [FOTO_HERO.raiox, { ...FOTO_HERO.cliente, legenda: 'Cliente certo' }]
</script>

<template>
  <HeroEscuro palavra="RAIO-X">
    <span v-reveal class="rotulo rotulo--amarelo rotulo--escuro"
      >Raio-X do Posicionamento · gratuito · análise individual · sem senha</span
    >
    <h1 v-reveal
      >O cliente que paga o que você vale já passou pelo seu perfil.
      <span class="traco">O que ele viu?<TracoMarca /></span
    ></h1>
    <p v-reveal class="lead"
      >O cliente decide em segundos, olhando o seu perfil, antes de mandar a primeira mensagem. Se o perfil não fala com
      quem paga o que o seu trabalho vale, ele passa reto, ou chega pedindo desconto. O Raio-X do Posicionamento mostra
      o que está acontecendo no seu e por quê. Você recebe 3 achados e uma conversa de 20 minutos para entender cada um.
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
        <h2>Por que pedir o seu Raio-X</h2>
        <ol class="beneficios">
          <li
            ><span class="passo__n" aria-hidden="true">01</span
            ><div
              ><strong>Entender por que o cliente certo não te chama</strong
              ><span>Os 3 achados mostram o que o seu perfil comunica hoje, e para quem.</span></div
            ></li
          >
          <li
            ><span class="passo__n" aria-hidden="true">02</span
            ><div
              ><strong>Parar de adivinhar o que postar</strong
              ><span
                >Você sai sabendo quem é o cliente que escolhe o seu trabalho e o que o seu perfil precisa mostrar a
                ele.</span
              ></div
            ></li
          >
          <li
            ><span class="passo__n" aria-hidden="true">03</span
            ><div
              ><strong>Sair sabendo o que fazer primeiro</strong
              ><span
                >Uma conversa de 20 minutos, por WhatsApp ou vídeo, para explicar cada achado e responder às suas
                dúvidas.</span
              ></div
            ></li
          >
        </ol>
        <p class="dica" style="margin-top: 24px"
          >Para quem já tem trabalho de qualidade e demanda, e quer atrair o cliente que paga o que ele vale.</p
        >
        <p class="nota-mono" style="margin-top: 20px"
          >Gratuito. Análise individual. Sem senha. Resposta em até {{ negocio.prazoRaioX }}.</p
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
            >É assim que entendemos o seu caso antes de falar de qualquer projeto. Como cada análise é individual,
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
        <BaseDetails titulo="Para quem é o Raio-X?"
          ><p
            >Para tatuadores, body piercers e estúdios que já têm demanda e querem atrair o cliente que paga o que o
            trabalho vale. Como cada análise é individual, damos prioridade a quem já está nessa fase.</p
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
          ><p>Sim. A leitura considera o seu tipo de serviço e o cliente que você quer atender.</p></BaseDetails
        >
      </div>
    </div>
  </section>
</template>
