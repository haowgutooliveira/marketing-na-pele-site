# Spec: máscara de celular no campo "WhatsApp (com DDD)"
Data: 2026-12-12
Branch: `feat/mascara-telefone-whatsapp` (a criar)
Status: IMPLEMENTADO em 2026-12-12

## Contexto
No formulário `/raio-x` o campo "WhatsApp (com DDD)" (`#rx-telefone`) é texto livre. A pessoa digita `11999998888`, `(11)99999-8888`, `+55 11...` e só descobre o erro no envio. A máscara guia o formato enquanto digita e reduz erro de DDD faltando.

## Fluxo do usuário
1. Foca o campo (placeholder `(11) 9 9999 9999`).
2. Digita só números; a máscara aparece a cada tecla: `(1` → `(11` → `(11) 9` → `(11) 9 9999` → `(11) 9 9999 9999`.
3. Cola `+55 11 99999-8888` ou `5511999998888`: vira `(11) 9 9999 9999`.
4. Fixo (3º dígito diferente de 9): `(11) 3333 4444`.
5. Envia: o valor continua indo só com dígitos (`11999998888`) para Supabase e WhatsApp, como hoje.

## Decisões de design (entrevista)
| Tema | Decisão |
|---|---|
| Formato celular | `(DD) 9 9999 9999` (espaços, sem hífen), 11 dígitos |
| Fixo | Aceita: 3º dígito ≠ 9 usa `(DD) 9999 9999` (10 dígitos). Validação atual (10 ou 11 dígitos) não muda |
| Colagem com 55 | Remove o DDI quando o texto colado/autopreenchido passa de 11 dígitos e começa com 55 (igual a `normalizarTelefone`) |
| DDD 55 (RS) | Ao **digitar**, 55 é DDD válido: o 12º dígito é ignorado, não vira DDI |
| Textos | Placeholder `(11) 9 9999 9999`; erro: "Informe o WhatsApp com DDD, por exemplo (11) 9 9999 9999." |
| Dado enviado | Inalterado: `validar()` já normaliza para dígitos |
| Onde fica a lógica | Função pura `mascararTelefone` em `src/lib/raioxForm.js` (ao lado de `normalizarTelefone`) + handler `@input` no `RaioXForm.vue` |
| `maxlength` | **Não usar**: cortaria `+55 (11) 99999-8888` antes de a máscara tratar o DDI |
| Componentização (Passo 2.5) | Sem elemento de UI novo (é o `<input>` que já existe); sem sub-branch nem Storybook |
| Fora do escopo | Máscara em outros campos; DDI internacional (só Brasil); mudar a regra de validação |

## Tarefas (fatiadas em TDD)

### Lib pura (`tests/raioxForm.spec.js`)
- [x] [CF-01] `mascararTelefone` celular progressivo — Testes: `''`→`''`, `'1'`→`'(1'`, `'11'`→`'(11'`, `'119'`→`'(11) 9'`, `'1199999'`→`'(11) 9 9999'`, `'11999998888'`→`'(11) 9 9999 9999'`
- [x] [CF-02] Fixo — Testes: `'1133334444'`→`'(11) 3333 4444'`; parcial `'113333'`→`'(11) 3333'`
- [x] [CF-03] Remove não dígitos — Testes: `'(11) 99999-8888'`→`'(11) 9 9999 8888'`; `'abc'`→`''`; `'1a1'`→`'(11'`
- [x] [CF-04] Colagem com DDI — Testes: `'+55 11 99999-8888'` e `'5511999998888'`→`'(11) 9 9999 9999'`; fixo `'551133334444'`→`'(11) 3333 4444'`
- [x] [CI-01] Excedente — Testes: 12º dígito de celular e 11º de fixo são descartados
- [x] [CI-02] DDD 55 digitando — Testes: `mascararTelefone('559999999999', { permitirDDI: false })` mantém DDD 55 e trunca em 11 dígitos

### Componente (`tests/views/raioxform.spec.js`)
- [x] [CF-05] Máscara enquanto digita — Testes: disparar `input` com `'1'`, `'11'`, `'119'`... e conferir `#rx-telefone.value` a cada passo
- [x] [CF-06] Colar com +55 — Testes: `input` com `'+55 11 99999-8888'` (inserção em bloco) resulta em `(11) 9 9999 9999`
- [x] [CF-07] Apagar separador — Testes: Backspace logo após `) ` ou espaço (`inputType: deleteContentBackward`, valor sem mudar de dígitos) remove o dígito anterior, sem travar
- [x] [CF-08] Cursor preservado — Testes: editar no meio do número mantém o cursor na posição do dígito (`selectionStart`), não pula para o fim
- [x] [CF-09] Envio só com dígitos — Testes: campo mascarado e envio gravam `telefone: '11999998888'` no payload (regressão de `leads` e `whatsapp`)
- [x] [CF-10] Textos — Testes: `placeholder="(11) 9 9999 9999"`; erro de telefone incompleto cita `(11) 9 9999 9999` e foca `#rx-telefone`
- [x] [CI-03] Letras ignoradas — Testes: digitar `abc` deixa o campo vazio
- [x] [CI-04] Acessibilidade mantida — Testes: `inputmode=tel`, `autocomplete=tel`, `aria-describedby` e `tests/a11y.spec.js` sem violações

## Gate
`npm run test:unit` verde (sem regressão nos 300+ testes atuais), `npm run lint` sem erros.
