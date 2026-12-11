import ModuloTextoCompleto from './ModuloTextoCompleto.vue'

const texto = `A gente começa olhando **quem já atrai o cliente que você quer**.

- Concorrentes diretos e indiretos
- Referências que o seu público segue

Veja o [método completo](/metodo) ou siga a gente no [Instagram](https://instagram.com/marketingnapele).`

export default {
  title: 'Módulos/ModuloTextoCompleto',
  component: ModuloTextoCompleto,
  args: { titulo: 'Como trabalhamos', texto },
  render: (args) => ({
    components: { ModuloTextoCompleto },
    setup: () => ({ args }),
    template: '<ModuloTextoCompleto v-bind="args" />',
  }),
}

export const FundoPapel = {}
export const FundoClaro = { args: { fundo: 'claro' } }
export const HtmlCruEscapado = { args: { texto: 'Isto <b>não</b> vira negrito: <script>alert(1)</script>' } }
