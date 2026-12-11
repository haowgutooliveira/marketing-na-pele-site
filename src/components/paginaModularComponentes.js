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
}
