import test from "node:test";
import assert from "node:assert/strict";
import { calculateGematria, compareGematria, normalizeHebrew } from "../src/gematria.ts";

test("standard gematria: שלום = 376", () => {
  assert.equal(calculateGematria("שלום").total, 376);
});

test("standard final letters use ordinary values", () => {
  assert.equal(calculateGematria("מלך").total, 90);
});

test("gadol assigns extended values to final letters", () => {
  assert.equal(calculateGematria("ךםןףץ", { method: "gadol" }).total, 3500);
});

test("katan reduces each letter before summing", () => {
  assert.equal(calculateGematria("אבג", { method: "katan" }).total, 6);
});

test("ordinal follows Hebrew alphabet order", () => {
  assert.equal(calculateGematria("אבג", { method: "ordinal" }).total, 6);
  assert.equal(calculateGematria("ת").total, 400);
  assert.equal(calculateGematria("ת", { method: "ordinal" }).total, 22);
});

test("normalization removes niqqud and maps final letters", () => {
  assert.equal(normalizeHebrew("שָׁלוֹם"), "שלום");
  assert.equal(normalizeHebrew("מלך"), "מלכ");
});

test("punctuation is ignored and reported", () => {
  const result = calculateGematria("שלום!");
  assert.equal(result.total, 376);
  assert.deepEqual(result.ignoredCharacters, ["!"]);
});

test("comparison applies one convention consistently", () => {
  const results = compareGematria(["אב", "ג"], { method: "standard" });
  assert.deepEqual(results.map(({ result }) => result.total), [3, 3]);
});

test("empty input produces zero", () => {
  assert.equal(calculateGematria("").total, 0);
});
