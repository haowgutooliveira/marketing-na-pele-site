<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import RaioXForm from '../components/RaioXForm.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import { origemValida } from '../content/index.js'
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'

useSeo({
  titulo: 'Raio-X gratuito do seu Instagram | Marketing na Pele',
  descricao: 'Descubra se o seu perfil de tatuador atrai o cliente certo ou qualquer um. Comparamos o seu Instagram com perfis de referência e mostramos 3 achados.',
  caminho: '/raio-x',
})
const route = useRoute()
const origem = computed(() => origemValida(route.query.de))
</script>

<template>
  <section class="hero container" style="padding-bottom: 24px">
    <span class="eyebrow">Gratuito. Sem senha.</span>
    <h1>O seu Instagram atrai o cliente certo ou qualquer um?</h1>
    <p class="lead">Comparamos o seu perfil com perfis que já atraem o cliente que você quer atender. Você recebe 3 achados sobre o que está atraindo ou afastando, com dados e não com palpite. Resposta em até {{ negocio.prazoRaioX }}.</p>
  </section>

  <section class="container" style="padding-bottom: 48px; max-width: 760px">
    <RaioXForm :origem="origem" />
  </section>

  <section class="secao secao--papel">
    <div class="container" style="max-width: 760px">
      <h2 style="margin-top: 0">O que você recebe</h2>
      <ol class="passos">
        <li><strong>3 achados sobre o seu perfil</strong>O que a bio, o feed e os destaques comunicam hoje, e para quem.</li>
        <li><strong>Comparação com referências</strong>Como perfis do seu estilo que atraem o cliente certo se posicionam.</li>
        <li><strong>O que o seu mercado já engajou</strong>Temas e formatos com engajamento comprovado.</li>
      </ol>
      <h2>Perguntas frequentes</h2>
      <BaseDetails titulo="É realmente grátis?"><p>Sim. O Raio-X não tem custo. Depois dele, se fizer sentido, apresentamos o Diagnóstico de Território, que é um serviço pago e aprofundado. Não há obrigação.</p></BaseDetails>
      <BaseDetails titulo="Precisam da minha senha?"><p>Não. Analisamos só o que é público no seu perfil.</p></BaseDetails>
      <BaseDetails titulo="Vocês vão me vender alguma coisa?"><p>Ao final da conversa sobre o Raio-X, explicamos como seria trabalhar juntos. Se não fizer sentido, você fica com o relatório.</p></BaseDetails>
      <BaseDetails titulo="Vocês prometem agenda cheia?"><p>Não. Não prometemos resultado antes de analisar o seu caso. O Raio-X mostra onde está o problema, com dados, para você decidir com clareza.</p></BaseDetails>
      <BaseDetails titulo="Funciona para body piercer e estúdio?"><p>Sim. A análise considera o seu tipo de serviço e os perfis de referência da sua área.</p></BaseDetails>
    </div>
  </section>
</template>
