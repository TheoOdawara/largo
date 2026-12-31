# Adequação funcional

**Característica (ISO/IEC 25010:2023):** `FUNC`

Quanto o LARGO acerta ao ler o que o dono manda.

<a id="nfr-func-01"></a>

## NFR-FUNC-01 — Acerto na leitura de documentos

O sistema deve ler corretamente os dados essenciais de fotos e PDFs de comprovantes, notas e boletos.

**Critérios de aceite**

- **NFR-FUNC-01.1** — Em um conjunto de ao menos 50 documentos reais legíveis, valor e data ou vencimento estão certos em 95% ou mais deles.
- **NFR-FUNC-01.2** — No mesmo conjunto, 100% dos documentos com dado essencial ilegível geram uma pergunta.

| Atributo | Valor |
| --- | --- |
| Justificativa | O LARGO grava sem pedir ok, então o erro precisa ser raro. |
| Origem | Análise do kickoff de 2026-12-31 |
| Prioridade | Must |
| Status | approved |
| Marco | M1 |
| Desde | v1.0.0 |
