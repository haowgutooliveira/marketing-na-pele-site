# Plano de UX e Arquitetura de Informação: Site, Blog-Portal e Landing da Marketing na Pele

**Fase 1 da auditoria de UX. Nada foi implementado. Aguarda aprovação.**
**Data:** 11/12/2026

## Contexto auditado

| Item | O que existe hoje |
|---|---|
| 7 artigos (`artigos/*/artigo-*.html`) | Fragmentos de HTML sem `<!DOCTYPE>`, `<html lang>` nem `<body>`. Sem cabeçalho, rodapé, menu ou CTA. 27 marcadores de imagem (`<!-- IMAGEM -->`) sem imagem. Canonical relativo (`/agenda-cheia-tatuador`). FAQ presente como seção, sem marcação `FAQPage`. Sem JSON-LD no artigo conferido. |
| 60 temas (`Plano de conteúdo`) | 60 posts em 7 fases, de diagnóstico a conversão. Os 7 artigos cobrem os temas T01 a T08 aproximadamente. |
| Landing (`Oferta/raio-x.html`) | Página isolada. Sem ligação com o blog. Erro de formulário genérico. Sem link de pular conteúdo. |
| Identidade visual | Paleta (azul `#0736F5`, amarelo `#F7C407`, magenta `#C3086D`, creme `#FFFFFA`, preto) e logotipo (3 barras). **A pasta só tem logo e paleta.** Os materiais sobre o Guto ficam fora deste repositório. |

**Usuário final:** tatuador, body piercer ou dono de estúdio, 2 a 8 anos de carreira, no celular, vindo do Google (artigo ou anúncio) ou do Instagram, com pouco tempo e desconfiança de "mais um curso de marketing".
**Tarefa principal:** entender em segundos se a Marketing na Pele resolve a agenda dele e dar o próximo passo (pedir o Raio-X).
**Usuário secundário:** tatuador que vai conferir quem é o Guto antes de responder.

---

## Diagnóstico

O conteúdo é forte e o SEO está bem pensado, mas hoje nada conecta o artigo ao serviço. Quem lê "agenda cheia" não tem para onde ir. Falta a casca do site (navegação, rodapé, CTA, relacionados) e a ponte do artigo para o Raio-X.

**Score por camada:**
- Don Norman (Cognitivo): **Crítico** (jornada sem Gulf of Execution resolvido: o leitor não sabe o próximo passo)
- NN/G Heurísticas: **6/10 violadas** (H1, H3, H4, H6, H9, H10)
- WCAG 2.2: **4 critérios nível A** (1.1.1, 2.4.1, 3.1.1, 3.3.1) e **2 nível AA** (3.2.3 e 2.4.11, este a prevenir no cabeçalho fixo)

---

## Achados: Camada 1, Don Norman

### CRÍTICO. Modelo conceitual. Blog e agência não se falam
**Onde:** os 7 artigos e a landing.
**Problema:** o artigo ensina, a landing vende, e não há caminho entre os dois. O usuário constrói o modelo "isso é um blog de dicas", não "isso é uma agência especializada".
**Impacto:** tráfego orgânico que não vira lead. É o objetivo comercial do site.
**Melhoria proposta:** todo artigo termina e passa pelo meio com um CTA contextual para o Raio-X. A home e o menu explicam em uma frase o que a Marketing na Pele faz e para quem.

### CRÍTICO. Gulf of Execution. Artigo sem próximo passo
**Onde:** fim de cada artigo.
**Problema:** o artigo termina em "Conclusão" e para.
**Impacto:** o leitor fecha a aba. Não há "ler mais" nem ação.
**Melhoria proposta:** bloco final fixo com 1 CTA primário (Raio-X) e 3 artigos relacionados do mesmo pilar, em ordem de profundidade.

### ALTO. Mapeamento natural. A arquitetura precisa espelhar o problema do tatuador, não o organograma da agência
**Onde:** navegação e categorias do blog.
**Problema:** os 60 temas estão em fases do funil (Diagnóstico, Método). O leitor pensa em problemas ("agenda vazia", "cliente pede desconto").
**Melhoria proposta:** o blog se organiza em **6 pilares por problema** (abaixo). As fases do plano de conteúdo ficam como ordem interna, não como menu.

### ALTO. Discoverability. Quem é o Guto e por que confiar
**Onde:** o site inteiro (hoje não existe "Sobre").
**Problema:** o maior ativo é a autoridade do founder e o método de auditoria. Nada disso está visível.
**Melhoria proposta:** página **Sobre** curta, assinatura do Guto no topo de cada artigo (caixa de autor) e menção ao método de auditoria com dados.

### ALTO. Feedback. Formulário do Raio-X
**Onde:** `raio-x.html`.
**Problema:** o erro é uma mensagem única ("Preencha todos os campos"), sem dizer qual campo. Depois do envio, o próximo passo depende de o usuário copiar uma mensagem.
**Melhoria proposta:** erro por campo, na linha do campo. Estado de sucesso com "o que acontece agora" em 3 passos e prazo. Botão com estado de carregamento quando houver envio real.

### MÉDIO. Constraints. Campos do formulário
**Problema:** WhatsApp aceita qualquer texto, @ do Instagram aceita sem arroba.
**Melhoria proposta:** normalizar o @ automaticamente, máscara de telefone com DDD, `inputmode` e `autocomplete` corretos.

### MÉDIO. Consistência de linguagem
**Problema:** o plano usa "método", "sistema de captação", "funil de decisão". A pesquisa de mercado alerta contra jargão de marketing sem tradução.
**Melhoria proposta:** glossário editorial curto (ex.: "cliente certo", "Agenda cheia e previsível") aplicado em menus, botões e títulos de seção.

---

## Achados: Camada 2, Heurísticas NN/G

### H1: Visibilidade do status. Onde estou?
**Onde:** artigos longos.
**Problema:** o índice existe, mas não indica a seção atual.
**Melhoria proposta:** índice fixo no desktop com seção ativa e, no celular, índice recolhível no topo.

### H3: Controle e liberdade. Artigo sem saída
**Onde:** artigos e landing.
**Problema:** sem breadcrumb, sem voltar ao hub, sem menu.
**Melhoria proposta:** breadcrumb (Blog > Pilar > Artigo) e menu global.

### H4: Consistência e padrões
**Onde:** artigos vs landing.
**Problema:** dois estilos, dois cabeçalhos (um deles inexistente).
**Melhoria proposta:** um CSS único e componentes compartilhados (cabeçalho, rodapé, botão, cartão de artigo).

### H6: Reconhecimento vs memorização
**Onde:** blog.
**Problema:** o usuário que leu o artigo de "agenda vazia" não vê o que mais existe.
**Melhoria proposta:** cartões de relacionados e página de pilar com "comece por aqui".

### H9: Ajuda na recuperação de erros
**Onde:** formulário.
**Problema:** erro não indica o campo nem como corrigir.
**Melhoria proposta:** mensagem específica por campo ("Informe o seu @ do Instagram, por exemplo @seuperfil").

### H10: Ajuda e documentação
**Onde:** landing.
**Problema:** o FAQ é bom, mas a landing não tem ligação com o Diagnóstico nem com o processo completo.
**Melhoria proposta:** link "Como funciona o Diagnóstico" e página própria.

---

## Achados: Camada 3, WCAG 2.2

### 3.1.1 Idioma da página (A). Artigos
**Problema:** sem `<html lang="pt-BR">`.
**Melhoria proposta:** documento completo com `lang="pt-BR"`.

### 1.1.1 Conteúdo não textual (A). 27 imagens
**Problema:** hoje são comentários; quando virarem `<img>`, precisam de `alt`.
**Melhoria proposta:** cada imagem entra com `alt` descritivo ou `alt=""` se decorativa. Diagramas ganham descrição em texto no corpo.

### 2.4.1 Pular blocos (A)
**Problema:** sem "Pular para o conteúdo".
**Melhoria proposta:** link no topo de todas as páginas.

### 3.3.1 e 3.3.3 Identificação e sugestão de erros (A e AA)
**Problema:** erro único e genérico.
**Melhoria proposta:** erro por campo, ligado ao campo por `aria-describedby`, com `aria-invalid`.

### 2.4.11 Foco não obstruído (AA). A prevenir
**Problema:** cabeçalho fixo pode cobrir o campo em foco.
**Melhoria proposta:** `scroll-padding-top` igual à altura do cabeçalho.

### 3.2.3 Navegação consistente (AA)
**Problema:** hoje não há navegação.
**Melhoria proposta:** menu na mesma ordem em todas as páginas.

### 1.4.3 e 1.4.11 Contraste (AA). Já atendido na landing; manter
**Cuidado:** amarelo `#F7C407` só com texto preto. Magenta `#C3086D` só com texto branco ou sobre fundo creme. Azul `#0736F5` sobre creme e com texto branco passam. Nenhum texto pequeno em amarelo sobre branco.

---

## Arquitetura de informação proposta

### Mapa do site

```
/                         Home
/raio-x                   Landing do Raio-X (conversão principal)
/diagnostico              Diagnóstico de Território (serviço pago)
/metodo                   Agenda por Evidência (como funciona)
/blog                     Portal do blog
  /blog/[pilar]           Hub de cada pilar (6)
  /blog/[slug]            Artigo
/sobre                    Guto Oliveira
/casos                    Cases (só publica quando houver cases publicáveis)
/privacidade              Política de privacidade (LGPD)
```

### Navegação
- **Principal (4 itens + CTA):** Blog · Método · Diagnóstico · Sobre · [Pedir Raio-X].
- **Rodapé:** os 6 pilares, Instagram @mktnapele, privacidade, contato.
- **Landing de anúncio:** cabeçalho reduzido (logo + CTA), para não dispersar quem veio do Google Ads. A landing continua acessível pela navegação normal.

### Os 6 pilares do blog (proposta a confirmar; mapeia os 60 temas)

| # | Pilar (linguagem do tatuador) | Temas do plano (exemplos) |
|---|---|---|
| 1 | **Agenda cheia e previsível** | T01, T02, T03, T07, T08, T24, T26 |
| 2 | **Cliente certo e preço** | T04, T05, T06, T34, T45 |
| 3 | **Instagram que converte** | T09, T11, T12, T17, T18, T19, T22, T43 |
| 4 | **Autoridade e posicionamento** | T10, T13, T14, T21, T31, T32, T37, T41 |
| 5 | **Estúdios e body piercers** | T15, T36, T38, T44, T46, T48 |
| 6 | **Anúncios e como escolher agência** | T49 a T60 |

### Templates

1. **Home.** Promessa em 1 frase + CTA Raio-X; as dores do tatuador em suas palavras; o método em 3 passos; 3 artigos em destaque; Guto em 3 linhas com link para Sobre; CTA final.
2. **Artigo.** Breadcrumb · título · autor (Guto), data, tempo de leitura · **"Resumo em 30 segundos"** (resumo de 3 linhas, útil para quem vem de SERP com Vídeos curtos e para citação por LLMs) · índice (fixo no desktop, recolhível no celular) · corpo · **CTA contextual no meio** (após 40–50% do texto) · FAQ em `<details>` com marcação `FAQPage` · caixa do autor · **3 relacionados** · CTA final.
3. **Hub de pilar.** Introdução curta, artigo "comece por aqui" em destaque, lista em ordem de profundidade, CTA.
4. **Landing Raio-X.** Mantém a estrutura atual. Adiciona link de pular conteúdo, erros por campo, estado de sucesso com 3 passos e ligação com o Diagnóstico.
5. **Diagnóstico.** O que é, para quem, o que entrega, prazo (10 dias úteis), garantia de processo, FAQ e CTA "Falar com o Guto". **Preço: decisão pendente** (ver abaixo).
6. **Sobre.** História do Guto com fatos verificáveis, a ferramenta própria de auditoria e como trabalha. Foto e prova vêm do Guto.

### Regras de CTA nos artigos
- **Um** CTA primário por página (Raio-X). Sem concorrência com outro botão de mesmo peso.
- O texto do botão muda por contexto (ex.: no artigo de "agenda vazia": "Ver o que o seu perfil comunica"). A promessa do botão é a do artigo.
- Nada de pop-up ou barra que cubra a leitura no celular.

### Google Ads: mensagem consistente
- Grupo de anúncios de fundo de funil ("agência de marketing para tatuadores", "marketing para estúdio de tatuagem") leva para `/raio-x`. O título do anúncio e o `<h1>` da landing dizem a mesma coisa (modelo conceitual consistente).
- Palavras informativas ("agenda cheia tatuador") ficam para o orgânico no início. Revisar depois dos dados reais.

### Medição (eventos, sem dado pessoal)
`ver_artigo`, `rolagem_50`, `clique_cta` (com posição: topo, meio, fim), `iniciar_raio_x`, `enviar_raio_x`, `clique_whatsapp`. Aviso de cookies com opção de recusar os não essenciais.

---

## O que vai ser implementado (escopo)

**Contexto técnico:** a pasta não é repositório git e não há stack definida. Pela regra da auditoria, o entregável é um **protótipo HTML estático navegável** (sem dependências), na pasta `site/`, que serve de referência para a implementação final em qualquer CMS ou hospedagem.

| # | Melhoria | Arquivo(s) | Esforço | Impacto |
|---|---|---|---|---|
| 1 | Sistema compartilhado: tokens da marca, cabeçalho, rodapé, botão, cartão, link de pular conteúdo | `site/assets/style.css`, `site/assets/site.js` | Médio | Alto |
| 2 | Template de artigo (breadcrumb, "Resumo em 30 segundos", índice com seção ativa, CTA no meio e no fim, FAQ, autor, relacionados) aplicado aos 7 artigos **sem alterar o texto existente** | `site/blog/[slug].html` ×7 | Alto | Alto |
| 3 | Portal `/blog` e 6 hubs de pilar (hubs sem artigos ficam como "em breve", sem páginas vazias) | `site/blog/index.html`, `site/blog/pilar-*.html` | Médio | Alto |
| 4 | Landing Raio-X revisada (erros por campo, sucesso com próximos passos, pular conteúdo, link para o Diagnóstico) | `site/raio-x.html` | Baixo | Alto |
| 5 | Home | `site/index.html` | Médio | Alto |
| 6 | Página Diagnóstico | `site/diagnostico.html` | Baixo | Médio |
| 7 | Página Método | `site/metodo.html` | Baixo | Médio |
| 8 | Página Sobre (estrutura + texto-base com fatos a confirmar) | `site/sobre.html` | Baixo | Médio |
| 9 | Privacidade (modelo básico, a revisar) | `site/privacidade.html` | Baixo | Médio |
| 10 | Marcação para busca: `lang`, canonical com `{{DOMINIO}}`, `Article`, `BreadcrumbList`, `FAQPage` | todos os modelos | Médio | Alto |

**Quick wins nesta passagem:** `lang="pt-BR"`, link de pular conteúdo, CTA no meio e no fim do artigo, erros de formulário por campo, relacionados no fim do artigo.

**Fora do escopo desta auditoria:**
- Refino visual (tipografia, ilustração, motion): para o Claude Design, sobre esta base.
- As 27 imagens dos artigos: o protótipo reserva o espaço e o `alt`, mas as imagens precisam ser produzidas.
- Hospedagem, domínio, CMS e instalação de analytics.
- Back-end do formulário: o protótipo mantém o envio por WhatsApp ou direct, como a landing atual.
- Textos novos da Home, do Sobre e do Diagnóstico além de um texto-base. Eles precisam da sua revisão.
- Os 53 artigos que ainda não existem.

## Como ficará após as melhorias

Quem busca "agenda vazia tatuador" cai no artigo, vê em 3 linhas a resposta, lê com o índice acompanhando, encontra no meio do texto um convite para ver o que o perfil dele comunica, e no final tem o mesmo convite mais três leituras do mesmo problema. Quem clica no Raio-X preenche com erro claro por campo e sai sabendo o que acontece depois e em quanto tempo. Quem quer saber quem é o Guto chega na página Sobre em um clique. O Google Ads leva direto para a landing com a mesma promessa do anúncio.

---

## Decisões que valem padrão até você dizer o contrário

1. **Domínio:** `{{DOMINIO}}` como espaço reservado nos canonical e no schema.
2. **Preço do Diagnóstico:** a página **não mostra valor**. Mostra "o valor é informado na devolutiva do Raio-X". Preço público só depois de validado.
3. **Cases:** a página `/casos` fica fora do menu até haver cases publicáveis.
4. **Sobre:** o texto usa só fatos confirmados pelo Guto. **Cada afirmação é confirmada antes de publicar.**
5. **Pilares:** os 6 acima são proposta. Podem mudar sem afetar o resto.
