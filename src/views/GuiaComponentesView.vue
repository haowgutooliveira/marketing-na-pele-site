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
import BaseImagem from '../components/base/BaseImagem.vue'
import ModuloStage from '../components/base/ModuloStage.vue'
import ModuloTextoImagem from '../components/base/ModuloTextoImagem.vue'
import ModuloTextoCompleto from '../components/base/ModuloTextoCompleto.vue'
import ModuloImagem from '../components/base/ModuloImagem.vue'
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
      >Fundo escuro com grão, palavra em contorno e coluna lateral (slot "lateral"). Usado no Raio-X e no Artigo (as
      páginas por JSON abrem com o ModuloStage).</p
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
    <h2>BaseImagem</h2>
    <p
      >Foto responsiva: AVIF e WebP em 4 larguras, com largura e altura, carregamento preguiçoso e alt obrigatório (ou
      decorativa).</p
    >
    <div style="max-width: 320px"><BaseImagem :src="FOTO_HERO.estilo.src" :alt="FOTO_HERO.estilo.alt" /></div>

    <p
      >Módulos de página, com estrutura adaptada do gp-vue-boilerplate (Grabarz &amp; Partner, MIT) e montados por JSON
      em src/content/paginas.</p
    >
    <h2>ModuloStage</h2>
    <ModuloStage
      titulo="Sua agenda cheia, com os"
      destaque="clientes certos."
      apoio="Foto cheia, título sobreposto, apoio, CTA ao Raio-X e link secundário opcional."
      :imagem="FOTO_HERO.trabalho"
      :cta="{ posicao: 'guia' }"
      :link="{ texto: 'Ver como funciona', para: '/metodo' }"
    />
    <h2>ModuloTextoImagem</h2>
    <ModuloTextoImagem
      titulo="Texto e foto lado a lado"
      texto="Texto em **markdown** seguro. A foto troca de lado só no CSS (`lado`)."
      :imagem="FOTO_HERO.cliente"
      lado="esquerda"
      :link="{ texto: 'Entender o método', para: '/metodo' }"
    />
    <h2>ModuloTextoCompleto</h2>
    <ModuloTextoCompleto titulo="Texto corrido" texto="Título e markdown, sem HTML cru vindo do JSON." />
    <h2>ModuloImagem</h2>
    <ModuloImagem :imagem="FOTO_HERO.estilo" legenda="Legenda opcional (figcaption só quando há legenda)." />
    <p>Também: SkipLink, TocSticky, ConsentBanner, ArticleCard e AuthorBox.</p>
  </section>
</template>
