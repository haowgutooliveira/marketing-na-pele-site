# Spec: nova UI da Home "/"
Data: 21/12/2026
Branch: `feat/ajustes-de-ui` (a antiga `feat/raio-x-nova-ui`, renomeada: a Home entra no mesmo PR da /raio-x)
Desenho aprovado: prancheta "Home" do canvas https://claude.ai/artifact/8JcpwVS8gcf8Q4E4pXjpxc

## Contexto
A nova /raio-x passou a ter o "momento WOW". A Home ainda segue o layout do template: hero com foto, artigos do blog
logo depois, mural, causa, "método em 3 passos", FAQ e CTA. A /auditoria-UX da Home (nota azul no canvas) apontou:

1. Os artigos eram a 2ª seção e tiravam o visitante da página antes de ele entender o problema e a oferta.
2. Não aparecia o que acontece depois do Raio-X (Diagnóstico e projeto): não ficava claro por que o time é o próximo passo.
3. Faltava diferenciação frente à agência genérica e ao gestor de tráfego (objeção "já tentei" do Dossiê).
4. O texto da causa citava "bio" e "feed", o que revela o que analisamos (regra do fundador).
5. CTAs com textos diferentes para o mesmo destino.

## Fluxo do usuário
1. Hero com a foto de tatuador ao fundo (a de hoje), o H1 e o apoio de hoje, 3 selos e o cartão "Sua agenda do mês":
   o visitante alterna "Hoje" (semana cheia, semana vazia) e "Com o perfil certo" (semanas no mesmo ritmo).
2. "Você já pensou isso?": 4 cards com foto e frase de dor (os CardsDor da /raio-x).
3. O porquê: "Não é o seu trabalho. É para quem o seu perfil fala.", sem citar bio/feed, com 3 itens numerados ao lado.
4. Por que a gente: 3 pilares (CardsEntrega) e a lista do que a gente não faz.
5. O caminho (fundo azul): Raio-X (grátis, "Você começa aqui", com CTA) → Diagnóstico de Território (pago) →
   Agenda por Evidência (projeto sob proposta), e a nota "não há obrigação".
6. "Para ler antes de decidir": 3 artigos.
7. FAQ (as 5 perguntas de hoje) e CTA final de hoje.

## Decisões de design (entrevista)
- Branch: continua na branch da /raio-x, renomeada para `feat/ajustes-de-ui`.
- Agenda do hero: interativa (2 botões com `aria-pressed`, legenda em `role="status"`), transição desligada com
  `prefers-reduced-motion`; sem JS mostra o estado "Hoje". A foto do tatuador continua no fundo do hero.
- Dores: 4 cards com foto (CardsDor), não o mural de 6 frases.
- Textos: os do canvas. Única troca: o pilar 2 dizia "a gente entende o que o seu cliente ideal quer ver", parecido
  demais com a frase-exemplo que o fundador vetou; vira "a gente lê os dados do seu mercado para entender quem é o
  seu cliente ideal".
- A Home continua montada por JSON (`home.json` + `PaginaModular`): as seções novas viram módulos registrados em
  `src/lib/paginas.js`, e os prazos usam os marcadores `{{negocio.prazoRaioX}}` e `{{negocio.prazoDiagnostico}}`.
- Sem preço do Diagnóstico, sem "lotar", sem ROI, sem revelar o que analisamos.

## Componentes
- Novos no kit (`base/`, com teste, story e linha no `ComoUsar.mdx`):
  - `AgendaComparativa`: grade de semanas × dias que alterna entre estados (props `titulo`, `estados`, `dias`, `nota`).
  - `CardsCaminho`: passos em lista ordenada (`selo`, `meta`, `titulo`, `texto`, `destaque`) com slot `acao` por passo.
- Extensão do kit: `ModuloStage` ganha `selos` (lista) e um slot lateral; sem eles o HTML não muda (goldens de
  /metodo e /diagnostico intactos).
- Módulos de seção novos (`secoes/`, registrados no JSON): `SecaoHeroAgenda`, `SecaoDores`, `SecaoCausa`,
  `SecaoDiferenciais` (CardsEntrega + ListaFiltro "nao"), `SecaoCaminho` (CardsCaminho + CtaButton).
- Reutilizados: CardsDor, CardsEntrega, ListaFiltro, SecaoArtigosDestaque, SecaoFaq, SecaoCtaFinal, CtaButton.

## Tarefas (fatiadas em TDD)
- [ ] [CF-K1] `AgendaComparativa` — Testes: começa no 1º estado (botão com `aria-pressed="true"`, legenda e células
  marcadas do estado 1); clicar no 2º troca `aria-pressed`, a legenda e as células; grade `aria-hidden`.
- [ ] [CF-K2] `CardsCaminho` — Testes: `ol` com um `li` por passo, selo só no passo que tem, classe de destaque,
  slot `acao` recebe o passo e o índice.
- [ ] [CF-K3] `ModuloStage` com `selos` e lateral — Testes: renderiza `ul` de selos e `.modulo-stage__lateral` com o
  conteúdo do slot e a classe `modulo-stage--com-lateral`; sem eles o HTML é idêntico ao de antes.
- [ ] [CF-01] Hero da Home — Testes: H1, rótulo, apoio e botão de hoje; 3 selos; cartão "Sua agenda do mês" com os
  2 estados e a nota "Ilustração · não é um resultado prometido"; foto de fundo mantida.
- [ ] [CF-02] Dores — Testes: seção "Você já pensou isso?" logo depois do hero, com 4 `.cards-dor__card`.
- [ ] [CF-03] Causa — Testes: depois das dores; H2 de hoje; contém "não diz para quem ele é" e a frase do Raio-X;
  3 itens numerados; CTA "Ver para quem o meu perfil fala" com `posicao=causa`.
- [ ] [CF-04] Por que a gente — Testes: H2 "Não é agência genérica. É marketing feito para tatuagem."; 3 cards; lista
  "nao" com 3 itens.
- [ ] [CF-05] Caminho — Testes: 3 passos na ordem Raio-X → Diagnóstico → Agenda por Evidência; prazos vindos de
  `negocio`; só o 1º tem o selo "Você começa aqui" e o CTA ao /raio-x (`posicao=caminho`); links para /diagnostico e
  /metodo; nota "Não há obrigação".
- [ ] [CF-06] Artigos depois do caminho — Testes: "Para ler antes de decidir" com 3 cards, depois do caminho e antes
  do FAQ.
- [ ] [CF-07] Ordem das seções — Testes: hero, dores, causa, diferenciais, caminho, artigos, FAQ, CTA final; os
  testes antigos da Home e o golden de "/" atualizados de propósito.
- [ ] [CI-01] Copy proibida — Testes: a Home renderizada não contém bio/feed, "auditamos", "engajamento",
  "referências", "lotar", "R$", "à mão", "nossa equipe".
- [ ] [CI-02] Movimento reduzido — Testes: o CSS desliga a transição da agenda em `prefers-reduced-motion`.
- [ ] [CI-03] Conteúdo inválido — Testes: `validarPagina` recusa `SecaoCaminho` sem `passos` e `SecaoHeroAgenda` sem
  `agenda`, apontando o campo.
- [ ] [CI-04] Acessibilidade — Testes: o axe da Home continua sem violações; um só H1.
