# Spec: H1 em 4.25rem e mais largura de texto nos heros
Data: 2026-12-11

## Contexto
O H1 do site está grande demais (teto 5.25rem na regra global; Blog, Método e Sobre chegam a 8–12rem) e, nos heros escuros, as headlines e subheadlines ficam apertadas na coluna esquerda (grid 1fr/1fr, ~570px num container de 1240px).

## Fluxo do usuário
1. Visitante abre Home, Raio-X ou Diagnóstico em desktop: vê o H1 e o lead numa coluna de texto mais larga (70%); a imagem (pilha de polaroids / foto) segue com o tamanho atual, posicionada no fundo à direita do hero, com o texto passando por cima.
2. Em qualquer página, o H1 nunca passa de 4.25rem.
3. Em telas estreitas (< 900px) o hero volta a uma coluna, imagem abaixo do texto, como hoje.

## Decisões de design
- Escopo H1: **todos** os H1 do site (regra global `h1` e os H1 com tamanho próprio: `.blog-topo h1`, `.metodo-topo h1`, `.sobre-grid h1`, `.pagina h1`, `.artigo-hero h1`) passam a usar o mesmo `clamp(2.1rem, 5.7vw, 4.25rem)` (proporção 0,81 do clamp antigo: mín 2.6→2.1, 7vw→5.7vw, máx 5.25→4.25).
- Heros afetados pela largura: Home, Raio-X, Diagnóstico (os que têm slot `lateral`). Hero de Artigo não muda de layout.
- Largura: coluna de texto 70%. A imagem **não encolhe**: vai para o fundo do hero (`position: absolute`, lado direito, atrás do texto, `z-index` abaixo do texto) e o texto passa por cima quando houver sobreposição.
- Legibilidade: texto sobre a imagem exige um degradê de proteção (tinta → transparente, da esquerda para a direita) entre texto e imagem, mantendo contraste ≥ 4,5:1.
- Mobile (< 900px): sem absolute; layout empilhado atual.
- Sem mudança em props/slots de `HeroEscuro.vue` (a mudança é CSS; só entra classe/atributo se os testes exigirem).

## Tarefas (fatias TDD)
- [x] [CF-01] H1 global em 4.25rem — Testes: `main.css` define `h1` com `clamp(2.1rem, 5.7vw, 4.25rem)`; nenhum seletor `h1` do CSS tem teto acima de 4.25rem.
- [x] [CF-02] H1 com tamanho próprio unificados — Testes: `.blog-topo h1`, `.metodo-topo h1`, `.sobre-grid h1`, `.pagina h1`, `.artigo-hero h1` usam o mesmo clamp (sem font-size maior que 4.25rem).
- [x] [CF-03] Texto do hero mais largo — Testes: `.hero-escuro__in` com coluna de texto de 70% em desktop (>= 900px) e `.hero-escuro__texto` sem limitar largura do `.lead` abaixo de ~60ch.
- [x] [CF-04] Imagem do hero ao fundo — Testes: em desktop `.hero-escuro__lateral` é `position: absolute` à direita, com `z-index` menor que o do texto; texto com `position: relative` e z-index maior.
- [x] [CF-05] Degradê de proteção do texto — Testes: existe gradiente de proteção no hero com lateral; contraste do par texto/fundo continua ≥ 4,5:1 (teste existente de contraste segue verde).
- [x] [CI-01] Mobile — Testes: abaixo de 900px `.hero-escuro__lateral` volta a `position: static` (empilhado, sem sobreposição).
- [x] [CI-02] Hero sem lateral (Artigo) — Testes: `.artigo-hero` continua em 1 coluna e `HeroEscuro` sem slot lateral não renderiza `.hero-escuro__lateral`.
- [x] [CI-03] Regressão — Testes: suíte completa (`npm run test:unit`) e `npm run build` verdes; H1 único por página mantido.

## Componentes da plataforma
- Reutilizados: `HeroEscuro`, `PilhaPolaroid`, `FotoArtigo`. Nenhum componente novo; nada a componentizar (mudança é só CSS).
- [x] [CF-06] Hero do artigo do blog — H1 já usa `--fs-h1` (4.25rem); coluna de texto do hero do artigo a 70% em desktop e H1 sem `max-width: 20ch`. Testes: CF-06 em `hero-h1-largura.spec.js`.
