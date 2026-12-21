# Spec: nova UI da /diagnostico
Data: 21/12/2026
Branch: `feat/ajustes-de-ui` (mesmo PR da /raio-x, da Home e da /metodo)
Desenho aprovado: prancheta "/diagnostico" (v2) do canvas https://claude.ai/artifact/8JcpwVS8gcf8Q4E4pXjpxc

## Contexto
A /diagnostico ainda é o layout do template (stage, comparação, texto com imagem, faixa escura de prazo e FAQ de 3
perguntas). A /auditoria-UX (nota roxa no canvas) apontou:

1. Os 4 itens do que a pessoa recebe se repetem (coluna da comparação e lista do "O que você recebe").
2. A página diz o que é o plano, mas não para que serve na rotina do tatuador.
3. Não fica claro onde o Diagnóstico entra: a regra "faça o Raio-X antes" só está no FAQ.
4. "O plano é seu", o maior alívio de risco, está escondido no FAQ.
5. Falta o filtro "é / ainda não é para você".
6. O FAQ não responde "meu mercado é diferente", "consigo executar sozinho?" e "vocês prometem resultado?".

## Fluxo do usuário
1. Hero com a foto de hoje (`/fotos/03.jpg`), H1 de hoje (com "já provou que quer." em destaque), apoio, CTA "Começar
   pelo Raio-X do Posicionamento" e link "Ver para que serve o plano" (#duvidas); ao lado, o documento do plano com
   selo "Entrega em 10 dias úteis" e sumário 01 a 04.
2. "Qual destas dúvidas é a sua hoje?" (#duvidas): 5 dúvidas do tatuador, numeradas de 01 a 05 pela posição; ao escolher
   uma, o painel mostra o número dela e a parte do plano que responde.
3. Linha do tempo em 4 passos (Raio-X, conversa de 20 min, Diagnóstico com "Você está aqui", devolutiva), sob o título
   "O Raio-X mostra onde está o problema. O Diagnóstico mostra o caminho."
4. Para quem é / ainda não é (3 e 3).
5. Prazo, valor e liberdade (fundo azul): 10 dias úteis, valor na conversa do Raio-X, "O plano é seu".
6. FAQ com 6 perguntas e CTA final "O plano começa pelo Raio-X do Posicionamento." com rótulo "Passo 1 de 4".

## Decisões de design (entrevista)
- Sumário do documento só com 01 a 04, sem número de página (aprovado).
- Dúvidas e respostas como no desenho (aprovado); sem citar o que analisamos.
- Sem JavaScript (pré-render): as 5 dúvidas e respostas aparecem em lista; o modo interativo liga após o mount.
- Sem preço, sem prometer resultado ("não prometemos número de clientes"), sem "Sem contrato para começar".
- Prazos por marcadores `{{negocio.prazoRaioX}}` e `{{negocio.prazoDiagnostico}}`.

## Componentes
- Novos no kit (`base/`, com teste, story e linha no `ComoUsar.mdx`):
  - `DocumentoPlano`: capa de documento (folhas atrás, selo, "preparado para", título e sumário numerado).
  - `DuvidasEscolha`: botões de dúvida (`aria-pressed`) e painel `role="status"` com a parte do plano que responde;
    lista estática antes do mount.
  - `LinhaPassos`: `ol` de passos com marcador numerado; o passo com `aqui` ganha destaque e o selo "Você está aqui".
- Extensão do kit: `SecaoCtaFinal` com `rotulo` opcional (sem `<!--v-if-->` para quem não usa).
- Módulos de seção: `SecaoHeroDocumento` (ModuloStage + DocumentoPlano), `SecaoDuvidas` (DuvidasEscolha),
  `SecaoLinhaPassos` (LinhaPassos), `SecaoParaQuem` (2 ListaFiltro em fundo escuro).
- Reutilizados: ModuloStage, SecaoFases (prazo, valor, liberdade), SecaoFaq, SecaoCtaFinal, ListaFiltro, CtaButton.

## Tarefas (fatiadas em TDD)
- [x] [CF-K1] `DocumentoPlano` — Testes: título, selo, "Preparado para", `ol` com um item por entrada do sumário; sem
  número de página; sem violações axe.
- [x] [CF-K2] `DuvidasEscolha` — Testes: no SSR lista as dúvidas com resposta e sem botões; depois do mount a 1ª vem
  selecionada (`aria-pressed`), o clique troca dúvida e painel (número e seção), o painel é `role="status"`.
- [x] [CF-K3] `LinhaPassos` — Testes: `ol` com um item por passo; o passo `aqui` tem o selo "Você está aqui"; sem
  `aqui` não há selo e sem `<!--v-if-->`.
- [x] [CF-K4] `SecaoCtaFinal` com `rotulo` opcional — Testes: com rótulo aparece; sem ele o HTML não muda (goldens).
- [x] [CF-01] Hero — Testes: H1 de hoje, apoio novo, CTA ao Raio-X (`posicao=topo`), link #duvidas, selo de 10 dias úteis
  e sumário 01 a 04.
- [x] [CF-02] Dúvidas — Testes: seção #duvidas com 5 dúvidas e as 4 partes do plano.
- [x] [CF-03] Caminho — Testes: título "O Raio-X mostra onde está o problema…", 4 passos, "Você está aqui" no 3º.
- [x] [CF-04] Para quem é — Testes: 3 itens "é" e 3 "ainda não é".
- [x] [CF-05] Prazo, valor e liberdade — Testes: "10 dias úteis", valor "na conversa do Raio-X", "O plano é seu".
- [x] [CF-06] FAQ e CTA final — Testes: 6 perguntas; CTA final com rótulo "Passo 1 de 4" e `posicao=fim`.
- [x] [CI-01] Sem preço (`R$`) e sem o que analisamos (bio, feed, destaques, engajamento, referências) em toda a página.
- [x] [CI-02] Estrutura: 1 H1, todos os CTAs vão ao Raio-X, JSON válido (marcadores existentes) e sem axe violations.
- [x] [CI-03] Mobile: sem rolagem lateral a 375px (verificado no navegador).
