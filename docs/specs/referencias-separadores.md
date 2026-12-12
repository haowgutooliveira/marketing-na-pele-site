# Spec: separadores (espaço, vírgula, ponto e vírgula) criam o perfil de referência
Data: 2026-12-12

## Contexto
No campo "Perfis de referência para analisarmos" do `RaioXForm`, hoje só Enter e vírgula (via teclado) e colar criam o chip. Quem digita `@perfil` e aperta espaço ou `;` fica com o texto parado no campo. O `confirmarRef()` já aceita `[\s,;]+` como separador; falta disparar a confirmação ao digitar.

## Fluxo do usuário
1. Digita `@perfil` no campo de referências.
2. Digita espaço, `,` ou `;` (ou Enter, ou clica em "Adicionar").
3. O perfil vira chip, exatamente como no clique em "Adicionar"; o campo limpa e o foco continua nele.

## Decisões de design (entrevista)
- Detecção no evento `input` (não no `keydown`): cobre teclado de celular (Android devolve key "Unidentified"), autocorretor e colagem pelo mesmo caminho. Enter e Backspace continuam no `keydown`.
- Perfil inválido antes do separador: mantém o texto no campo, sem chip, e mostra o erro (igual ao botão Adicionar hoje).
- Campo vazio ou só separadores: ignora em silêncio (sem chip, sem erro, separador não fica no campo).
- Texto de ajuda passa a citar os separadores: "Digite o @ e aperte Enter, espaço, vírgula ou ponto e vírgula."
- Sem mudança em `adicionarReferencia`, limite (8), duplicado, tracking ou no campo "Seu @ no Instagram".

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Espaço após `@perfil` cria o chip — Testes: digita `@ana ` → 1 chip `@ana`, campo vazio
- [x] [CF-02] `;` e `,` após `@perfil` criam o chip — Testes: `@ana;` e `@ana,` → chip `@ana`, campo vazio
- [x] [CF-03] Vários perfis em sequência — Testes: `@a @b;@c,` → 3 chips na ordem
- [x] [CF-04] Texto de ajuda cita os separadores — Testes: `#dica-ref` contém "espaço", "vírgula" e "ponto e vírgula"
- [x] [CI-01] Separador com campo vazio é ignorado — Testes: ` `, `;`, `,` → 0 chips, sem erro, campo vazio
- [x] [CI-02] Perfil inválido mantém texto e mostra erro — Testes: `@jo#ao ` → 0 chips, texto preservado, `role="alert"` com mensagem
- [x] [CI-03] Duplicado e limite de 8 continuam com erro — Testes: `@ana ` duas vezes → 1 chip e erro "já está na lista"; 9º perfil → erro de limite
- [x] [CI-04] Regressão: Enter, Adicionar, colar e Backspace seguem funcionando — Testes: suíte existente em `tests/views/raioxform.spec.js` continua verde
