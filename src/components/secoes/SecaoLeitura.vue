<script>
// Página de leitura simples (módulo de seção de src/lib/paginas.js): H1 e, se houver, lead, blocos H2 + parágrafo,
// lista (ordenada ou de links internos) e botão. HTML idêntico ao das antigas Privacidade, Obrigado e 404.
//
// Função de render em vez de template: num template, cada parte opcional com v-if falso deixaria um
// <!--v-if--> no HTML (e no golden). Aqui a parte ausente simplesmente não entra na lista de filhos.
import { h } from 'vue'
import { RouterLink } from 'vue-router'
import BaseButton from '../base/BaseButton.vue'

export default {
  name: 'SecaoLeitura',
  props: {
    titulo: { type: String, required: true },
    lead: { type: String, default: '' },
    blocos: { type: Array, default: () => [] }, // [{ titulo, texto }]
    lista: { type: Object, default: null }, // { ordenada?, itens: [{ texto, para? }] }
    botao: { type: Object, default: null }, // { texto, para, variante? }
  },
  setup(props) {
    const item = (i) => h('li', { key: i.texto }, i.para ? [h(RouterLink, { to: i.para }, () => i.texto)] : i.texto)
    return () =>
      h(
        'section',
        { class: 'pagina leitura' },
        [
          h('h1', props.titulo),
          props.lead && h('p', { class: 'lead' }, props.lead),
          ...props.blocos.flatMap((b) => [h('h2', b.titulo), h('p', b.texto)]),
          props.lista && h(props.lista.ordenada ? 'ol' : 'ul', { class: 'lista-simples' }, props.lista.itens.map(item)),
          props.botao &&
            h('p', [h(BaseButton, { to: props.botao.para, variante: props.botao.variante }, () => props.botao.texto)]),
        ].filter(Boolean),
      )
  },
}
</script>
