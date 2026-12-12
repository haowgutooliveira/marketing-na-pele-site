# Spec: min-height do .modulo-stage em 91vh
Data: 2026-12-12

## Contexto
O `.modulo-stage` (hero de imagem do kit base) usa `min-height: clamp(420px, 70vh, 720px)` em `src/assets/main.css:100`. Queremos o Stage mais alto: 91vh. Como o teto de 720px anularia o 91vh na maioria das telas (a partir de ~791px de altura), os limites do clamp são escalados na mesma proporção (91/70 = 1,3).

## Fluxo do usuário
1. Visitante abre qualquer página com `ModuloStage` (Home, etc.): o Stage ocupa ~91% da altura da janela.
2. Em telas baixas o Stage nunca fica menor que 546px; em telas muito altas nunca passa de 936px.

## Decisões de design
- Regra final: `min-height: clamp(546px, 91vh, 936px)` (420→546, 720→936; ×1,3).
- Não existe fallback hoje; não será criada declaração extra (sem `min-height: 91vh;` antes do clamp). Os "fallbacks" são os limites mín/máx do clamp.
- Piso 546px aceito mesmo em telas baixas/mobile.
- Mudança só de CSS; nenhum componente, prop ou slot alterado. Nada a componentizar.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Clamp do Stage em 91vh com limites escalados — Testes: `main.css` define `.modulo-stage` com `min-height: clamp(546px, 91vh, 936px)`.
- [x] [CI-01] Sem resíduos do valor antigo — Testes: `main.css` não contém `clamp(420px, 70vh, 720px)`.
- [x] [CI-02] Regressão — Testes: `npm run test:unit` e `npm run build` verdes; demais declarações de `.modulo-stage` intactas.
