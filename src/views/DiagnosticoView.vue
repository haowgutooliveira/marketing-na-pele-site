<script setup>
import CtaButton from '../components/base/CtaButton.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import HeroEscuro from '../components/base/HeroEscuro.vue'
import FotoArtigo from '../components/base/FotoArtigo.vue'
import { negocio } from '../data/negocio.js'
import { FOTO_HERO, FOTO_FUNDO } from '../data/fotos.js'
import { comBase } from '../lib/base.js'
import { vReveal } from '../lib/reveal.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({
  titulo: 'Diagnóstico de Território | Marketing na Pele',
  descricao:
    'Auditoria dos perfis que já atraem o seu cliente ideal e um plano de posicionamento e conteúdo feito a partir dos dados.',
  caminho: '/diagnostico',
})
</script>

<template>
  <HeroEscuro>
    <span v-reveal class="rotulo rotulo--amarelo rotulo--escuro">Próximo passo depois do Raio-X</span>
    <h1 v-reveal>Diagnóstico de <span style="color: var(--amarelo)">Território</span></h1>
    <p v-reveal class="lead"
      >O Raio-X mostra onde está o problema. O Diagnóstico mostra o caminho: auditamos os perfis do seu estilo que já
      atraem o cliente que você quer e entregamos um plano feito a partir dos dados.</p
    >
    <div v-reveal class="acoes"><CtaButton texto="Começar pelo Raio-X gratuito" posicao="topo" /></div>
    <template #lateral
      ><FotoArtigo
        v-reveal
        :src="FOTO_HERO.diagnostico.src"
        :alt="FOTO_HERO.diagnostico.alt"
        proporcao="4/5"
        :largura="800"
        :altura="1000"
        carregamento="eager"
    /></template>
  </HeroEscuro>

  <section class="secao">
    <div class="container">
      <p v-reveal class="frase-grande"
        >A maioria do marketing para tatuador começa por postar mais.
        <span>O nosso começa por descobrir o que o seu cliente ideal já mostrou que quer ver.</span></p
      >
      <div class="comparar">
        <div v-reveal>
          <span class="mono-dim">Raio-X · gratuito</span>
          <strong>Mostra onde está o problema.</strong>
          <ul
            ><li><span>—</span>3 achados sobre o seu perfil</li
            ><li><span>—</span>Comparação com referências</li
            ><li><span>—</span>Resposta em até {{ negocio.prazoRaioX }}</li></ul
          >
        </div>
        <div v-reveal class="comparar--azul">
          <span class="mono-dim">Diagnóstico de Território</span>
          <strong>Mostra o caminho.</strong>
          <ul
            ><li><span>→</span>Auditoria de 5 a 8 perfis de referência do seu estilo</li
            ><li><span>→</span>Mapa do que o seu público-alvo já engajou</li
            ><li><span>→</span>Plano de posicionamento e de conteúdo, por escrito</li
            ><li><span>→</span>Conversa de devolutiva para explicar cada ponto</li></ul
          >
        </div>
      </div>
    </div>
  </section>

  <section class="secao secao--claro">
    <div class="container">
      <div v-reveal class="blog-topo">
        <h2 style="margin: 0">O que você recebe</h2>
        <p class="lead" style="margin: 0"
          >Para tatuadores, body piercers e estúdios de tatuagem com trabalho de qualidade e demanda, mas agenda
          irregular.</p
        >
      </div>
      <ul class="lista-simples" style="margin-top: 32px; font-size: 1.15rem">
        <li>Auditoria de 5 a 8 perfis de referência do seu estilo.</li>
        <li>Mapa do que o seu público-alvo já engajou.</li>
        <li>Plano de posicionamento e de conteúdo, por escrito.</li>
        <li>Conversa de devolutiva para explicar cada ponto.</li>
      </ul>
    </div>
  </section>

  <section class="secao secao--escura">
    <div class="container">
      <h2 v-reveal>Prazo e valor</h2>
      <p class="lead" style="max-width: 58ch"
        >Entregamos em {{ negocio.prazoDiagnostico }} depois da confirmação. O valor é informado na devolutiva do
        Raio-X, e se você seguir para o projeto, o Diagnóstico entra como parte dele.</p
      >
    </div>
  </section>

  <section class="secao">
    <div class="container faq-grid">
      <h2 v-reveal>Perguntas frequentes</h2>
      <div v-reveal>
        <BaseDetails titulo="Preciso fazer o Raio-X antes?"
          ><p>Sim. É por ele que entendemos o seu caso e conversamos sobre o próximo passo.</p></BaseDetails
        >
        <BaseDetails titulo="Quanto custa?"><p>O valor é informado na devolutiva do Raio-X.</p></BaseDetails>
        <BaseDetails titulo="E se eu não fechar o projeto depois?"
          ><p>O plano é seu. Você decide como e com quem executar.</p></BaseDetails
        >
      </div>
    </div>
  </section>

  <section class="cta-final">
    <img :src="comBase(FOTO_FUNDO.diagnostico)" alt="" width="1600" height="900" loading="lazy" decoding="async" />
    <div v-reveal class="container">
      <h2>O primeiro passo é o <span style="color: var(--amarelo)">Raio-X gratuito.</span></h2>
      <p>Gratuito. Mostramos 3 achados sobre o que o seu perfil comunica e para quem.</p>
      <CtaButton texto="Começar pelo Raio-X gratuito" posicao="fim" />
    </div>
  </section>
</template>
