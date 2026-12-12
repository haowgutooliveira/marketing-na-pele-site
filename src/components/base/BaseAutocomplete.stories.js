import { ref } from 'vue'
import BaseAutocomplete from './BaseAutocomplete.vue'

const OPCOES = [
  { id: 'a', texto: 'Santos - SP', secundario: 'Brasil' },
  { id: 'b', texto: 'Santo André - SP', secundario: 'Brasil' },
  { id: 'c', texto: 'Santa Maria - RS', secundario: 'Brasil' },
]

function historia(props, valorInicial = 'San') {
  return {
    render: () => ({
      components: { BaseAutocomplete },
      setup() {
        const v = ref(valorInicial)
        return { v, props, OPCOES }
      },
      template: `<div class="campo" style="max-width: 420px; padding: 24px 24px 220px">
        <label for="demo">Cidade e estado</label>
        <BaseAutocomplete id="demo" v-model="v" v-bind="props" @selecionar="v = $event.texto" @limpar="v = ''" />
      </div>`,
    }),
  }
}

export default { title: 'Base/BaseAutocomplete', component: BaseAutocomplete }

export const ComSugestoes = historia({ opcoes: OPCOES, selo: 'Powered by Google' })
export const Carregando = historia({ opcoes: [], carregando: true })
export const SemResultados = historia({
  opcoes: [],
  semResultados: true,
  mensagemSemResultados: 'Nenhuma cidade encontrada',
})
export const ComErro = historia({ opcoes: [], erro: 'Busca indisponível. Digite a sua cidade e estado.' })
export const Vazio = historia({ opcoes: [] }, '')
