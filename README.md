# Marketing na Pele: site, blog e landing do Raio-X

Site da agência Marketing na Pele (marketing de performance para tatuadores, body piercers e estúdios de tatuagem).
Vue 3 + Vite + vite-ssg, publicado no GitHub Pages.

- Plano de UX/UI: [`docs/ux/plano-ux-ui-marketing-na-pele.md`](docs/ux/plano-ux-ui-marketing-na-pele.md)
- Specs de implementação: [`docs/specs/`](docs/specs/)
- Avisos de terceiros: [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)

## Comandos

| Comando                   | O que faz                                                        |
| ------------------------- | ---------------------------------------------------------------- |
| `npm run dev`             | Site local (valida as páginas JSON ao subir e a cada salvamento) |
| `npm run test:unit`       | Testes (Vitest)                                                  |
| `npm run lint`            | ESLint, Stylelint e Prettier                                     |
| `npm run build`           | Gera o site estático em `dist/`, com sitemap e robots            |
| `npm run storybook`       | Kit de componentes no Storybook                                  |

O guia do kit também fica no site, em `/guia-de-componentes` (fora do sitemap).

## Rodar

Atalho de terminal `site-mnp` (alias no `~/.zshrc` para `site-mnp.sh`, na raiz do repositório), de qualquer pasta:

| Comando           | O que faz                                                                           |
| ----------------- | ----------------------------------------------------------------------------------- |
| `site-mnp`        | Derruba e sobe o site em http://localhost:4300 (Vite em primeiro plano; Ctrl+C sai) |
| `site-mnp stop`   | Só derruba                                                                          |
| `site-mnp status` | Diz se está no ar e avisa se há outro Vite deste projeto em outra porta             |

O atalho só derruba processos deste projeto: se a porta 4300 for de outro projeto, ele avisa e aborta.

## Como criar ou editar uma página por JSON

Home, Método, Diagnóstico, Privacidade, Obrigado e 404 são montadas a partir de `src/content/paginas/<pagina>.json`.
Blog, artigos, pilares e Raio-X continuam escritos em Vue.

```json
{
  "seo": { "titulo": "Título | Marketing na Pele", "descricao": "Resumo para o Google.", "caminho": "/exemplo" },
  "components": [
    {
      "component": "ModuloStage",
      "data": {
        "titulo": "Título da página",
        "nivel": 1,
        "apoio": "Linha de apoio.",
        "imagem": { "src": "/fotos/06.jpg", "alt": "Descrição da foto" },
        "cta": { "posicao": "topo" }
      }
    },
    { "component": "ModuloTextoCompleto", "data": { "titulo": "Seção", "texto": "Texto em **markdown**." } }
  ]
}
```

1. Crie o JSON em `src/content/paginas/`. A lista de módulos e dos campos de cada um fica em `MODULOS`, em `src/lib/paginas.js`.
2. Crie a view com `<PaginaModular :pagina="pagina('exemplo')" />` e a rota em `src/router`.
3. Rode `npm run dev`. Se o JSON estiver errado, o erro diz o arquivo, o módulo e o campo, por exemplo
   `exemplo.json › components[1] › titulo ausente`. Foto citada que não existe em `public/` também é acusada.

Regras do conteúdo:

- **Um H1 por página:** só o primeiro `ModuloStage`, com `"nivel": 1`.
- **Fotos:** `{ "src", "alt" }`, ou `{ "src", "decorativa": true }` quando a foto for só enfeite.
- **Markdown** (`markdown-it`, sem HTML cru) nos campos `texto` dos módulos genéricos.
- **Dados do negócio** por marcador: `{{negocio.prazoRaioX}}`, `{{negocio.prazoDiagnostico}}`, `{{negocio.nome}}` e
  `{{negocio.instagramHandle}}`. Marcador fora dessa lista quebra a validação.
- **JSON-LD** por nome em `seo.jsonld` (hoje só `"organizacao"`); `"noindex": true` tira a página do Google.

## Google Tag Manager

Defina `VITE_GTM_ID` (ver `.env.example`; em produção, em `vars` do GitHub Actions). O GTM carrega em todas as páginas, com ou sem aceite no banner de cookies (só a faixa de faturamento do Raio-X depende do aceite); GA4, Pixel e demais tags são configurados dentro do contêiner.

## Cidade com Google Maps (autocomplete)

No `/raio-x`, o campo "Cidade e estado" sugere cidades do Brasil pela Places API (New) do Google (`fetch` direto, sem SDK). Só vale uma cidade escolhida na lista; o lead guarda `cidade`, `cidade_nome`, `uf`, `place_id`, `latitude`, `longitude` e `cidade_verificada`. Sem `VITE_GOOGLE_MAPS_KEY`, ou se o Google falhar, o campo vira texto livre e o lead é salvo com `cidade_verificada = false`.

**Criar a chave (uma vez)**

1. No Google Cloud, crie ou escolha um projeto, ative o faturamento e habilite **Places API (New)**.
2. Em APIs e serviços > Credenciais, crie uma chave de API. Restrinja por **sites (HTTP referrer)** ao domínio do site (e a `http://localhost:4300/*` para testar) e **só à Places API (New)**.
3. Configure um orçamento com alerta e uma cota diária baixa para limitar o custo.
4. Cadastre `VITE_GOOGLE_MAPS_KEY` em Settings > Secrets and variables > Actions > **Variables** e, para testar local, no `.env`. A chave é pública por desenho; a proteção é a restrição.
5. Aplique `supabase/migrations/0003_leads_cidade_google.sql` no projeto.

## Leads do Raio-X (Supabase)

O formulário `/raio-x` grava cada lead no Supabase (plano gratuito) por `fetch` direto na REST, antes de abrir o WhatsApp. Sem `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`, o formulário segue o fluxo antigo (vai direto ao WhatsApp, sem gravar).

**Configurar**

1. Aplique `supabase/migrations/0001_leads.sql` no projeto (SQL Editor ou `apply_migration`).
2. Cadastre `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em Settings > Secrets and variables > Actions > **Variables** (veja `.env.example`). Use a chave `anon`; nunca a `service_role`.
3. O workflow `supabase-ping.yml` chama a RPC `ping()` 2x por semana para o projeto não pausar por inatividade. Teste em Actions > Ping do Supabase > Run workflow. Se a RPC não responder, o job falha e o GitHub avisa por e-mail. Mas o GitHub desativa workflows agendados após 60 dias sem atividade no repositório, e isso acontece sem aviso: reative o workflow em Actions (ou faça um commit) a cada ~2 meses.

**Verificar a RLS (depois de aplicar a migration)**

A chave `anon` só pode inserir. Estes dois comandos devem dar o resultado indicado:

```bash
# deve retornar [] ou erro 401/403 (nunca os leads)
curl -s "$VITE_SUPABASE_URL/rest/v1/leads?select=*" -H "apikey: $VITE_SUPABASE_ANON_KEY" -H "Authorization: Bearer $VITE_SUPABASE_ANON_KEY"

# deve retornar a hora do servidor (200)
curl -s -X POST "$VITE_SUPABASE_URL/rest/v1/rpc/ping" -H "apikey: $VITE_SUPABASE_ANON_KEY" -H "Authorization: Bearer $VITE_SUPABASE_ANON_KEY" -H "Content-Type: application/json" -d '{}'
```

Duplicados são barrados por telefone (índice único). Para excluir um lead a pedido do titular, use o painel do Supabase.
