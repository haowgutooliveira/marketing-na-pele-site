<script setup>
import CtaButton from '../components/base/CtaButton.vue'
import { useSeo } from '../composables/useSeo.js'
useSeo({ titulo: 'Agenda por Evidência: o método | Marketing na Pele', descricao: 'Antes de criar um post, auditamos quem já atrai o seu cliente ideal e produzimos só o que o mercado já provou que engaja.', caminho: '/metodo' })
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
  <section class="pagina leitura">
    <span class="eyebrow">O método</span>
    <h1>Agenda por Evidência</h1>
    <p class="lead">A maioria do marketing para tatuador começa por postar mais. O nosso começa por descobrir o que o seu cliente ideal já mostrou que quer ver.</p>
    <h2>Como funciona</h2>
    <ol class="lista-simples">
      <li><strong>Auditamos o mercado.</strong> Concorrentes diretos, indiretos e referências que já atendem o cliente que você quer atrair.</li>
      <li><strong>Identificamos o que engajou.</strong> O que o público já curtiu, comentou e salvou. Os dados dos perfis analisados são a prova.</li>
      <li><strong>Definimos a comunicação.</strong> Estilo, cliente-alvo e linguagem do seu perfil.</li>
      <li><strong>Desenhamos e implantamos a jornada.</strong> Seis etapas, do primeiro olhar à recomendação.</li>
    </ol>
    <h2>A jornada do cliente</h2>
    <ol class="lista-simples">
      <li v-for="j in jornada" :key="j[0]"><strong>{{ j[0] }}.</strong> {{ j[1] }}</li>
    </ol>
    <p style="margin: 28px 0"><CtaButton texto="Ver isso aplicado no meu perfil" posicao="fim" /></p>
  </section>
</template>
