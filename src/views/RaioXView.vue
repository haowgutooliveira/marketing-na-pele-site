<script setup>
// LP do Raio-X do Posicionamento (spec docs/specs/raio-x-nova-ui.md). Ordem: hero, dor, porquê, o que recebe,
// como funciona, para quem é, formulário, FAQ e CTA final. Todo CTA desta página desce ao formulário.
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import RaioXForm from '../components/RaioXForm.vue'
import HeroEscuro from '../components/base/HeroEscuro.vue'
import TracoMarca from '../components/base/TracoMarca.vue'
import CelularRaioX from '../components/base/CelularRaioX.vue'
import CardsDor from '../components/base/CardsDor.vue'
import CardsEntrega from '../components/base/CardsEntrega.vue'
import PassosNumerados from '../components/base/PassosNumerados.vue'
import ListaFiltro from '../components/base/ListaFiltro.vue'
import SecaoComparar from '../components/secoes/SecaoComparar.vue'
import SecaoFaq from '../components/secoes/SecaoFaq.vue'
import SecaoCtaFinal from '../components/secoes/SecaoCtaFinal.vue'
import { origemValida } from '../content/index.js'
import { negocio } from '../data/negocio.js'
import { FOTO_FUNDO } from '../data/fotos.js'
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
const ANCORA = '#form-raiox'
const CTA = 'Quero meu Raio-X do Posicionamento'

const CELULAR = ['06', '36', '22', '32', '39', '41', '01', '40', '28'].map((n) => `/fotos/${n}.jpg`)
const NUMEROS = [
  { valor: '3 achados', texto: 'sobre o seu perfil' },
  { valor: '20 min', texto: 'de conversa com a gente' },
  { valor: negocio.prazoRaioX, texto: 'para você receber' },
]
const DORES = [
  { frase: '“Dependo só de indicação.”', src: '/fotos/dor/taylen-hippoly.jpg', pos: '50% 20%' },
  { frase: '“Cliente me pediu desconto de novo.”', src: '/fotos/dor/miguel-rodrigu.jpg', pos: '50% 35%' },
  { frase: '“Posto todo dia e a agenda não enche.”', src: '/fotos/dor/cottonbro-5319.jpg', pos: '50% 25%' },
  { frase: '“Semana cheia, semana vazia. Nunca sei.”', src: '/fotos/dor/pavel-danilyuk.jpg', pos: '60% 50%' },
]
const COMPARAR = [
  {
    rotulo: 'Perfil que só mostra o trabalho',
    titulo: 'O cliente vê tatuagem bonita. Não vê se é para ele.',
    simbolo: '×',
    itens: ['“Quanto fica uma pequena?”', 'Pede desconto antes de falar da ideia', 'Some depois do orçamento'],
  },
  {
    rotulo: 'Perfil que diz para quem é',
    titulo: 'O cliente se reconhece. Chega já escolhendo você.',
    simbolo: '✓',
    destaque: true,
    itens: [
      'Chega falando do seu estilo, não do preço',
      'Entende por que o seu trabalho custa o que custa',
      'Marca e volta para a próxima sessão',
    ],
  },
]
const ENTREGA = [
  {
    numero: '01',
    titulo: 'O que o seu perfil comunica hoje, e para quem',
    texto: 'O motivo de o cliente certo passar reto, dito em linguagem simples.',
  },
  {
    numero: '02',
    titulo: 'Quem é o cliente que escolhe o seu trabalho',
    texto: 'Com base em dados do seu mercado, não em achismo.',
  },
  {
    numero: '03',
    titulo: 'O que mudar primeiro',
    texto: 'Para você parar de adivinhar o que postar a partir de amanhã.',
  },
  {
    numero: '+20',
    titulo: 'Minutos de conversa com a gente',
    texto: 'Por WhatsApp ou vídeo, para explicar cada achado e tirar as suas dúvidas.',
    destaque: true,
  },
]
const GARANTIAS = [
  'Gratuito',
  'Não pedimos a sua senha',
  'Só olhamos o que é público',
  'Sem promessa de resultado antes de conhecer o seu caso',
]
const PASSOS = [
  { rotulo: '3 minutos', titulo: 'Você preenche', texto: 'Seu @, seu estilo e onde você atende.' },
  { rotulo: '1 clique', titulo: 'Envia no WhatsApp', texto: 'A mensagem já vai pronta. É só tocar em enviar.' },
  { rotulo: `Até ${negocio.prazoRaioX}`, titulo: 'A gente analisa', texto: 'Você não precisa fazer nada nessa etapa.' },
  {
    rotulo: '20 minutos',
    titulo: 'Conversa',
    texto: 'Você recebe os 3 achados e sai sabendo o que fazer primeiro.',
  },
]
const E_PARA = [
  'Você é tatuador, body piercer ou estúdio e já tem trabalho de qualidade.',
  'Já tem demanda, mas ela vem irregular ou depende de indicação.',
  'Quer ser escolhido pelo trabalho, não pelo preço.',
]
const NAO_E_PARA = [
  'Está começando agora e ainda monta o portfólio.',
  'Procura uma fórmula pronta de post ou de “viralizar”.',
  'Quer competir sendo o mais barato da cidade.',
]
const FAQ = [
  {
    pergunta: 'É realmente grátis?',
    resposta:
      'Sim. O Raio-X não tem custo. Depois dele, se fizer sentido, apresentamos o Diagnóstico de Território, que é um serviço pago e aprofundado. Não há obrigação.',
  },
  {
    pergunta: 'Por que é gratuito?',
    resposta:
      'É assim que entendemos o seu caso antes de falar de qualquer projeto. Como cada análise é individual, atendemos um número limitado de perfis por semana.',
  },
  {
    pergunta: 'Por que postar mais não resolve?',
    resposta:
      'Porque o problema pode estar antes do post: um perfil que mostra bom trabalho, mas não diz para quem ele é. Mais posts de um perfil assim trazem mais contatos do mesmo tipo. O Raio-X do Posicionamento mostra para quem o seu perfil está falando hoje.',
  },
  {
    pergunta: 'Para quem é o Raio-X?',
    resposta:
      'Para tatuadores, body piercers e estúdios que já têm demanda e querem atrair o cliente que paga o que o trabalho vale. Como cada análise é individual, damos prioridade a quem já está nessa fase.',
  },
  { pergunta: 'Precisam da minha senha?', resposta: 'Não. Analisamos só o que é público no seu perfil.' },
  {
    pergunta: 'Vocês prometem agenda cheia?',
    resposta:
      'Não. Não prometemos resultado antes de analisar o seu caso. O Raio-X do Posicionamento mostra onde está o problema, para você decidir com clareza.',
  },
  {
    pergunta: 'Funciona para body piercer e estúdio?',
    resposta: 'Sim. A leitura considera o seu tipo de serviço e o cliente que você quer atender.',
  },
]
</script>

<template>
  <HeroEscuro palavra="RAIO-X" data-secao="hero">
    <span v-reveal class="rotulo rotulo--amarelo rotulo--escuro"
      >Raio-X do Posicionamento · gratuito · análise individual · sem senha</span
    >
    <h1 v-reveal
      >O cliente que paga o que você vale já passou pelo seu perfil.
      <span class="traco">O que ele viu?<TracoMarca /></span
    ></h1>
    <p v-reveal class="lead"
      >Ele decide em segundos, antes de mandar a primeira mensagem. Se o perfil não deixa claro para quem é o seu
      trabalho, ele passa reto ou chega pedindo desconto. O Raio-X do Posicionamento mostra o que está acontecendo no
      seu perfil, e por quê.</p
    >
    <div v-reveal class="acoes"
      ><a class="btn btn--primario desce" :href="ANCORA">{{ CTA }}</a
      ><span class="raiox-tempo">Leva 3 minutos para pedir.</span></div
    >
    <ul v-reveal class="raiox-numeros">
      <li v-for="n in NUMEROS" :key="n.valor"
        ><strong>{{ n.valor }}</strong
        ><span>{{ n.texto }}</span></li
      >
    </ul>
    <template #lateral
      ><CelularRaioX v-reveal :fotos="CELULAR" avatar="/fotos/17.jpg" legenda="O seu perfil, do jeito que o cliente vê"
    /></template>
  </HeroEscuro>

  <section class="secao" data-secao="dor">
    <div class="container">
      <div class="raiox-cabeca">
        <h2 v-reveal>Alguma dessas já passou pela sua cabeça?</h2>
        <p v-reveal class="lead"
          >Trabalho bom você já tem. O que falta é o cliente certo chegar sabendo o que quer, e aceitando o seu
          preço.</p
        >
      </div>
      <CardsDor v-reveal :frases="DORES" />
    </div>
  </section>

  <SecaoComparar
    class="secao--claro"
    data-secao="porque"
    frase="Postar mais não resolve"
    frase-destaque="quando o problema vem antes do post."
    :colunas="COMPARAR"
  >
    <p v-reveal class="raiox-fecho"
      >Um perfil pode mostrar trabalho excelente e, mesmo assim, não dizer para quem ele é. O Raio-X mostra de qual lado
      o seu perfil está hoje. <a :href="ANCORA">Pedir o meu</a></p
    >
  </SecaoComparar>

  <section class="secao secao--azul" data-secao="recebe">
    <div class="container">
      <div class="raiox-cabeca">
        <div>
          <span v-reveal class="rotulo rotulo--amarelo">O que chega no seu WhatsApp</span>
          <h2 v-reveal>Um Raio-X feito para o seu perfil. Não um checklist genérico.</h2>
        </div>
        <p v-reveal class="lead">Cada análise é individual, por isso atendemos poucos perfis por semana.</p>
      </div>
      <CardsEntrega v-reveal :itens="ENTREGA" />
      <ul class="raiox-garantias">
        <li v-for="g in GARANTIAS" :key="g">{{ g }}</li>
      </ul>
    </div>
  </section>

  <section class="secao" data-secao="como">
    <div class="container">
      <h2 v-reveal>Do pedido à conversa, em 4 passos.</h2>
      <PassosNumerados v-reveal class="passos-num--quatro" :itens="PASSOS" />
    </div>
  </section>

  <section class="secao secao--escura" data-secao="para-quem">
    <div class="container raiox-filtro">
      <div>
        <span v-reveal class="rotulo rotulo--amarelo rotulo--escuro">Antes de pedir</span>
        <h2 v-reveal>O Raio-X não é para todo mundo.</h2>
        <p v-reveal>Como cada análise é individual, damos prioridade a quem já está pronto para o próximo nível.</p>
      </div>
      <ListaFiltro v-reveal titulo="É para você se" :itens="E_PARA" />
      <ListaFiltro v-reveal titulo="Não é para você se" :itens="NAO_E_PARA" variante="nao" />
    </div>
  </section>

  <section class="secao" data-secao="form">
    <div class="container raiox-grid">
      <aside v-reveal>
        <span class="rotulo">Seu próximo passo</span>
        <h2>Peça o seu Raio-X do Posicionamento.</h2>
        <p class="lead">Leva 3 minutos. A resposta chega no seu WhatsApp em até {{ negocio.prazoRaioX }}.</p>
        <div class="raiox-escassez">
          <strong>Poucas análises por semana</strong>
          <p>Cada Raio-X é individual. Quando a semana enche, os próximos pedidos entram na fila da seguinte.</p>
        </div>
        <p class="nota-mono">Gratuito. Análise individual. Sem senha. Resposta em até {{ negocio.prazoRaioX }}.</p>
        <ul class="raiox-check">
          <li>Gratuito, sem compromisso</li>
          <li>Não pedimos a sua senha</li>
          <li>Seus dados ficam só com a gente (<RouterLink to="/privacidade">privacidade</RouterLink>)</li>
        </ul>
      </aside>
      <div id="form-raiox"><RaioXForm :origem="origem" /></div>
    </div>
  </section>

  <SecaoFaq class="secao--claro" data-secao="faq" titulo="Ainda na dúvida?" :perguntas="FAQ" />

  <SecaoCtaFinal
    data-secao="final"
    :foto="FOTO_FUNDO.fim"
    titulo="Hoje alguém viu o seu perfil e não mandou mensagem."
    texto="Descubra o porquê antes da próxima semana vazia."
    :cta="{ texto: CTA, href: ANCORA }"
  />
</template>
