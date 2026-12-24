# SOD update package: Gematria normalization + Goralot research foundation

## Files included

- `src/gematria.ts` — updated normalization: niqqud/cantillation, punctuation, whitespace, and non-Hebrew characters are removed from the normalized comparison string. Final letters map to base forms.
- `tests/gematria.test.ts` — updated expectations and tests for punctuation removal/reporting.
- `docs/GORALOT_SPEC.md` — product and technical specification for the Goralot module.
- `docs/GORALOT_SOURCES.md` — initial manuscript/catalogue source register, with attribution and rights cautions.

## Upload

Copy each file to the same path in the GitHub repository, replacing existing files when paths already exist. Add the two new files under `docs/`.

After committing, GitHub Actions should run the tests and TypeScript typecheck.

## Important

The Goralot documents are a research foundation, not an executable divination implementation. Historical procedures must be transcribed and verified from accessible source witnesses before they are coded. This avoids inventing procedures or misattributing later compilations to historical figures.
