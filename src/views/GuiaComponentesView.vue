<script setup>
import BaseButton from '../components/base/BaseButton.vue'
import CtaButton from '../components/base/CtaButton.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import BaseAlert from '../components/base/BaseAlert.vue'
import Breadcrumb from '../components/base/Breadcrumb.vue'
import PassosNumerados from '../components/base/PassosNumerados.vue'
import FotoArtigo from '../components/base/FotoArtigo.vue'
import BannerCta from '../components/base/BannerCta.vue'
import MuralDores from '../components/base/MuralDores.vue'
import PilhaPolaroid from '../components/base/PilhaPolaroid.vue'
import { FOTOS_DOR, FOTO_HERO, FOTO_FUNDO } from '../data/fotos.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({
  titulo: 'Guia de componentes | Marketing na Pele',
  descricao: 'Kit de componentes do site.',
  caminho: '/guia-de-componentes',
  noindex: true,
})
</script>

<template>
  <section class="pagina container">
    <h1>Guia de componentes</h1>
    <h2>BaseButton</h2>
    <p
      >Botão ou link com variante. <BaseButton>Primário</BaseButton>
      <BaseButton variante="secundario">Secundário</BaseButton></p
    >
    <h2>CtaButton</h2>
    <p>Único CTA do site, sempre leva ao Raio-X. <CtaButton posicao="guia" /></p>
    <h2>BaseDetails</h2>
    <BaseDetails titulo="Pergunta de exemplo"><p>Resposta de exemplo.</p></BaseDetails>
    <h2>BaseAlert</h2>
    <BaseAlert tipo="erro">Mensagem de erro.</BaseAlert>
    <h2>Breadcrumb</h2>
    <Breadcrumb :items="[{ texto: 'Blog', to: '/blog' }, { texto: 'Artigo' }]" />
    <h2>HeroEscuro</h2>
    <p
      >Fundo escuro com grão, palavra em contorno e coluna lateral (slot "lateral"). Usado na Home, Raio-X, Diagnóstico
      e Artigo.</p
    >
    <h2>PilhaPolaroid</h2>
    <PilhaPolaroid :fotos="[FOTO_HERO.estilo, FOTO_HERO.trabalho, FOTO_HERO.cliente]" />
    <h2>MuralDores</h2>
    <p
      >Polaroides empilhadas com as frases em volta; troca sozinho, pausa em hover e foco, tem botão de pausa e não
      anima com movimento reduzido.</p
    >
    <MuralDores :frases="FOTOS_DOR" />
    <h2>PassosNumerados</h2>
    <PassosNumerados
      :itens="[
        { titulo: 'Primeiro', texto: 'Descrição.' },
        { titulo: 'Segundo', texto: 'Descrição.' },
      ]"
    />
    <h2>FotoArtigo</h2>
    <div style="max-width: 320px"><FotoArtigo :src="FOTO_HERO.estilo.src" :alt="FOTO_HERO.estilo.alt" /></div>
    <h2>BannerCta</h2>
    <BannerCta titulo="Quer ver isso no seu perfil?" :foto="FOTO_FUNDO.meio" posicao="guia" />
    <p>Também: SkipLink, TocSticky, ConsentBanner, ArticleCard e AuthorBox.</p>
  </section>
</template>
