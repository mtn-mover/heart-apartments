# Session-Notizen

## Do 31.12.26 — Chat live mit Dianas Dokumenten, Server in Frankfurt (auf master: PR 1 + PR 2)

- **Live seit 17:57 auf heartbox-interlaken.ch:** Chat liest Dianas Dokumente aus Neon (die alte Supabase-Datenbank gab es nicht mehr). Server in Frankfurt.
- **Der Chat ist öffentlich.** `lib/rag/redact.ts` (auf master) entfernt Türcodes und Dianas private Nummer, bevor das Modell den Text sieht. Test: `scripts/test-redact.ts`, 22 Fälle.
- **Vor dem Merge dieses Branches (`direktbuchung`):** zuerst master hereinholen. `redactSecrets` in `lib/rag/retrieval.ts` MUSS bleiben, sonst ist ein Schlüsselbox-Code öffentlich. Master speichert keine Chat-Texte, dieser Branch schon: bewusst entscheiden.
- **Beweis:** 5 Fragen live richtig beantwortet, Code in keinem Test herausgegeben, keine Fehler in den Logs.
- **Offen:** Diana soll den Code aus dem Dokument nehmen und ab und zu wechseln. Drei SUPABASE-Variablen in Vercel sind unbenutzt (löschen nur mit Stephans Ja). Direktbuchung: siehe `GO-LIVE.md`.
