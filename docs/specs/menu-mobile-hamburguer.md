# Spec: menu hambúrguer no celular
Data: 21/12/2026
Branch: `feat/menu-mobile-hamburguer`

## Contexto
No celular a barra fixa do topo mostra a logo, os três links (Método, Diagnóstico, Blog) e o botão "Pedir Raio-X", e
ocupa duas linhas da tela. O CTA do Raio-X já aparece em todas as páginas, então não precisa ficar na barra.

## Fluxo do usuário
1. Abaixo de 900px a barra mostra só a logo e o botão de menu (três riscos).
2. Ao tocar, abre um painel logo abaixo da barra com Método, Diagnóstico, Blog e, no fim, "Pedir Raio-X".
3. O painel fecha ao tocar num link, ao tocar de novo no botão, ao apertar Esc ou ao trocar de página.
4. Desktop (900px ou mais): igual a hoje (links e CTA na barra).
5. Páginas com cabeçalho reduzido (`/raio-x`, `/obrigado`): sem menu e sem botão de menu.
6. No `/raio-x` a barra reduzida ganha o botão "Pedir Raio-X", que leva direto ao formulário (`#form-raiox`); no
   `/obrigado` continua só a logo. No celular o botão e a logo cabem na mesma linha (barra de 65px).
7. Links de âncora (como o do formulário) rolam até o alvo deixando a barra fixa e mais 16px livres acima.

## Decisões de design
- Sem JavaScript (pré-render), o cabeçalho continua como hoje (links e CTA visíveis, sem botão); o botão e o painel
  só entram depois do mount.
- Acessibilidade: botão com `aria-expanded`, `aria-controls` e nome "Menu"; o painel é o `nav` "Principal" mais o CTA.
- A barra continua fixa no topo, mas compacta (só logo e botão).
- O botão do `/raio-x` vem da meta de rota `ctaForm` (a âncora do formulário), ao lado de `semMenu`; rastreia
  `clique_cta` com `posicao: topo-form`.
- O `scrollBehavior` do roteador foi para `src/lib/rolagem.js`: o `vue-router` não respeita o `scroll-padding-top`.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Pré-render sem botão e com links e CTA — Testes: HTML do SSR com nav, 3 links e CTA, sem botão.
- [x] [CF-02] Depois do mount: botão fechado — Testes: botão "Menu" com `aria-expanded="false"` e `aria-controls`.
- [x] [CF-03] Abrir e fechar pelo botão — Testes: `aria-expanded` alterna e o painel ganha/perde `cab--aberto`.
- [x] [CF-04] Fechar com Esc (foco volta ao botão), ao clicar num link e ao trocar de rota.
- [x] [CI-01] Cabeçalho reduzido não tem botão nem menu.
- [x] [CI-02] axe sem violações com o menu fechado e aberto.
- [x] [CF-05] Navegador: 375px mostra só logo e botão; o painel abre sem rolagem horizontal; desktop inalterado.
- [x] [CF-06] Botão para o formulário na barra do `/raio-x` — Testes: `a.btn[href="#form-raiox"]` na barra, rastreio
  `topo-form`; `/obrigado` sem botão; cabeçalho completo ignora `ctaForm`.
- [x] [CF-07] Rolagem de âncora com a barra fixa — Testes: `top` = altura da barra + 16, sem barra = 16, sem âncora =
  topo, histórico usa a posição salva.
- [x] [CI-03] Em 375px a barra reduzida fica numa linha só (botão e logo compactados).

## Legibilidade dos heros com foto no celular (auditoria-UX)
Medido em 375px: o véu da foto se estica pelo hero (~1270px) e cobre só 29% atrás do título; rótulo colado no título;
traço amarelo cruza as linhas vizinhas. Contraste médio passa, mas a textura da foto atrapalha (pior 10% do amarelo: 3,2:1).
- [x] [CF-01..05] `tests/heroMobile.spec.js`: véu mínimo de 65% no celular, 16px entre rótulo e título, `.lead`/selos em
  `--papel` com sombra de texto, traço contido na linha. Bloco `/* hero mobile */` no fim do `main.css`.
- [x] Limite de CSS (CF-14) subido para 66 KB.

