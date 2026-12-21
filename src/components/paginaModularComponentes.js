// Mapa nome do módulo (src/lib/paginas.js) → componente Vue. Imports estáticos: o pré-render (vite-ssg)
// precisa do HTML completo, sem carregamento assíncrono.
import ModuloStage from './base/ModuloStage.vue'
import ModuloTextoCompleto from './base/ModuloTextoCompleto.vue'
import ModuloTextoImagem from './base/ModuloTextoImagem.vue'
import ModuloImagem from './base/ModuloImagem.vue'
import MuralDores from './base/MuralDores.vue'
import PassosNumerados from './base/PassosNumerados.vue'
import BannerCta from './base/BannerCta.vue'
import SecaoJornada from './secoes/SecaoJornada.vue'
import SecaoComparar from './secoes/SecaoComparar.vue'
import SecaoTextoEscuro from './secoes/SecaoTextoEscuro.vue'
import SecaoFaq from './secoes/SecaoFaq.vue'
import SecaoCtaFinal from './secoes/SecaoCtaFinal.vue'
import SecaoLeitura from './secoes/SecaoLeitura.vue'
import SecaoMural from './secoes/SecaoMural.vue'
import SecaoArtigosDestaque from './secoes/SecaoArtigosDestaque.vue'
import SecaoHeroAgenda from './secoes/SecaoHeroAgenda.vue'
import SecaoDores from './secoes/SecaoDores.vue'
import SecaoCausa from './secoes/SecaoCausa.vue'
import SecaoDiferenciais from './secoes/SecaoDiferenciais.vue'
import SecaoCaminho from './secoes/SecaoCaminho.vue'
import SecaoHeroCamadas from './secoes/SecaoHeroCamadas.vue'
import SecaoFases from './secoes/SecaoFases.vue'
import SecaoJornadaAbas from './secoes/SecaoJornadaAbas.vue'
import SecaoHeroDocumento from './secoes/SecaoHeroDocumento.vue'
import SecaoDuvidas from './secoes/SecaoDuvidas.vue'
import SecaoLinhaPassos from './secoes/SecaoLinhaPassos.vue'
import SecaoParaQuem from './secoes/SecaoParaQuem.vue'

export const COMPONENTES = {
  ModuloStage,
  ModuloTextoCompleto,
  ModuloTextoImagem,
  ModuloImagem,
  MuralDores,
  PassosNumerados,
  BannerCta,
  SecaoJornada,
  SecaoComparar,
  SecaoTextoEscuro,
  SecaoFaq,
  SecaoCtaFinal,
  SecaoLeitura,
  SecaoMural,
  SecaoArtigosDestaque,
  SecaoHeroAgenda,
  SecaoDores,
  SecaoCausa,
  SecaoDiferenciais,
  SecaoCaminho,
  SecaoHeroCamadas,
  SecaoFases,
  SecaoJornadaAbas,
  SecaoHeroDocumento,
  SecaoDuvidas,
  SecaoLinhaPassos,
  SecaoParaQuem,
}
