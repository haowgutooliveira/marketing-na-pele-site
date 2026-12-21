# Spec: hero-home-sem-calendario (feat, retroativa)

Data: 2026-12-21

## Contexto

A headline do Hero da Home ficava apertada na coluna esquerda (470px da direita iam para o calendário) e quebrava em 4 linhas, com o `q` de "que" colidindo com o "P" de "Paga". O calendário (`AgendaComparativa`, com toggle "Hoje / Com o perfil certo") não comunica que precisa de clique: sem interagir, o visitante vê só uma grade azul sem sentido. A promessa de valor deve ser o foco do Hero. Auditoria: `/auditoria-UX` (Don Norman, NN/G, WCAG 2.2).

## O que mudou

- `SecaoHeroAgenda.vue`: `agenda` vira prop opcional; sem ela o `ModuloStage` não recebe slot (sem `modulo-stage--com-lateral`). Ganha a classe `hero-home`.
- `src/lib/paginas.js`: campo `agenda` deixa de ser obrigatório.
- `home.json`: bloco `agenda` removido do Hero.
- `main.css`: `.hero-home h1` (largura 44ch, `line-height` 1.02) e `.hero-home h1 .traco` em bloco próprio (o destaque amarelo ocupa a 2ª linha).
- `tests/setup.js`: `VITE_SUPABASE_*` zerados nos testes (o `.env` local agora tem as chaves e os testes do Raio-X passavam a gravar no banco).
- O componente `AgendaComparativa` segue no kit e no Storybook, sem uso na Home.

## Decisões

- Tipo `feat`: muda o que o visitante vê. Não cabe no atalho leve.
- Copy ("Paga o que o Seu Trabalho Vale") vai em commit separado (`chore(copy)`), pois o snapshot golden de `/` e `/diagnostico` depende dela.

## Verificação

- [x] [CF-01] Hero sem agenda e sem coluna lateral, com h1, CTA, foto e 3 selos (`tests/views/home.spec.js`)
- [x] [CF-02] Headline em 2 linhas no desktop e 4 no mobile, sem colisão (conferido no navegador; regra de CSS coberta por teste)
- [x] [CF-03] Schema aceita o Hero sem `agenda` (`tests/views/home.spec.js`)
- [x] [CI-01] Schema continua recusando o Hero sem `imagem` (CI-03 existente)
- [x] [CI-02] Testes não dependem do `.env` (`tests/leads.spec.js`)
- [x] Snapshot golden de `/` atualizado
