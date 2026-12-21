# Spec: nova UI da LP /raio-x (feat)

Data: 2026-12-21
Branch: `feat/raio-x-nova-ui`
Desenho de referência: canvas "LP Raio-X — nova UI" (https://claude.ai/artifact/8JcpwVS8gcf8Q4E4pXjpxc)

## Contexto

A /raio-x funcionava, mas não criava o "momento WOW" nem guiava a decisão: pulava do hero direto para um
formulário de 10 campos. A /auditoria-UX (2026-12-21) apontou:

1. Faltava o porquê (causa: o perfil não diz para quem ele é) e o que exatamente a pessoa recebe.
2. A causa, a escassez e a gratuidade estavam escondidas no FAQ.
3. Formulário longo sem indicação de progresso.
4. Faltava o filtro "é / não é para você", que qualifica o lead do ICP do Dossiê
   (tatuador com 2–8 anos, demanda irregular, dependente de indicação).

## Fluxo do usuário

1. Hero escuro: título aprovado + lead + CTA "Quero meu Raio-X do Posicionamento" (âncora `#form-raiox`) +
   números (3 achados · 20 min · 5 dias úteis) + celular com o perfil sendo escaneado e 3 marcadores de achado velados.
2. Espelho da dor: 4 cards com foto e frase do avatar.
3. O porquê: comparação "perfil que só mostra o trabalho" × "perfil que diz para quem é" + link para o formulário.
4. O que você recebe: 3 achados + 20 min de conversa (faixa azul) + garantias (gratuito, sem senha, só o que é público,
   sem promessa de resultado).
5. Como funciona: 4 passos com o tempo de cada um.
6. É / não é para você.
7. Formulário em 3 etapas (Seu perfil · Seu mercado · Contato) com barra de progresso; ao lado, escassez e garantias.
8. FAQ (mantém as 7 perguntas atuais) e CTA final.

## Decisões de design (entrevista de 2026-12-21)

- **Formulário:** 3 etapas, cada uma validando só os seus campos. Todos os campos continuam no DOM (`v-show`), para
  que envio, Supabase, WhatsApp, triagem e os testes atuais sigam iguais. "Continuar" valida a etapa e foca o 1º erro.
  Enter/submit em qualquer etapa roda a validação completa: se houver erro, vai para a etapa do 1º erro e o foca.
- **Copy:** literal do canvas. Regras de posicionamento do founder valem (voz plural, sem método, sem promessa de
  agenda cheia/ROI, sem Raio-X de exemplo).
- **Animação:** varredura + pulso em CSS; `prefers-reduced-motion: reduce` deixa tudo parado. Marcadores de achado
  escondidos abaixo de 560 px para não cortar.
- **Logo:** o da marca que já está no repositório (`LogoMarca` / `icone-marketing-na-pele.svg`), via `SiteHeader`
  reduzido. Nada de ícone montado à mão.
- **Componentes:** peças genéricas no kit `base/` com teste, story e linha no `ComoUsar.mdx`, feitas numa sub-branch
  local `feat/raio-x-nova-ui--componentes` mergeada na feature (commits locais, sem push).
- Reuso do kit/seções: `HeroEscuro`, `TracoMarca`, `SecaoComparar` (o porquê), `PassosNumerados` (estendido com
  `rotulo` opcional), `SecaoFaq` (perguntas atuais), `SecaoCtaFinal`, `BaseImagem`, `BaseButton`.

## Componentes novos no kit (base/)

- `CelularRaioX` — celular com perfil (avatar, @, grade 3×3 de fotos), véu azul, linha de varredura e N marcadores
  de achado velados (decorativo, `aria-hidden`). Props: `fotos`, `avatar`, `handle`, `achados` (padrão 3), `legenda`.
- `CardsDor` — grade de cards com foto decorativa em P&B e frase. Props: `frases` (`[{ frase, src, pos }]`).
- `CardsEntrega` — cards numerados do que a pessoa recebe. Props: `itens` (`[{ numero, titulo, texto, destaque? }]`).
- `ListaFiltro` — lista "é para você" / "não é para você". Props: `titulo`, `itens`, `variante` (`sim` | `nao`).
- `ProgressoEtapas` — barra de progresso com "Etapa X de N" e nome da etapa (`role="progressbar"`, `aria-valuenow`).
  Props: `atual`, `total`, `nome`.

## Tarefas (fatiadas em TDD)

### Sub-branch de componentes
- [x] [CF-K1] `ProgressoEtapas` — Testes: texto "Etapa 2 de 3", nome, `aria-valuenow/min/max`; `atual` fora do
  intervalo é limitado (0 → 1, 9 → total).
- [x] [CF-K2] `CelularRaioX` — Testes: 9 fotos decorativas (alt vazio), N marcadores, todo o bloco `aria-hidden`
  exceto a legenda; sem fotos não quebra (grade vazia).
- [x] [CF-K3] `CardsDor` — Testes: um card por frase, foto decorativa, frase em `figcaption`; lista vazia não
  renderiza a grade.
- [x] [CF-K4] `CardsEntrega` — Testes: número, título (h3) e texto por item; `destaque` muda a classe.
- [x] [CF-K5] `ListaFiltro` — Testes: título e itens; `variante="nao"` aplica a classe de negação; padrão `sim`.
- [x] [CF-K6] `PassosNumerados` com `rotulo` opcional — Testes: rótulo aparece quando existe; HTML sem rótulo igual ao
  atual (golden de /metodo e /diagnostico intacto).
- [x] [CF-K7] Stories + `ComoUsar.mdx` + `npm run build-storybook` verde.

### Formulário em etapas (lib + RaioXForm)
- [ ] [CF-01] `ETAPAS` e `etapaDoCampo(campo)` em `lib/raioxForm.js` — Testes: nome/insta/tipo/estilo → 1;
  cidade/referencias/faturamento/dor → 2; telefone/consentimento → 3.
- [ ] [CF-02] `validarEtapa(f, n)` — Testes: retorna só os erros dos campos da etapa n.
- [ ] [CF-03] RaioXForm abre na etapa 1 com barra "Etapa 1 de 3"; campos das etapas 2 e 3 ocultos (`v-show`).
- [ ] [CF-04] "Continuar" com etapa válida avança; "Voltar" retorna sem perder dados.
- [ ] [CF-05] Botão de envio "Quero meu Raio-X" só na etapa 3.
- [ ] [CI-01] "Continuar" com etapa inválida não avança, mostra erros só daquela etapa e foca o 1º campo inválido.
- [ ] [CI-02] Submit com erro numa etapa anterior leva à etapa do 1º erro e foca o campo.
- [ ] [CI-03] Testes atuais do formulário (envio, Supabase, duplicado, triagem, cidade, telefone) continuam verdes.

### Página
- [ ] [CF-06] RaioXView com as 8 seções na ordem do fluxo; um só H1 (o aprovado); CTA do hero e link do porquê
  apontam para `#form-raiox`.
- [ ] [CF-07] Hero mostra 3 números e o `CelularRaioX`; sem Raio-X de exemplo (marcadores sem texto).
- [ ] [CF-08] Seções "O que você recebe" (4 cards), "Como funciona" (4 passos com rótulo de tempo) e
  "É / não é para você" presentes com a copy do canvas.
- [ ] [CF-09] Cabeçalho reduzido usa `LogoMarca` (logo do repositório), sem menu.
- [ ] [CI-04] Copy proibida não aparece na página: "auditamos", "referências", "curtiu", "comentou", "salvou",
  "engajamento", "lotar", "nossa equipe".
- [ ] [CI-05] `prefers-reduced-motion: reduce` desliga varredura e pulso (regra CSS presente).
- [ ] [CI-06] a11y (axe) sem violações na /raio-x; FAQ ainda responde grátis/senha/agenda cheia; `?de=` inválido ignorado.
