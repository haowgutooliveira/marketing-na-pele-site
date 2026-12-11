# Spec: faixa de faturamento mensal no formulário do Raio-X
Data: 2026-12-11

## Contexto
Qualificar o lead antes da conversa: saber a faixa de faturamento mensal ajuda a triar quem recebe o Raio-X e a calibrar o Diagnóstico.

## Fluxo do usuário
1. No formulário `/raio-x`, depois de "Cidade e estado / O que mais incomoda", escolhe a faixa de faturamento mensal.
2. Sem escolher, o envio é bloqueado com erro no campo e foco nele.
3. A faixa entra na mensagem do WhatsApp e no evento `enviar_raio_x` do dataLayer.

## Decisões de design (entrevista)
- Faixas contínuas, sem buracos: Até R$ 3.000 · De R$ 3.001 a R$ 6.000 · De R$ 6.001 a R$ 10.000 · De R$ 10.001 a R$ 15.000 · Acima de R$ 15.000.
- Campo obrigatório, `<select>` como os demais (mesmo padrão de rótulo, erro e foco).
- Aparece na mensagem do WhatsApp ("Faturamento mensal: ...") e no evento de medição.
- Como o dado financeiro vai ao dataLayer (e a GA4/Pixel só com consentimento), a página de Privacidade passa a citá-lo.

## Tarefas (fatiadas em TDD)
- [x] [CF-16] Lista `FATURAMENTOS` e validação em `validar` — Testes: 5 faixas contínuas na ordem; valor válido passa; vazio ou fora da lista gera erro `faturamento`
- [x] [CF-17] Mensagem do WhatsApp com a linha "Faturamento mensal" — Testes: linha presente, entre cidade e incômodo
- [x] [CF-18] Campo no `RaioXForm` — Testes: rótulo associado, 5 opções, erro com `aria-invalid`/`aria-describedby`, foco no primeiro campo inválido (ordem do formulário), faixa na mensagem enviada
- [x] [CF-19] Evento `enviar_raio_x` leva a faixa — Testes: `dataLayer` contém `{event, origem, faturamento}`
- [x] [CI-13] Valor adulterado (fora da lista) é recusado — Testes: `validar` e envio bloqueados
- [x] [CI-14] Privacidade cita o faturamento e o envio a ferramentas de medição só com aceite — Testes: texto da página contém "faturamento"
