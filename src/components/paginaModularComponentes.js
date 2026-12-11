// Mapa nome do módulo (src/lib/paginas.js) → componente Vue. Imports estáticos: o pré-render (vite-ssg)
// precisa do HTML completo, sem carregamento assíncrono.
import ModuloStage from './base/ModuloStage.vue'
import ModuloTextoCompleto from './base/ModuloTextoCompleto.vue'
import ModuloTextoImagem from './base/ModuloTextoImagem.vue'
import ModuloImagem from './base/ModuloImagem.vue'
import MuralDores from './base/MuralDores.vue'
import PassosNumerados from './base/PassosNumerados.vue'
import BannerCta from './base/BannerCta.vue'
import SecaoSobre from './secoes/SecaoSobre.vue'
import SecaoMetodoTopo from './secoes/SecaoMetodoTopo.vue'
import SecaoJornada from './secoes/SecaoJornada.vue'
import SecaoDiagnosticoTopo from './secoes/SecaoDiagnosticoTopo.vue'
import SecaoComparar from './secoes/SecaoComparar.vue'
import SecaoListaSimples from './secoes/SecaoListaSimples.vue'
import SecaoTextoEscuro from './secoes/SecaoTextoEscuro.vue'
import SecaoFaq from './secoes/SecaoFaq.vue'
import SecaoCtaFinal from './secoes/SecaoCtaFinal.vue'
import SecaoLeitura from './secoes/SecaoLeitura.vue'
import SecaoMural from './secoes/SecaoMural.vue'
import SecaoArtigosDestaque from './secoes/SecaoArtigosDestaque.vue'

export const COMPONENTES = {
  ModuloStage,
  ModuloTextoCompleto,
  ModuloTextoImagem,
  ModuloImagem,
  MuralDores,
  PassosNumerados,
  BannerCta,
  SecaoSobre,
  SecaoMetodoTopo,
  SecaoJornada,
  SecaoDiagnosticoTopo,
  SecaoComparar,
  SecaoListaSimples,
  SecaoTextoEscuro,
  SecaoFaq,
  SecaoCtaFinal,
  SecaoLeitura,
  SecaoMural,
  SecaoArtigosDestaque,
}
