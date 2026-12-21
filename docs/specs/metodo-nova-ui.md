# Spec: nova UI da /metodo
Data: 21/12/2026
Branch: `feat/ajustes-de-ui` (mesmo PR da /raio-x e da Home)
Desenho aprovado: prancheta "/metodo" do canvas https://claude.ai/artifact/8JcpwVS8gcf8Q4E4pXjpxc

## Contexto
A /raio-x e a Home ganharam o "momento WOW"; a /metodo ainda é o layout do template (hero, texto longo, "Como funciona"
em 3 passos com foto e a jornada em 6 rótulos). A /auditoria-UX da /metodo (nota verde no canvas) apontou:

1. O texto "Por que postar mais não resolve" cita bio, feed e destaques: revela o que analisamos (regra do fundador).
2. Duas numerações concorrentes (3 passos e 6 etapas) confundem o modelo mental.
3. A jornada é uma lista de rótulos abstratos ("Receita", "Recorrência").
4. A página não diz o que a pessoa recebe nem o que garantimos.
5. Termina sem FAQ e sem mostrar por onde começar.

## Fluxo do usuário
1. Hero com a foto de hoje (`/fotos/20.jpg`), H1 "Agenda por Evidência" (com "Evidência" em destaque), o apoio de hoje,
   CTA "Ver isso aplicado no meu perfil" e link "Ver a jornada completa" (#jornada); ao lado, as 3 camadas do método
   em cards escalonados.
2. Contraste (SecaoComparar): "A maioria começa pelo post. A gente começa pelo cliente."
3. A causa, sem bio/feed/destaques, fechando com a frase aprovada "antes do próximo post, entendemos…".
4. As 3 fases (fundo azul): Entender, Posicionar, Implantar, cada uma com "Você recebe:".
5. A jornada em abas (6 etapas), com "Para o seu cliente" e "Na sua agenda" por etapa.
6. Compromissos: diagnóstico em 10 dias úteis, relatório todo mês, contrato mensal sem multa (aviso de 30 dias) e
   "não prometemos número de clientes".
7. Por onde começar: Raio-X → Diagnóstico → projeto (SecaoCaminho, fundo claro).
8. FAQ "Dúvidas sobre o método" (5 objeções do Dossiê) e CTA final.

## Decisões de design (entrevista)
- Termos de contrato e relatório mensal: podem aparecer em público (aprovado).
- Jornada: abas acessíveis (setas, Home e End trocam a etapa), começa em "Atrair". O HTML pré-renderizado mostra as
  6 etapas em lista; a troca por abas só liga depois que o JS monta.
- FAQ: como no desenho.
- Prazos por marcadores `{{negocio.prazoRaioX}}` e `{{negocio.prazoDiagnostico}}`.
- Sem revelar o que analisamos, sem preço, sem "lotar", sem ROI.

## Componentes
- Novos no kit (`base/`, com teste, story e linha no `ComoUsar.mdx`):
  - `JornadaAbas`: abas (tablist) de etapas com painel de 2 blocos e barra de progresso decorativa.
  - `PilhaCamadas`: cards numerados escalonados (o último com destaque).
- Extensões do kit: `CardsEntrega` com `numero` opcional e `entrega` opcional ("Você recebe: …"), sem mudar o HTML de
  quem já usa (sem comentários `v-if`).
- Módulos de seção: `SecaoHeroCamadas` (ModuloStage + PilhaCamadas), `SecaoFases` (CardsEntrega em fundo azul),
  `SecaoJornadaAbas` (JornadaAbas em fundo escuro). `SecaoCausa` ganha `fecho` (parágrafo em destaque) e
  `SecaoCaminho` ganha `fundo` (`azul`, padrão, ou `claro`); `SecaoDiferenciais` serve aos compromissos.
- Reutilizados: SecaoComparar, SecaoFaq, SecaoCtaFinal, CardsCaminho, ListaFiltro.

## Tarefas (fatiadas em TDD)
- [x] [CF-K1] `JornadaAbas` — Testes: 1ª aba selecionada e só o 1º painel visível depois de montar; clique e setas
  (→, ←, Home, End) trocam a aba, o foco e o painel; `aria-controls`/`aria-labelledby` ligados; sem violações axe.
- [x] [CF-K2] `PilhaCamadas` — Testes: `ol` com um item por camada, número, título e texto; destaque no item marcado.
- [x] [CF-K3] `CardsEntrega` com `numero` e `entrega` opcionais — Testes: sem número não há `.cards-entrega__n`; com
  `entrega` aparece "Você recebe:"; o HTML de quem não usa não muda (goldens).
- [x] [CF-01] Hero — Testes: H1 "Agenda por Evidência", apoio de hoje, CTA ao Raio-X, link #jornada, 3 camadas.
- [x] [CF-02] Contraste — Testes: frase e as 2 colunas (marketing comum × Agenda por Evidência).
- [x] [CF-03] Causa — Testes: sem bio/feed/destaques; contém "não dizer para quem ele é" e a frase de fecho aprovada.
- [x] [CF-04] Fases — Testes: rótulo "Como funciona", 3 cards Entender/Posicionar/Implantar, cada um com "Você recebe:".
- [x] [CF-05] Jornada — Testes: seção #jornada com 6 abas na ordem Atrair → Recomendação.
- [x] [CF-06] Compromissos — Testes: 4 cards, com "10 dias úteis", "Relatório todo mês", "sem multa" e "30 dias".
- [x] [CF-07] Por onde começar — Testes: 3 passos, CTA do Raio-X com `posicao=caminho`, link para /diagnostico.
- [x] [CF-08] FAQ e CTA final — Testes: as 5 perguntas novas; CTA final ao /raio-x.
- [x] [CF-09] Ordem das seções — Testes: hero, contraste, causa, fases, jornada, compromissos, caminho, FAQ, final;
  testes antigos da /metodo e o golden de /metodo atualizados de propósito.
- [x] [CI-01] Copy proibida — Testes: a /metodo não contém bio, feed, destaques, auditamos, engajamento, referências,
  lotar, R$, à mão, nossa equipe.
- [x] [CI-02] Conteúdo inválido — Testes: `validarPagina` recusa `SecaoJornadaAbas` sem `etapas` e `SecaoHeroCamadas`
  sem `camadas`.
- [x] [CI-03] Acessibilidade — Testes: axe da /metodo sem violações; um só H1.
