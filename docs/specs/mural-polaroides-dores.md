# Spec: Mural de polaroides em "Você já pensou isso?"
Data: 2026-12-11

## Contexto
Hoje a seção da Home tem uma lista de 6 frases à esquerda e uma foto única à direita (carrossel). O pedido do Guto: imagens e textos aparecem **juntos**; as imagens viram **polaroides empilhadas umas sobre as outras** e as **frases ficam em volta** das polaroides, que representam os sentimentos.

## Fluxo do usuário
1. Chega na seção: vê a pilha de 6 polaroides (levemente giradas, sobrepostas) no centro e as 6 frases ao redor (3 de cada lado no desktop).
2. A cada ~3,8 s uma polaroide sobe ao topo e fica reta; a frase correspondente ganha destaque.
3. Passar o mouse, focar com teclado ou clicar numa frase traz a polaroide dela ao topo e pausa a troca.
4. (Removido em 2026-12-12) O botão "Pausar troca automática" saiu da home por decisão de produto; a troca segue pausando com mouse, foco e movimento reduzido.

## Decisões de design (entrevista)
- Frases: **todas visíveis ao mesmo tempo**, em volta da pilha.
- Interação: **troca automática com pausa** (hover/foco/botão), uma polaroide por vez ao topo com a frase dela destacada.
- Mobile: **frases coladas nas bordas da pilha** (compactas, sem lista abaixo); verificar legibilidade em 375 px.
- Mantidos: título, lead e as 6 frases da Home; fotos de `public/fotos/dor/`; acessibilidade (reduced-motion, pausa, conteúdo sem JS).
- Polaroides decorativas (`alt=""`): a frase carrega o sentido.
- Substitui `CarrosselDores` (removido, com seus testes migrados).

## Tarefas (fatiadas em TDD)
- [x] [CF-33] Mural renderiza 6 polaroides empilhadas e 6 frases ao redor (3 esq./3 dir.) — Testes: 6 `.mural__polaroide`, 6 frases, rotações distintas, 1ª no topo
- [x] [CF-34] Troca automática leva a polaroide e a frase ativas — Testes: timers, `aria-current`, classe de topo
- [x] [CF-35] Clique/foco/hover numa frase traz a polaroide dela ao topo e pausa — Testes: eventos
- [x] [CF-36] Botão de pausa com `aria-pressed` — Testes: alterna texto e para o timer
- [x] [CF-37] HTML pré-renderizado já contém todas as frases e a pilha — Testes: render sem montar timers
- [x] [CF-38] Home usa o mural no lugar do carrossel — Testes: Home tem `.mural`, não tem `.dores`
- [x] [CF-39] Layout mobile 375 px sem overflow e frases legíveis — Testes: CSS (breakpoint) + verificação no navegador
- [x] [CI-20] `prefers-reduced-motion`: sem troca, sem botão de pausa, sem transição; seleção manual funciona
- [x] [CI-21] Sem frases → nada renderiza; 1 frase → sem timer/pausa
- [x] [CI-22] Foto que falha mantém moldura de papel (polaroide não quebra)
- [x] [CI-23] axe 0 violações, contraste ≥ 4,5:1, alvos ≥ 24 px
- [x] [CI-24] Teclado: Tab/Enter/Espaço nas frases, sem armadilha de foco
