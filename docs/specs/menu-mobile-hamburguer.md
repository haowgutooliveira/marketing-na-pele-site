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
5. Páginas com cabeçalho reduzido (`/raio-x`, `/obrigado`): sem menu e sem botão.

## Decisões de design
- Sem JavaScript (pré-render), o cabeçalho continua como hoje (links e CTA visíveis, sem botão); o botão e o painel
  só entram depois do mount.
- Acessibilidade: botão com `aria-expanded`, `aria-controls` e nome "Menu"; o painel é o `nav` "Principal" mais o CTA.
- A barra continua fixa no topo, mas compacta (só logo e botão).

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Pré-render sem botão e com links e CTA — Testes: HTML do SSR com nav, 3 links e CTA, sem botão.
- [x] [CF-02] Depois do mount: botão fechado — Testes: botão "Menu" com `aria-expanded="false"` e `aria-controls`.
- [x] [CF-03] Abrir e fechar pelo botão — Testes: `aria-expanded` alterna e o painel ganha/perde `cab--aberto`.
- [x] [CF-04] Fechar com Esc (foco volta ao botão), ao clicar num link e ao trocar de rota.
- [x] [CI-01] Cabeçalho reduzido não tem botão nem menu.
- [x] [CI-02] axe sem violações com o menu fechado e aberto.
- [x] [CF-05] Navegador: 375px mostra só logo e botão; o painel abre sem rolagem horizontal; desktop inalterado.
