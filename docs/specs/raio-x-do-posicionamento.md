# Spec: Raio-X do Posicionamento (análise manual) + CTAs do blog
Data: 2026-12-14
Branch: `feat/raio-x-do-posicionamento`
Status: APROVADO em 2026-12-14 (com o ajuste do nome: "Avaliação estratégica" é a chamada do concorrente e não será usada)

## Contexto
A assinatura da RapidAPI (Instagram scraper) expirou, então o Raio-X automático não pode ser entregue.
Nesta fase, o objetivo é colocar o site no ar, atrair visitantes para o blog e posicionar a Marketing na Pele
como autoridade em marketing de performance para tatuagem. A captação passa a ser o **Raio-X do
Posicionamento**: gratuito, feito à mão pelo Guto, com 3 achados e uma conversa de 20 minutos. O nome
"Raio-X" continua porque é proprietário (aparece nos carrosséis e no CRM), e a rota `/raio-x` continua a mesma.
Os artigos ganham CTAs para o leitor "levantar a mão" e preencher o formulário.

## Fluxo do usuário
1. O visitante chega pelo Google em um artigo do blog.
2. Ele vê três CTAs, com copy de acordo com o pilar do artigo: uma linha discreta logo depois do "Resumo em 30 segundos", um banner no meio do texto e outro no fim.
3. Ao clicar, abre `/raio-x?de=<slug>`, a mesma rota de hoje.
4. O formulário é o mesmo (mesmos campos e validação). Ele grava o lead no Supabase e abre o WhatsApp com a mensagem "Oi! Quero meu Raio-X do Posicionamento."
5. Na listagem `/blog` e nas páginas de pilar, um banner entra depois da 1ª fileira (3 cards).
6. Na home, o hero fala de marketing de performance para tatuagem, e a seção de artigos sobe e mostra 6 artigos.

## Decisões de design (entrevista)
- **Oferta e nome:** a oferta se chama **Raio-X do Posicionamento**, feito à mão. A expressão "Avaliação estratégica" é proibida, porque é a chamada do concorrente. A rota continua `/raio-x`, sem redirecionamento.
- **Entregável:** 3 achados sobre o posicionamento (bio, feed e destaques), comparação com as referências indicadas e **uma conversa de 20 minutos** (WhatsApp ou vídeo).
- **Prazo:** 5 dias úteis. Muda o valor de `negocio.prazoRaioX`, e o marcador continua o mesmo.
- **Formulário:** igual ao atual (campos, regras, Supabase e Google Places). Mudam só os textos: o botão e a mensagem do WhatsApp.
- **Medição:** os eventos continuam `iniciar_raio_x`, `enviar_raio_x` e `clique_cta`, e o `clique_cta` ganha os valores de `posicao` `topo-artigo` e `blog-lista`.
- **CTAs do blog:** (a) uma linha discreta com link depois do "Resumo em 30 segundos"; (b) banners no meio e no fim, com título e botão por pilar; (c) um banner na `/blog` e nas páginas de pilar, depois da 1ª fileira.
- **Home:** a copy é ajustada para "marketing de performance para tatuagem", e a seção de artigos sobe e mostra 6 artigos.
- **Diagnóstico:** a página é reescrita (a coluna gratuita passa a ser o Raio-X do Posicionamento), com copy feita pelas skills Beto Altenhofen e Boduch.
- **Copy:** todo texto novo foi gerado com as skills Beto Altenhofen (Copy Camp) e Robert Boduch (headlines), sem prometer agenda cheia nem resultado.
- **Deploy:** só o atual. O merge na `main` publica no GitHub Pages.
- **Supabase:** a tabela `leads` não muda, não há migration e `politica_versao` se mantém, porque os dados e a finalidade são os mesmos.
- **Atalho do servidor:** `site-mnp.sh` (Vite na porta 4300) e o alias `site-mnp`.
- **Decisões do mapeamento (2026-12-14):** o botão de enviar do formulário continua "Quero meu Raio-X"; o `ModuloStage` ganha a prop opcional `rotulo` (com teste, story e doc) para o rótulo da home; a tela de sucesso do formulário usa o mesmo 3º passo do obrigado ("Você recebe os 3 achados e marcamos uma conversa de 20 minutos."); commits locais por fatia e merge local da sub-branch autorizados.

## Copy (Beto Altenhofen + Boduch)
**Big Idea (1 frase):** o cliente que paga o que você vale já passou pelo seu perfil, e o que ele viu decidiu se ele ia te chamar. O problema raramente é o traço.
**Emoção:** Fear derivado, ou seja, perder o cliente certo para um tatuador menos técnico e mais bem posicionado.
**Contrarian:** "Postar mais não resolve. Primeiro, descubra o que o seu perfil já está dizendo."

### LP `/raio-x`
- **Rótulo:** Raio-X do Posicionamento · gratuito · feito à mão · sem senha
- **H1:** O cliente que paga o que você vale já passou pelo seu perfil. **O que ele viu?**
- **Apoio:** Peça o Raio-X do Posicionamento do seu Instagram. Analisamos à mão a sua bio, o seu feed e os seus destaques, comparamos com os perfis que você admira e mostramos 3 achados sobre o que está atraindo ou afastando o cliente certo. Depois, uma conversa de 20 minutos para explicar cada um. Resposta em até {{prazoRaioX}}.
- **Botão do hero:** Quero meu Raio-X do Posicionamento
- **O que você recebe:** 01 3 achados sobre o seu posicionamento: o que a bio, o feed e os destaques comunicam hoje, e para quem. · 02 Comparação com as suas referências: como os perfis do seu estilo que atraem o cliente certo se posicionam. · 03 Uma conversa de 20 minutos, por WhatsApp ou vídeo, para explicar cada achado e responder às suas dúvidas.
- **Etapas do form:** 01 Preencha · 02 Envie pelo WhatsApp · 03 Receba o Raio-X (sem mudança)
- **FAQ:** "É realmente grátis?" · "Por que é gratuito?" (reason why: *é assim que entendemos o seu caso antes de falar de qualquer projeto. Como a análise é feita à mão, atendemos um número limitado de perfis por semana.*) · "Precisam da minha senha?" · "Vocês prometem agenda cheia?" (não) · "Funciona para body piercer e estúdio?"
- **SEO:** título "Raio-X do Posicionamento: análise gratuita do seu Instagram | Marketing na Pele" · descrição "Tatuador, body piercer ou estúdio: analisamos à mão o posicionamento do seu Instagram e mostramos 3 achados sobre o que atrai ou afasta o cliente certo, mais uma conversa de 20 minutos."
- **Headlines alternativas (para teste A/B futuro):**
  1. Seu traço é bom. Então por que o cliente certo fecha com outro tatuador?
  2. "Posto todo dia e a agenda não enche." Descubra, em 5 dias úteis, o que o seu perfil está comunicando.
  3. Antes de postar mais: veja o que o seu perfil já está dizendo ao cliente que você quer.
  4. 3 achados sobre o seu posicionamento, feitos à mão, mais 20 minutos de conversa. Grátis.

### Home
- **Rótulo:** Marketing de performance para tatuagem
- **H1:** Agenda Cheia e Previsível com o Cliente que **Paga o que o Seu Trabalho Vale.**
- **Apoio:** A Marketing na Pele audita quem já atrai o cliente que você quer e cria o seu marketing a partir do que esse público provou que engaja. Sem palpite, sem postar por postar.
- **CTA hero:** Pedir meu Raio-X do Posicionamento · link secundário "Ver como funciona"
- **Seção de artigos (logo depois do hero, 6 cards):** "Marketing de performance para tatuagem, sem rodeio" · link "Ver todos os artigos →"
- **FAQ da home:** acrescenta a conversa de 20 minutos à resposta de "Vocês vão me vender alguma coisa?".

### Diagnóstico de Território
- **H1:** Pare de adivinhar o que postar. Veja o que o seu cliente ideal **já provou que quer.**
- **Apoio:** O Diagnóstico de Território audita de 5 a 8 perfis do seu estilo que já atraem o cliente que você quer, e entrega um plano de posicionamento e conteúdo feito a partir desses dados.
- **CTA:** Começar pelo Raio-X do Posicionamento
- **Comparar:** Coluna 1: **Raio-X do Posicionamento · gratuito**, que "mostra onde está o problema" (3 achados sobre o posicionamento · comparação com as suas referências · conversa de 20 min · resposta em até {{prazoRaioX}}) · Coluna 2: Diagnóstico de Território (sem mudança).
- **Prazo e valor:** "...O valor é informado na conversa do Raio-X..."
- **FAQ:** "Preciso fazer o Raio-X antes?" · "Quanto custa?" (o valor é informado na conversa do Raio-X) · "E se eu não fechar o projeto depois?"
- **CTA final:** "O primeiro passo é o / **Raio-X do Posicionamento.**" / "Gratuito. 3 achados sobre o que o seu perfil comunica, e para quem, mais 20 minutos de conversa."

### CTAs dos artigos (por pilar)
| Pilar | Título do banner do meio | Botão (meio e fim) |
|---|---|---|
| agenda | A agenda oscila. O seu perfil pode estar explicando por quê. | Ver o que o meu perfil comunica |
| cliente-certo-e-preco | Quem o seu perfil atrai hoje: o cliente certo ou quem pede desconto? | Descobrir quem o meu perfil atrai |
| instagram-que-converte | O seu feed mostra trabalho. Ele também ajuda o cliente a decidir? | Ver o meu perfil com olhos de cliente |
| autoridade-e-posicionamento | Por que o cliente escolhe outro tatuador do mesmo estilo? | Comparar o meu perfil com as referências |
| outros / sem pilar | Quer ver isso no seu perfil? | Pedir meu Raio-X do Posicionamento |

- **Banner do fim (todos os pilares):** "Você leu o diagnóstico geral. Quer o do seu perfil?"
- **Linha do topo:** "Prefere que a gente olhe o seu perfil? → **Pedir o Raio-X do Posicionamento gratuito**"
- **Banner da listagem (`/blog` e pilares):** "Lendo sobre agenda, preço e posicionamento? Veja como isso aparece no seu perfil." com o botão "Pedir meu Raio-X do Posicionamento" e a nota "Gratuito. Feito à mão. Resposta em até {{prazoRaioX}}."

### Outros textos
- **Cabeçalho:** o botão continua "Pedir Raio-X" · **Rodapé:** o link vira "Raio-X do Posicionamento".
- **Texto padrão do `CtaButton`/`BannerCta`:** "Pedir meu Raio-X do Posicionamento"
- **WhatsApp:** a 1ª linha passa a ser "Oi! Quero meu Raio-X do Posicionamento."
- **Obrigado:** "Analisamos o seu perfil público em até {{negocio.prazoRaioX}}." / "Você recebe os 3 achados e marcamos uma conversa de 20 minutos."
- **Privacidade:** sem mudança (o nome continua sendo Raio-X).

## Componentes da plataforma
- **Reutilizados do kit:** `BannerCta`, `CtaButton`, `BaseButton`, `HeroEscuro`, `PilhaPolaroid`, `BaseDetails`, `ArticleCard`, `ModuloStage`, `SecaoComparar`, `SecaoCtaFinal`, `SecaoArtigosDestaque`.
- **Novo no kit (com teste, story e entrada no `ComoUsar.mdx`):** `CtaLinha` (frase e link discreto, com `track('clique_cta')`), na sub-branch `feat/raio-x-do-posicionamento--componente-cta-linha`.
- **Extensões do kit:** `BannerCta` ganha a prop opcional `nota`; `ModuloStage` ganha a prop opcional `rotulo`.

## Tarefas (fatiadas em TDD)
- [x] [CF-01] LP `/raio-x` com a copy nova (rótulo, H1, apoio, entregáveis, FAQ e SEO). Testes: H1 da spec, os 3 entregáveis (incluindo a "conversa de 20 minutos"), o título de SEO e o `RaioXForm` presente.
- [x] [CF-02] `negocio.prazoRaioX = '5 dias úteis'`. Testes: o valor está correto, e nenhuma página nem o build promete "3 dias úteis".
- [x] [CF-03] Texto padrão de `CtaButton` e `BannerCta`: "Pedir meu Raio-X do Posicionamento". Testes: o texto padrão aparece, o href continua `/raio-x?de=<origem>` e o `clique_cta` é disparado com a posição.
- [x] [CF-04] Mensagem do WhatsApp e tela de sucesso do formulário. Testes: `montarMensagem` começa com "Oi! Quero meu Raio-X do Posicionamento.", o sucesso cita a conversa de 20 minutos e o botão de enviar continua "Quero meu Raio-X".
- [x] [CF-05] `CtaLinha` no kit (sub-branch). Testes: renderiza a frase e o link com `?de=`, dispara `clique_cta` com `posicao`, passa no axe e mostra o texto padrão quando não há prop.
- [x] [CF-06] Artigo com a linha do topo e os banners por pilar. Testes: o pilar `agenda` mostra o título e o botão da tabela, a linha do topo aparece depois do resumo com `posicao=topo-artigo` e o banner do fim tem o título novo.
- [x] [CF-07] Banner na `/blog` e nas páginas de pilar, depois da 1ª fileira. Testes: o banner fica entre o 3º e o 4º card, com `posicao=blog-lista` e a nota com o prazo.
- [x] [CF-08] Home com hero novo, seção de artigos logo depois do hero (6 cards) e FAQ ajustada. Testes: H1 da spec, 6 cards e ordem das seções.
- [x] [CF-09] Diagnóstico reescrito. Testes: H1 da spec, coluna "Raio-X do Posicionamento · gratuito" e CTA "Começar pelo Raio-X do Posicionamento".
- [x] [CF-10] Rodapé e obrigado. Testes: o rodapé tem o link "Raio-X do Posicionamento", e o obrigado cita a conversa de 20 minutos.
- [x] [CF-12] `ModuloStage` com `rotulo` opcional (kit + validador do JSON). Testes: o rótulo aparece antes do H1 quando informado e não renderiza nada quando vazio.
- [x] [CF-11] Atalho `site-mnp.sh` e alias `site-mnp`. Testes manuais: `site-mnp status`, `stop` e start, e `curl` em `http://localhost:4300` retornando 200.
- [x] [CI-01] Nenhum texto do site usa "avaliação estratégica" (chamada do concorrente). Testes: varredura do conteúdo, das views e dos componentes sem ocorrência (sem diferenciar maiúsculas).
- [x] [CI-02] Artigo de pilar sem copy específica (estudios, anuncios). Testes: usa o título e o botão de fallback, sem `undefined`.
- [x] [CI-03] Artigo com menos de 3 `h2` (sem banner do meio). Testes: a linha do topo e o banner do fim continuam aparecendo.
- [x] [CI-04] Listagem com 3 artigos ou menos. Testes: o banner aparece uma vez, depois da lista, sem duplicar.
- [x] [CI-05] Golden snapshots e a11y. Testes: snapshots atualizados com justificativa no commit, e axe sem violações nas telas alteradas.

## Premissas
1. A frase de escassez no FAQ ("atendemos um número limitado de perfis por semana") é verdadeira. Se não for, sai.
2. O CRM (`marketing-na-pele-crm`) não muda.

---

# Fase 2: copy de posicionamento ("para quem o seu perfil fala")
Data: 2026-12-21 · Branch: `feat/raio-x-do-posicionamento` (retomada a partir da `main`, depois dos PRs #16 e #17)
Status: **APROVADO em 2026-12-21**, com o ajuste de linguagem abaixo

## Contexto
A Fase 1 trocou a captação para o Raio-X do Posicionamento. A Fase 2 dá ao site um **mecanismo do problema** com nome próprio, para que a Marketing na Pele não soe como mais uma agência que promete agenda cheia. Base: `Marketing na Pele/Oferta/POSICIONAMENTO-MECANISMO-PUV.md` (skill CopyFlow `02-posicionamento-puv`, adaptada).

- **Causa (problema):** o perfil mostra bom trabalho, mas **não diz para quem ele é**. Internamente chamamos de "perfil sem destinatário", mas **esse termo não vai ao ar**: o Guto não tem certeza de que o ICP entende. No site, a causa é dita em linguagem simples, e o nome próprio que aparece é o **Raio-X do Posicionamento**.
- **Solução:** *Agenda por Evidência* (sem mudança).
- **P.U.V.:** "Enquanto o mercado promete resultado e esconde o processo, mostramos o processo: auditamos quem já atrai o seu cliente e criamos o seu marketing a partir do que esse público já provou que engaja."

## Decisões (entrevista de 2026-12-21)
- **Voz:** plural coerente em todo o site. Nunca "nossa equipe" nem especialistas sem nome. O byline "Por Guto Oliveira" e o AuthorBox continuam (autoria do artigo).
- **Não citar a @tattoofamily.studio** nem "aprendiz". **Sem Raio-X de exemplo.**
- **Hero da home não muda** (mudou no PR #16). A P.U.V. de contraste vai para o `/metodo`.
- **Home:** seção nova da causa **depois do mural**, em faixa escura (`SecaoTextoEscuro`), com CTA.
- **Kit:** `SecaoTextoEscuro` ganha a prop opcional `cta` (`{ texto?, posicao? }`, via `CtaButton`), também aceita no JSON. Sem `cta`, nada muda na tela (o Diagnóstico ganha só o marcador invisível `<!--v-if-->` do Vue, como o `/metodo` na Fase 1).
- **`/metodo`:** apoio do topo vira a P.U.V.; bloco novo (`ModuloTextoCompleto`) "Por que postar mais não resolve" **antes** de "Como funciona".
- **Termos proibidos (guarda):** só afirmações de risco sobre nós mesmos. "Agenda cheia" continua permitida (nome do pilar e o FAQ "Vocês prometem agenda cheia?"). Uso crítico em artigo ("cursos prometem lotar a agenda") é permitido.
- **Sem promessa de frequência sem prova:** nada de "a maioria dos perfis" ou "em X perfis analisados" até existirem Raio-X feitos.

## Copy proposta (aprovar junto com a spec)

### Home: seção da causa (depois do mural)
- **Título:** Não é o seu trabalho. É para quem o seu perfil fala.
- **Texto:** O seu Instagram mostra bom trabalho, mas não diz para quem ele é. A bio fala do que você faz, o feed mostra de tudo, e o perfil atrai qualquer um, inclusive quem pede desconto. Por isso postar mais não resolve sozinho. O Raio-X do Posicionamento mostra para quem o seu perfil está falando hoje.
- **Botão:** Ver para quem o meu perfil fala (`posicao: causa`)

### `/raio-x`
- **Apoio (muda só o trecho do meio):** Peça o Raio-X do Posicionamento do seu Instagram. Analisamos à mão a sua bio, o seu feed e os seus destaques **para descobrir para quem o seu perfil está falando hoje**, comparamos com os perfis que você admira e mostramos 3 achados sobre o que está atraindo ou afastando o cliente certo. Depois, uma conversa de 20 minutos para explicar cada um. Resposta em até {{prazoRaioX}}.
- **FAQ nova (depois de "Por que é gratuito?"):** *Por que postar mais não resolve?* Porque o problema pode estar antes do post: um perfil que mostra bom trabalho, mas não diz para quem ele é. Mais posts de um perfil assim trazem mais contatos do mesmo tipo. O Raio-X do Posicionamento mostra para quem o seu perfil está falando hoje.

### `/metodo`
- **Apoio do topo:** Enquanto o mercado promete resultado e esconde o processo, mostramos o processo: auditamos quem já atrai o seu cliente e criamos o seu marketing a partir do que esse público já provou que engaja.
- **Bloco novo, "Por que postar mais não resolve":**
  Tem um problema que nenhuma quantidade de post resolve: um perfil que mostra bom trabalho, mas **não diz para quem ele é**. A bio descreve o que você faz, não quem deve te procurar. O feed mistura estilos, tamanhos e propostas. Os destaques respondem dúvidas que ninguém tem.
  O efeito é o contrário do que você quer: quem pede desconto não vê nada que o afaste, e quem paga o que o trabalho vale não encontra nada que diga "é comigo". Mais posts de um perfil assim trazem mais contatos do mesmo tipo.
  A Agenda por Evidência começa por aí: antes do próximo post, descobrimos com quem o seu perfil precisa falar, a partir dos perfis que já atraem o cliente que você quer.

### Voz
- **Sucesso do formulário:** "Envie a mensagem abaixo para o Guto." → "Envie a mensagem abaixo para a gente."
- **AuthorBox:** "...a ter uma Agenda cheia e previsível com os clientes certos." → "...a ter uma agenda previsível com o cliente certo."

## Tarefas (fatiadas em TDD)
- [ ] [F2-CF-01] `SecaoTextoEscuro` com `cta` opcional (componente + validador do JSON). Testes: com `cta`, renderiza o botão com o texto e a posição e dispara `clique_cta`; sem `cta`, nenhum botão (o golden do Diagnóstico muda só pelo marcador `<!--v-if-->`).
- [ ] [F2-CF-02] Home com a seção da causa depois do mural. Testes: título e texto da spec; a seção vem logo depois do mural e antes do método; botão "Ver para quem o meu perfil fala" leva a `/raio-x` com `posicao=causa`; o hero não muda.
- [ ] [F2-CF-03] `/raio-x`. Testes: apoio contém "para quem o seu perfil está falando hoje"; FAQ "Por que postar mais não resolve?" vem logo depois de "Por que é gratuito?" e cita "não diz para quem ele é".
- [ ] [F2-CF-04] `/metodo`. Testes: apoio do topo é a P.U.V.; bloco "Por que postar mais não resolve" vem antes de "Como funciona" e cita "não diz para quem ele é" e "Agenda por Evidência".
- [ ] [F2-CF-05] Voz. Testes: o sucesso do formulário diz "para a gente" e não cita "Guto"; o AuthorBox não tem "Agenda cheia" e tem "agenda previsível com o cliente certo"; o byline "Por Guto Oliveira" continua no artigo.
- [ ] [F2-CI-01] Guarda de termos. Testes: varredura de `src/` (sem `__tests__`) e `index.html` sem: "o único/a única" + agência/método; "somos os primeiros/pioneiros/únicos"; "ajudamos/vamos/garantimos ... lotar"; "nossa equipe"; "nossos especialistas"; "tattoofamily"; "aprendiz"; e o termo interno "sem destinatário" (não vai ao ar). O uso crítico dos artigos continua passando.
- [ ] [F2-CI-02] Voz plural nas páginas de captação. Testes: `/raio-x` e `/obrigado` renderizados não citam "Guto" (o byline do artigo é fora de captação).
- [ ] [F2-CI-03] Goldens e a11y. Testes: snapshots de `/` e `/metodo` atualizados com justificativa no commit; `/diagnostico` só com o marcador `<!--v-if-->`; axe sem violações em `/`, `/raio-x` e `/metodo`.

## Fora do escopo (registrado)
- SEO da home ("Agenda cheia e previsível com os clientes certos") e o lead do `/blog`: continuam. Avaliar numa próxima spec.
- Artigos ("Resumo em 30 segundos" com a causa): próxima spec.

---

# Fase 2b: proteger o método (o site mostra o resultado, não o "como")
Data: 2026-12-21 · Branch: `feat/raio-x-do-posicionamento`
Status: **IMPLEMENTADA em 2026-12-21** (copy v3 aprovada pelo Guto)

## Contexto
O Guto apontou que o site **entrega o segredo**: diz que auditamos "quem já atrai o cliente que você quer", que comparamos com "os perfis que você admira" ou com "as suas referências". Isso (a) revela o método, (b) faz parecer fácil de copiar e (c) está conceitualmente errado: o fato de o tatuador gostar de um perfil não significa que o cliente *dele* goste. No Raio-X, o tatuador informa o @ dele, de referências e a cidade; a leitura do mercado dele é cruzada com dados que **só nós sabemos fazer**.

**Princípio novo (vale para todo texto futuro):** o site fala do **resultado** (o que o tatuador passa a enxergar e a ter) e de **"dados do seu mercado"**, sem dizer *quais dados*, *de quem* nem *como são cruzados*. Teste de cada frase: *um concorrente conseguiria copiar o método lendo isso?* Se sim, a frase sai.

## Decisões (2026-12-21)
- **Porquê antes do quê.** Cada texto abre pelo motivo de o tatuador querer aquilo (o cliente decide em segundos, olhando o perfil; mais post não resolve; o cliente certo some ou chega pedindo desconto) e só depois, e pouco, diz o que ele recebe. Nada de listar o que analisamos (bio, feed, destaques, perfis).
- **O discurso é sobre o cliente do tatuador e o que o faz escolher (ou desistir), nunca sobre o nosso procedimento.** O Guto deu exemplos de *tom*, não de texto: **frases como "mapeamos o que o seu cliente quer ver, ouvir e ler" eram só contexto e, como copy, ficam ruins.** Elas **não podem aparecer no site**, nem parecidas ("quer consumir", "o interesse do seu cliente"). A copy abaixo é escrita do zero, concreta, na voz de quem entende do negócio.
- **Vocabulário proibido (o guarda testa):** auditar/auditoria, comparar/comparação, referências/"perfis que você admira", concorrentes, curtiu/comentou/salvou, engajamento/engajar, "já atrai", e as frases-exemplo "ver, ouvir e ler" e "quer consumir".
- **Escopo:** `/raio-x`, home, `/metodo`, `/diagnostico`, SEOs (home, `/metodo`, `/diagnostico`) e o botão do pilar "autoridade".
- **Mantém:** plural coerente; "feito à mão" (spec da Fase 1); o nome **Agenda por Evidência**; os H1 já aprovados.
- **A P.U.V. "mostramos o processo" da Fase 2 está aposentada.**
- **Formulário (Fase 2c, aprovada em 2026-12-21):** rótulo "Perfis do seu mercado (de 3 a 8)"; dica "Tatuadores ou estúdios que você acompanha. Digite o @…"; erro "Informe pelo menos 3 perfis do seu mercado (de 3 a 8)."; WhatsApp "Perfis do meu mercado: …". O formulário entra no guarda. Só a página de privacidade (descreve o dado coletado) fica de fora.

## Copy proposta (v3)

### `/raio-x`
- **Apoio:** O cliente decide em segundos, olhando o seu perfil, antes de mandar a primeira mensagem. Se o perfil não fala com quem Paga o que o Seu Trabalho Vale, ele passa reto, ou chega pedindo desconto. O Raio-X do Posicionamento mostra o que está acontecendo no seu e por quê. Você recebe 3 achados e uma conversa de 20 minutos para entender cada um. Resposta em até {{prazoRaioX}}.
- **Título do bloco lateral:** *O que você recebe* → **Por que pedir o seu Raio-X**
- **Os 3 itens, como motivos:**
  1. **Entender por que o cliente certo não te chama** / Os 3 achados mostram o que o seu perfil comunica hoje, e para quem.
  2. **Parar de adivinhar o que postar** / Você sai sabendo quem é o cliente que escolhe o seu trabalho e o que o seu perfil precisa mostrar a ele.
  3. **Sair sabendo o que fazer primeiro** / Uma conversa de 20 minutos, por WhatsApp ou vídeo, para explicar cada achado e responder às suas dúvidas.
- **FAQ "Funciona para body piercer e estúdio?":** Sim. A leitura considera o seu tipo de serviço e o cliente que você quer atender.
- **Foto do hero:** legenda "Referência" → "Cliente certo".

### Home
- **Apoio do hero:** A Marketing na Pele descobre o que faz o seu cliente ideal escolher um tatuador e constrói o seu marketing em cima disso. Sem palpite, sem postar por postar.
- **"O método Agenda por Evidência, em 3 passos":**
  1. **Entendemos o seu cliente ideal.** O que o leva a escolher um tatuador e o que o faz desistir.
  2. **Definimos o posicionamento.** Estilo, cliente-alvo e a linguagem do seu perfil.
  3. **Desenhamos a jornada.** Do primeiro olhar no Instagram até a agenda marcada e o cliente que volta.
- **FAQ "Funciona para body piercer e estúdio?":** igual ao `/raio-x`.
- **SEO (descrição):** Marketing de performance para tatuadores, body piercers e estúdios. Agenda Cheia e Previsível com o Cliente que Paga o que o Seu Trabalho Vale.

### `/metodo`
- **Apoio do topo:** A maioria do marketing para tatuador começa por postar mais. O nosso começa por entender o cliente que você quer atender, para o seu perfil falar com ele.
- **Bloco "Por que postar mais não resolve", último parágrafo:** A Agenda por Evidência começa por aí: antes do próximo post, entendemos quem é o cliente que você quer atender e o que faz ele escolher você.
- **"Como funciona" (4 passos → 3):**
  1. **Entendemos o seu cliente ideal.** O que o leva a escolher um tatuador e o que o faz desistir, no mercado em que ele está.
  2. **Definimos a comunicação.** Estilo, cliente-alvo e linguagem do seu perfil.
  3. **Desenhamos e implantamos a jornada.** Seis etapas, do primeiro olhar à recomendação.
- **SEO (descrição):** Antes de criar um post, entendemos o cliente que você quer atender e por que ele escolhe um tatuador. É a Agenda por Evidência, o método da Marketing na Pele.

### `/diagnostico`
- **Apoio do topo:** O Diagnóstico de Território entrega um plano de posicionamento e de conteúdo para o seu perfil, feito a partir de quem é o seu cliente ideal e do que o faz escolher você.
- **Frase da comparação:** *O nosso começa por descobrir o que o seu cliente ideal já mostrou que quer ver.* → O nosso começa por entender o cliente que você quer atender.
- **Coluna do Raio-X, item 2:** *Comparação com as suas referências* → Quem é o cliente que escolhe o seu trabalho.
- **Coluna do Diagnóstico e "O que você recebe":**
  - *Auditoria de 5 a 8 perfis de referência do seu estilo* → Leitura aprofundada do cliente que escolhe o seu trabalho.
  - *Mapa do que o seu público-alvo já engajou* → O que leva esse cliente a escolher você, e o que o faz desistir.
  - Plano de posicionamento e de conteúdo, por escrito (igual) · Conversa de devolutiva (igual).
- **SEO (descrição):** Plano de posicionamento e de conteúdo para o seu perfil, feito a partir de quem é o seu cliente ideal.

### Botão do pilar "autoridade-e-posicionamento"
- *Comparar o meu perfil com as referências* → **Ver onde o meu perfil se confunde**

## Tarefas (fatiadas em TDD)
- [x] [F2b-CF-01] `/raio-x` sem o "como". Testes: apoio começa pelo porquê ("O cliente decide em segundos…") e fala do cliente que decide em segundos; título do bloco lateral "Por que pedir o seu Raio-X" com os 3 motivos; FAQ do body piercer; legenda da foto "Cliente certo"; o apoio não lista bio, feed nem destaques.
- [x] [F2b-CF-02] Home. Testes: apoio do hero novo ("o que faz o seu cliente ideal escolher um tatuador"); "3 passos" novos; FAQ; hero H1 intacto.
- [x] [F2b-CF-03] `/metodo`. Testes: apoio novo; bloco da causa sem "perfis que já atraem"; "Como funciona" com 3 passos novos.
- [x] [F2b-CF-04] `/diagnostico`. Testes: apoio, frase, itens das duas colunas e "O que você recebe" novos.
- [x] [F2b-CF-05] SEO e botão do pilar. Testes: descrições de SEO da home, `/metodo` e `/diagnostico`; `ctaDoPilar('autoridade-e-posicionamento').botao`.
- [x] [F2b-CI-01] **Guarda do método.** Testes: as frases-exemplo ("ver, ouvir e ler", "quer consumir") nunca aparecem; nas páginas renderizadas (`/`, `/raio-x`, `/metodo`, `/diagnostico`), fora do formulário e dos cards de artigo, nenhuma ocorrência de: *admira*, *comparamos/comparação/comparar*, *perfis de referência*, *suas referências*, *auditamos/audita/auditoria*, *concorrentes*, *curtiu/comentou/salvou*, *engaj*, *já atrai*, *ver, ouvir e ler*, *quer consumir*. O mesmo para os SEOs e o `ctaDoPilar`.
- [x] [F2b-CI-02] Goldens e a11y. Testes: snapshots de `/`, `/metodo` e `/diagnostico` atualizados com justificativa; axe sem violações.

## Fora do escopo (registrado)
- **Rótulo do formulário** ("Perfis de referência para analisarmos (de 3 a 8)") e a mensagem de erro do mínimo: decisão pendente do Guto.
- **Página de privacidade:** continua descrevendo os dados coletados, por obrigação legal.
- **Artigos do blog:** já estão limpos (nenhuma ocorrência reveladora).
- **Materiais fora do site** (carrosséis, `Oferta/`, sequência de WhatsApp) podem conter o "como": revisar à parte.

---

# Fase 3: sem "feito à mão" e triagem de quem ainda não pode pagar
Data: 2026-12-21 · Branch: `feat/raio-x-do-posicionamento`
Status: **APROVADO em 2026-12-21** (decisões abaixo, dadas pelo Guto)

## Contexto
1. **"Feito à mão" passa ideia de amadorismo** e de possibilidade de erro. O cliente não pode ter nenhuma dúvida. A expressão sai de todo texto público.
2. **Tatuadores pequenos** não podem pagar e tomam tempo. O Guto vai enviar a eles, depois, um e-book com estratégias para começar sozinhos (bio, destaques etc.). O e-book **ainda não existe**, então o site não o promete.

## Decisões
- **Substituto:** "análise individual". Rótulo: *Raio-X do Posicionamento · gratuito · análise individual · sem senha*. Notas: *Gratuito. Análise individual. Resposta em até {{prazoRaioX}}.* FAQ "Por que é gratuito?": *É assim que entendemos o seu caso antes de falar de qualquer projeto. Como cada análise é individual, atendemos um número limitado de perfis por semana.* SEO do `/raio-x`: "…analisamos o posicionamento do seu Instagram…". Novo guarda: nenhuma página renderiza "à mão".
- **Triagem na página e no formulário.**
  - *Página:* o `/raio-x` diz para quem é. Linha abaixo dos motivos: **"Para quem já tem trabalho de qualidade e demanda, e quer atrair o cliente que paga o que ele vale."** FAQ novo, depois de "Por que postar mais não resolve?": **"Para quem é o Raio-X?"** / *Para tatuadores, body piercers e estúdios que já têm demanda e querem atrair o cliente que paga o que o trabalho vale. Como cada análise é individual, damos prioridade a quem já está nessa fase.*
  - *Formulário:* quem marcar **"Até R$ 3.000"** tem o lead **salvo normalmente** (com a faixa), mas vê outra tela de agradecimento, **sem prometer nada**: título "Recebemos os seus dados." e texto "Retornamos pelo WhatsApp que você informou." Sem passos, sem botão de WhatsApp, sem direct. Não menciona e-book, Raio-X nem prazo.
- **Corte:** só a faixa mais baixa (`FATURAMENTOS[0]`). As demais seguem o fluxo de hoje.
- **Medição:** quem cai na triagem dispara o evento **`enviar_raio_x_triagem`** (sem faixa e sem origem sensível), **não** `enviar_raio_x`, para não poluir a conversão de anúncios com quem não é o perfil.
- **Fora de escopo:** criar ou hospedar o e-book; automatizar o envio; mexer na planilha ou no Supabase (não há mudança de schema: a faixa já é salva).

## Tarefas (fatiadas em TDD)
- [x] [F3-CF-01] Sem "feito à mão": rótulo, notas dos banners (blog, pilar), FAQ, SEO do `/raio-x` e exemplo da story. Testes: textos novos; guarda "à mão" nas páginas `/`, `/raio-x`, `/blog`, pilar e `/obrigado`.
- [x] [F3-CF-02] Para quem é o Raio-X. Testes: linha no aside; FAQ "Para quem é o Raio-X?" logo depois de "Por que postar mais não resolve?".
- [x] [F3-CF-03] Triagem na lib: `foraDoPerfil(faturamento)` verdadeiro só para `FATURAMENTOS[0]`. Testes unitários.
- [x] [F3-CF-04] Tela de agradecimento da triagem. Testes: lead salvo com a faixa; tela diferente (sem `ol`, sem WhatsApp, sem "Raio-X"/e-book); formulário some; evento `enviar_raio_x_triagem` e não `enviar_raio_x`.
- [x] [F3-CI-01] Faixas acima seguem o fluxo de hoje (tela com 3 passos e `enviar_raio_x`). Triagem sem Supabase configurado e com falha no salvamento (mostra o erro, não o agradecimento). Honeypot continua sem gravar nem medir.
- [x] [F3-CI-02] Goldens (`/raio-x` não tem) e a11y. `/` e outros sem mudança de HTML.
