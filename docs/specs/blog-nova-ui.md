# Spec: nova UI do /blog, das páginas de tema e do template de artigo
Data: 21/12/2026
Branch: `feat/ajustes-de-ui` (mesmo PR da /raio-x, da Home, da /metodo e da /diagnostico)
Desenho aprovado: pranchetas "/blog" e "/blog/:artigo" do canvas https://claude.ai/artifact/8JcpwVS8gcf8Q4E4pXjpxc

## Contexto
A /auditoria-UX (nota laranja ao lado das pranchetas) apontou:

1. /blog: o topo é só "Blog", sem dizer para quem é nem o que a pessoa ganha lendo.
2. Os filtros usam o nome interno do tema ("Instagram que converte"); a persona pensa na dor ("só pedem desconto").
3. O banner da lista não diz o que o Raio-X entrega.
4. Nada liga os artigos ao método.
5. Artigo: a trilha repete o título inteiro logo acima do H1.
6. A foto de capa vem depois do hero e empurra o texto para baixo.
7. Não há noção de quanto falta para terminar.
8. O banner final diz "Você leu o diagnóstico geral", que confunde com o Diagnóstico de Território (pago).
9. "Continue lendo" não diz por que aqueles artigos.

## Fluxo do usuário
### /blog e /blog/pilar/:pilar (mesmo layout)
1. Hero escuro com foto (`ModuloStage`): rótulo, H1 com "cliente certo." em destaque (no tema: o nome do tema e a
   descrição), link "Escolher por onde começar" (#dores) e, ao lado, o artigo mais recente com o selo "Mais recente".
2. "O que mais pesa na sua agenda hoje?" (#dores): um cartão por tema com artigo, com a frase da dor, o nome do tema e
   quantos artigos tem, mais "Ver todos os artigos". Cada cartão leva à página do tema; o atual fica marcado
   (`aria-current="page"`).
3. Os demais artigos em cards (tema em selo, título, resumo de hoje, minutos e "Ler →").
4. Faixa azul "Do artigo para o seu perfil": título, o que o Raio-X entrega (3 achados, 20 minutos de conversa,
   gratuito em até `negocio.prazoRaioX`) e o botão (`posicao: blog-lista`).
5. "Por trás dos artigos": CTA final (`SecaoCtaFinal`) que leva ao método (/metodo).

### /blog/:slug
1. Hero escuro: trilha "Blog / tema" (sem repetir o título), H1, autor, data e minutos; a capa fica ao lado do texto.
2. Coluna lateral (fixa no desktop): barra "Você leu N%", sumário com o tópico atual e o convite curto ao Raio-X
   (`cta-topo`, `posicao: topo-artigo`).
3. Texto: "Resumo em 30 segundos", corpo, "Pausa rápida" no meio (faixa azul com a pergunta do tema e o que a pessoa recebe,
   `posicao: meio`) e o autor.
4. "Depois da leitura" (`cta-fim`): a escada em 4 passos com "Você está aqui" na leitura (Ler e entender, Raio-X,
   Diagnóstico de Território, Agenda por Evidência) e o botão do tema (`posicao: fim`).
5. "Continue no mesmo tema": 3 relacionados (mesmo tema primeiro, como hoje) e "Ver todos de <tema>".
6. Celular: barra fina de progresso presa no topo e o sumário recolhido antes do texto.

## Decisões de design (entrevista)
- Cada dor leva à página do tema (sem filtro na própria página); as páginas de tema ganham o mesmo layout.
- Os cards usam o resumo de hoje (sem campo novo nos artigos).
- No celular: barra fina no topo + sumário recolhível; a coluna fixa só no desktop.
- A frase da dor fica no `PILARES` (`dor`), ao lado do nome do tema.
- Sem JavaScript (pré-render): a barra fica em 0% e o sumário aberto; tudo continua navegável.
- Sem preço, sem citar o que analisamos, voz "a gente".
- Desvio do desenho: "Por trás dos artigos" usa o CTA final com foto (`SecaoCtaFinal`), não os 3 blocos claros, para
  não criar CSS novo.

## Componentes
- Novos no kit (`base/`, com teste, story e linha no `ComoUsar.mdx`):
  - `EscolhaTema`: cartões-link de dor/tema com `aria-current` no atual.
  - `BarraLeitura`: progresso de leitura (`role="progressbar"`, "Você leu N%").
- Estendidos no kit (props opcionais, sem mudar quem já usa):
  - `ArticleCard`: `selo` (ex.: "Mais recente").
  - `BannerCta`: `rotulo` e `itens` (lista do que a pessoa recebe); visual vira a faixa azul.
  - `Breadcrumb`: item com `to` é sempre link (para a trilha terminar no tema).
  - `TocSticky`: recolhido no celular depois do mount.
  - `SecaoLinhaPassos`: `cta` opcional ({ texto, posicao, origem }).
- Da feature: `BlogIndice.vue` (hero + dores + lista + faixa + método), usado por `BlogView` e `PilarView`.

## CSS
`main.css` está a 63 bytes do limite de 60 KB. Saem as regras que ficam sem uso (`.blog-topo`, `.destaque`,
`.artigo-capa`, `.cta-topo`, o visual antigo do `.banner-cta`); entram as do blog novo. Se ainda passar, sobe o
limite do teste CF-14 para 64 KB (decisão a aprovar junto com esta spec).

## Testes que mudam de propósito
- `tests/pages.spec.js`: chips viram os cartões de dor (com "Ver todos").
- `tests/redesign/paginas.spec.js` CF-26/CF-27: H1 novo, sem `.destaque`, capa no hero, CTAs (meio na faixa, fim na
  escada).
- `tests/raioXPosicionamento.spec.js` CF-06/CF-07: `cta-topo` na coluna lateral; título do fim novo; faixa da lista
  depois dos cards.
- `tests/redesign/hero-h1-largura.spec.js` CF-02: sai `.blog-topo h1` (o H1 do blog passa a ser o do `ModuloStage`).

## Tarefas (fatiadas em TDD)
- [x] [CF-01] `EscolhaTema` — Testes: um link por item, `aria-current="page"` só no atual, frase/tema/info no texto,
  lista vazia não renderiza.
- [x] [CF-02] `BarraLeitura` — Testes: `role="progressbar"` com `aria-valuenow`, texto "Você leu N%", valor fora de
  0–100 é limitado.
- [x] [CF-03] `ArticleCard` com `selo`; `BannerCta` com `rotulo`/`itens`; `Breadcrumb` com link no último item com
  `to`; `SecaoLinhaPassos` com `cta` — Testes: aparecem só quando informados.
- [x] [CF-04] /blog — Testes: H1 com "cliente certo.", mais recente com selo no hero, cartões de dor só dos temas com
  artigo + "Ver todos" (atual), 7 cards no total, faixa com 3 itens e `blog-lista`, CTA para /metodo.
- [x] [CF-05] /blog/pilar/:pilar — Testes: H1 = nome do tema, cartão do tema com `aria-current`, só artigos do tema;
  tema sem artigo continua 404.
- [x] [CF-06] Artigo, hero e lateral — Testes: trilha sem o título, capa com alt no hero, barra de leitura, sumário,
  `cta-topo` na lateral com `topo-artigo`.
- [x] [CF-07] Artigo, meio e fim — Testes: faixa do meio com título e botão do tema e os itens; escada com "Você está
  aqui" no passo 1 e botão com a origem; nenhum "diagnóstico geral".
- [x] [CF-08] Relacionados — Testes: título "Continue no mesmo tema", 3 cards sem o próprio, link para o tema.
- [x] [CI-01] Sem IntersectionObserver/scroll (pré-render): barra em 0% e sumário aberto, sem erro.
- [x] [CI-02] Tema sem frase de dor usa o nome do tema.
- [x] [CI-03] a11y (axe) de /blog, de um tema e de um artigo sem violações; 375px sem rolagem horizontal.

## Ajuste: tema filtra dentro da página (pedido do fundador)
Clicar num cartão de dor não leva mais a outra "página de tema" com hero trocada e rolagem ao topo. `/blog` e
`/blog/pilar/:pilar` são a mesma página (mesmo componente, `PilarView` removida): a hero fica sempre a padrão, com o
artigo mais recente do blog; abaixo dos cartões entra o bloco `#tema` (nome, descrição, último artigo do tema com selo
"Mais recente do tema" e os demais). As URLs de tema continuam existindo (SSG, sitemap, título e canonical por tema).
- [x] [CF-05] Hero padrão e bloco `#tema` abaixo dos cartões; `/blog` sem bloco; mesmo componente nas duas rotas.
- [x] [CF-08] `scrollBehavior` e foco não saltam ao filtrar (`/blog` <-> `/blog/pilar/x`); sair da lista segue indo ao topo.
- [x] `useSeo` aceita função (reativo) para o título/canonical acompanharem o tema.
