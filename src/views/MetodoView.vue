<script setup>
import CtaButton from '../components/base/CtaButton.vue'
import PassosNumerados from '../components/base/PassosNumerados.vue'
import FotoArtigo from '../components/base/FotoArtigo.vue'
import { FOTO_HERO } from '../data/fotos.js'
import { vReveal } from '../lib/reveal.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({
  titulo: 'Agenda por Evidência: o método | Marketing na Pele',
  descricao:
    'Antes de criar um post, auditamos quem já atrai o seu cliente ideal e produzimos só o que o mercado já provou que engaja.',
  caminho: '/metodo',
})
const passos = [
  {
    titulo: 'Auditamos o mercado.',
    texto: 'Concorrentes diretos, indiretos e referências que já atendem o cliente que você quer atrair.',
  },
  {
    titulo: 'Identificamos o que engajou.',
    texto: 'O que o público já curtiu, comentou e salvou. Os dados dos perfis analisados são a prova.',
  },
  { titulo: 'Definimos a comunicação.', texto: 'Estilo, cliente-alvo e linguagem do seu perfil.' },
  { titulo: 'Desenhamos e implantamos a jornada.', texto: 'Seis etapas, do primeiro olhar à recomendação.' },
]
const jornada = [
  ['Atrair', 'O cliente certo encontra o seu trabalho.'],
  ['Ativar', 'O perfil ajuda a decidir antes do primeiro "oi".'],
  ['Converter', 'Do orçamento ao sinal pago e à agenda marcada.'],
  ['Receita', 'Mais valor por cliente, com preço posicionado.'],
  ['Recorrência', 'O cliente volta para a próxima peça.'],
  ['Recomendação', 'Quem gostou indica, de forma estruturada.'],
]
</script>

<template>
  <section class="pagina container metodo-topo">
    <span v-reveal class="rotulo">O método</span>
    <div v-reveal class="blog-topo" style="margin-top: 24px">
      <h1>Agenda por Evidência</h1>
      <p class="lead"
        >A maioria do marketing para tatuador começa por postar mais. O nosso começa por descobrir o que o seu cliente
        ideal já mostrou que quer ver.</p
      >
    </div>
    <div v-reveal style="margin-top: 56px"
      ><FotoArtigo
        :src="FOTO_HERO.metodo.src"
        :alt="FOTO_HERO.metodo.alt"
        proporcao="21/9"
        :largura="1600"
        :altura="686"
        carregamento="eager"
    /></div>
    <h2 v-reveal style="margin-top: 80px">Como funciona</h2>
    <PassosNumerados v-reveal class="passos-num--duas" :itens="passos" />
  </section>

  <section class="secao secao--escura">
    <div class="container">
      <h2 v-reveal>A jornada do cliente</h2>
      <ol class="jornada">
        <li v-for="(j, i) in jornada" :key="j[0]" v-reveal>
          <span class="jornada__n">{{ String(i + 1).padStart(2, '0') }} →</span><strong>{{ j[0] }}</strong
          ><span>{{ j[1] }}</span>
        </li>
      </ol>
      <p style="margin-top: 40px"><CtaButton texto="Ver isso aplicado no meu perfil" posicao="fim" /></p>
    </div>
  </section>
</template>
