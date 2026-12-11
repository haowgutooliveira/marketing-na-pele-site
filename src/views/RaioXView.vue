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
  titulo: 'Raio-X gratuito do seu Instagram | Marketing na Pele',
  descricao:
    'Descubra se o seu perfil de tatuador atrai os clientes certos ou qualquer um. Comparamos o seu Instagram com perfis de referência e mostramos 3 achados.',
  caminho: '/raio-x',
})
const route = useRoute()
const origem = computed(() => origemValida(route.query.de))
const fotos = [FOTO_HERO.raiox, { ...FOTO_HERO.cliente, legenda: 'Referência' }]
</script>

<template>
  <HeroEscuro palavra="RAIO-X">
    <span v-reveal class="rotulo rotulo--amarelo rotulo--escuro">Gratuito. Sem senha.</span>
    <h1 v-reveal
      >O seu Instagram atrai o <span class="traco">cliente certo<TracoMarca /></span> ou qualquer um?</h1
    >
    <p v-reveal class="lead"
      >Comparamos o seu perfil com perfis que já atraem o cliente que você quer atender. Você recebe 3 achados sobre o
      que está atraindo ou afastando, com dados e não com palpite. Resposta em até {{ negocio.prazoRaioX }}.</p
    >
    <div v-reveal class="acoes"><a class="btn btn--primario desce" href="#form-raiox">Quero meu Raio-X</a></div>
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
              ><strong>3 achados sobre o seu perfil</strong
              ><span>O que a bio, o feed e os destaques comunicam hoje, e para quem.</span></div
            ></li
          >
          <li
            ><span class="passo__n" aria-hidden="true">02</span
            ><div
              ><strong>Comparação com referências</strong
              ><span>Como perfis do seu estilo que atraem os clientes certos se posicionam.</span></div
            ></li
          >
          <li
            ><span class="passo__n" aria-hidden="true">03</span
            ><div
              ><strong>O que o seu mercado já engajou</strong
              ><span>Temas e formatos com engajamento comprovado.</span></div
            ></li
          >
        </ol>
        <p class="nota-mono" style="margin-top: 28px">Gratuito. Sem senha. Resposta em até {{ negocio.prazoRaioX }}.</p>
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
</template>
