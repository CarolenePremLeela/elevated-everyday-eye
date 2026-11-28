import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateYearsOfExperience } from "../src/lib/experienceMetrics.ts";

test("counts 7 years in 2026 after the one-year maternity break", () => {
  assert.equal(calculateYearsOfExperience(2026), 7);
});