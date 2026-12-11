import test from "node:test";
import assert from "node:assert/strict";
import { calculateTeamCost } from "./calc.mjs";

test("computes 4-person Argentina AI pod savings vs US loaded cost", () => {
  const res = calculateTeamCost([
    { role: "senior_fullstack", count: 2 },
    { role: "senior_ai_ml", count: 1 },
    { role: "product_designer", count: 1 },
  ], { months: 12, usBenefitsLoadPct: 22, tz: "EST" });
  assert.equal(res.headcount, 4);
  assert.equal(res.arMonthlyTotal, 24300);
  assert.ok(res.savingsPct > 60 && res.savingsPct < 75);
  assert.equal(res.timezone.overlapHours, 7);
});
