# SOD Goralot — Product and Technical Specification

Status: research/design specification. No historical divination procedure is enabled until its source text, manuscript witness, and exact procedure have been verified.

## Product goal

Add a dedicated Goralot (lots/divination) area to SOD. It will present historical Jewish methods as historical-cultural and religious practices, not as scientifically validated prediction.

The module must support multiple methods rather than merging them into one invented "Kabbalistic method."

## Initial method families

1. **Sefer ha-Goralot attributed to Rabbi Hayyim Vital** — a manuscript record exists in the National Library of Israel catalogue under Hayyim Vital (1542–1620). The catalogue marks the item as copyright-restricted. We must inspect the manuscript and establish what procedure it actually contains before implementing it. Do not assume every later book called Sefer ha-Goralot is the same text.
2. **Goral ha-Hol / Goralot ha-Hol (geomancy)** — a family of texts and manuscript witnesses. The British Library catalogue records a Hebrew tract titled Goral ha-Hol by Samuel ben Solomon ibn Hasdai, in an 18th–19th-century paper codex. Other catalogues record works attributed to Ibn Ezra, Saadia Gaon, Judah al-Harizi, and other figures; attributions vary and must be recorded witness by witness.
3. **Other Jewish lot traditions** — including numbered lots, tables, question/answer lists, and other manuscript practices. Add each as a separate method only after source verification.

## Required source model

Every method must have:
- stable method ID and display name (Hebrew and English)
- historical period (or uncertainty range)
- author/attribution exactly as the source catalogue states
- manuscript or edition witness, shelfmark/catalogue ID, repository, and stable URL
- source language and transcription status
- copyright/access status
- exact instructions and required inputs
- exact selection/randomization procedure, if present
- result text linked to a specific source location
- editorial notes and known variants
- confidence label: verified transcription / partial transcription / catalogue-only / modern reconstruction

## User flow

1. Explain the selected method and its historical context.
2. Show what the historical procedure requires; do not silently substitute modern randomization.
3. Let the user formulate a question, with a reminder not to use it as a substitute for professional medical, legal, financial, or safety advice.
4. Ask for any method-specific input required by the source.
5. Execute the source-defined procedure exactly. If the historical procedure is incomplete or unavailable, clearly label the experience as a modern educational simulation and do not attribute its output to the historical author.
6. Present the result, source quotation only where permitted, translation, explanation, variants, and uncertainty.
7. Preserve a record of which method/version and random seed or draw was used, if appropriate and privacy-safe.

## Non-negotiable integrity rules

- Never fabricate a historical lot, table, answer, prayer, formula, or instruction.
- Never attribute a text to Hayyim Vital, Ibn Ezra, Saadia Gaon, or another authority solely because a modern seller or popular source claims it.
- A catalogue record proves that a manuscript/item is catalogued under a title or attribution; it does not prove authorship or the historical accuracy of its contents.
- Do not combine geomancy, bibliomancy, numbered lots, astrology, and letter-based methods into one generic method.
- Separate the manuscript's wording from modern editorial explanation.
- Do not claim that the result predicts the future with certainty.
- Respect copyright. A manuscript catalogue may explicitly restrict reproduction or adaptation. Use public-domain witnesses or obtain permission before importing protected transcriptions/images.
- Keep gematria arithmetic separate from the Goralot engine. A Goral method may use numbers, letters, astrology, or random lots, but only if its source says so.

## Proposed MCP tools (after source corpus is prepared)

- `list_goralot_methods`
- `get_goralot_method`
- `prepare_goralot_question`
- `cast_goral`
- `explain_goral_result`

`cast_goral` must require a method ID and method version. It must reject methods that are catalogue-only or lack a verified executable procedure.

## MVP scope

MVP-1: searchable method catalogue, source cards, historical notes, and clear availability labels.

MVP-2: one executable method, selected only after a complete public-domain or licensed source procedure has been transcribed and independently checked.

MVP-3: additional methods and variants, each with its own source-specific implementation and tests.

## Suggested data types

- `GoralotMethod`
- `SourceWitness`
- `ProcedureStep`
- `GoralotQuestion`
- `GoralotDraw`
- `GoralotOutcome`
- `AttributionNote`

Do not create an executable method from incomplete source data.
