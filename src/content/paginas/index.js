// Páginas montadas por JSON (src/content/paginas/*.json), já validadas por lib/paginas.js.
// Imports estáticos (eager): o vite-ssg pré-renderiza o HTML completo.
import { validarPagina } from '../../lib/paginas.js'

const jsons = import.meta.glob('./*.json', { import: 'default', eager: true })

// pagina('metodo') → retorno de validarPagina(), pronto para o <PaginaModular :pagina>.
export function pagina(nome) {
  const arquivo = `${nome}.json`
  const json = jsons[`./${arquivo}`]
  if (!json) throw new Error(`Página ${arquivo} não existe em src/content/paginas`)
  return validarPagina(json, arquivo)
}
