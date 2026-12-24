# SOD — Initial Knowledge Data Model

Conceptual schema only; not yet a database migration.

## Source
- id
- title_original, title_transliterated, title_english
- author_or_attribution
- period_or_date_range
- source_type (primary_text, commentary, academic, reference)
- edition_or_translation
- rights_status
- bibliographic_reference

## Passage
- id, source_id
- locator (chapter, section, folio, paragraph, page)
- text_original, language
- translation, translator
- editorial_notes

## Tradition
- id, name, description, period, related_sources

## Interpretation
- id
- subject_type (letter, number, concept, name, date, passage)
- subject_id, tradition_id
- claim, explanation
- evidence_type (direct_source, traditional_interpretation, modern_interpretation, speculation)
- source_passage_ids
- confidence_note, language

## GematriaConvention
- id, method, final_letter_policy
- normalization_policy, description, source_or_rationale

## Integrity
- Quotations link to specific passages and editions where possible.
- Interpretations do not silently merge traditions.
- Translation and transliteration remain separate.
- Rights status is recorded before publishing source text.
- Unknown attribution is represented as unknown, not guessed.
