/**
 * SOD Gematria Engine
 *
 * Calculation conventions are explicit and deterministic.
 * This module performs arithmetic only; it does not validate interpretations.
 */

export type GematriaMethod = "standard" | "gadol" | "katan" | "ordinal";
export type FinalLetterPolicy = "regular" | "extended";

export interface GematriaOptions {
  method?: GematriaMethod;
  finalLetterPolicy?: FinalLetterPolicy;
}

export interface LetterValue {
  letter: string;
  normalizedLetter: string;
  value: number;
  position: number;
}

export interface GematriaResult {
  input: string;
  normalized: string;
  method: GematriaMethod;
  finalLetterPolicy: FinalLetterPolicy;
  total: number;
  letters: LetterValue[];
  ignoredCharacters: string[];
}

const LETTERS = [
  "א","ב","ג","ד","ה","ו","ז","ח","ט","י","כ","ל","מ","נ","ס","ע","פ","צ","ק","ר","ש","ת",
] as const;

const VALUES: Readonly<Record<string, number>> = {
  א:1, ב:2, ג:3, ד:4, ה:5, ו:6, ז:7, ח:8, ט:9,
  י:10, כ:20, ל:30, מ:40, נ:50, ס:60, ע:70, פ:80, צ:90,
  ק:100, ר:200, ש:300, ת:400,
};

const FINALS: Readonly<Record<string, string>> = {
  ך:"כ", ם:"מ", ן:"נ", ף:"פ", ץ:"צ",
};

const EXTENDED_FINALS: Readonly<Record<string, number>> = {
  ך:500, ם:600, ן:700, ף:800, ץ:900,
};

const HEBREW_MARKS = /[\u0591-\u05C7]/gu;

function digitRoot(value: number): number {
  if (value === 0) return 0;
  let n = value;
  while (n > 9) n = String(n).split("").reduce((sum, digit) => sum + Number(digit), 0);
  return n;
}

function baseLetterValue(letter: string, method: GematriaMethod): number {
  const standard = VALUES[FINALS[letter] ?? letter];
  if (standard === undefined) return 0;

  switch (method) {
    case "standard":
    case "gadol":
      return standard;
    case "katan":
      return digitRoot(standard);
    case "ordinal":
      return LETTERS.indexOf((FINALS[letter] ?? letter) as typeof LETTERS[number]) + 1;
  }
}

/**
 * Remove Hebrew vowel/cantillation marks and normalize final letters.
 * Punctuation and whitespace are retained here; the calculation ignores them.
 */
export function normalizeHebrew(input: string): string {
  return input.normalize("NFC").replace(HEBREW_MARKS, "")
    .replace(/[ךםןףץ]/gu, (letter) => FINALS[letter] ?? letter);
}

/**
 * Conventions:
 * - standard: ordinary 1–400 values; final letters equal their regular forms.
 * - gadol: ordinary values for regular letters, 500–900 for final letters.
 * - katan: reduce each letter's standard value to a digital root (1–9).
 * - ordinal: Aleph=1 through Tav=22; final letters use their base letter's rank.
 *
 * Some sources use variant conventions. Callers should display the selected
 * convention and must not imply it is universal.
 */
export function calculateGematria(
  input: string,
  options: GematriaOptions = {},
): GematriaResult {
  const method = options.method ?? "standard";
  const finalLetterPolicy = options.finalLetterPolicy ?? (method === "gadol" ? "extended" : "regular");

  const letters: LetterValue[] = [];
  const ignoredCharacters: string[] = [];
  let total = 0;
  let position = 0;

  const clean = input.normalize("NFC").replace(HEBREW_MARKS, "");
  for (const letter of clean) {
    if (!/[א-ת]/u.test(letter)) {
      if (!/\s/u.test(letter) && !ignoredCharacters.includes(letter)) ignoredCharacters.push(letter);
      continue;
    }

    const normalizedLetter = FINALS[letter] ?? letter;
    let value = baseLetterValue(letter, method);

    if (method === "gadol" && finalLetterPolicy === "extended" && EXTENDED_FINALS[letter] !== undefined) {
      value = EXTENDED_FINALS[letter];
    }

    position += 1;
    total += value;
    letters.push({ letter, normalizedLetter, value, position });
  }

  return {
    input,
    normalized: normalizeHebrew(input),
    method,
    finalLetterPolicy,
    total,
    letters,
    ignoredCharacters,
  };
}

export function compareGematria(
  inputs: string[],
  options: GematriaOptions = {},
): Array<{ input: string; result: GematriaResult }> {
  return inputs.map((input) => ({ input, result: calculateGematria(input, options) }));
}
