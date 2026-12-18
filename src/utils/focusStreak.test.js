import assert from "node:assert/strict";
import test from "node:test";
import {
  addCompletedFocusDate,
  calculateFocusStreak,
  COMPLETED_FOCUS_DATES_KEY,
  loadCompletedFocusDates,
  saveCompletedFocusDates,
} from "./focusStreak.js";

function createStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test("multiple focus completions on one date produce one streak day", () => {
  const dates = addCompletedFocusDate(["2026-12-03"], "2026-12-04");
  assert.deepEqual(addCompletedFocusDate(dates, "2026-12-04"), [
    "2026-12-03",
    "2026-12-04",
  ]);
  assert.equal(calculateFocusStreak(dates, "2026-12-04"), 2);
});

test("counts consecutive local calendar days through month and year boundaries", () => {
  assert.equal(
    calculateFocusStreak(
      ["2026-12-30", "2026-12-31", "2027-01-01"],
      "2027-01-01",
    ),
    3,
  );
});

test("preserves yesterday's streak when no session has been completed today", () => {
  assert.equal(
    calculateFocusStreak(["2026-12-02", "2026-12-03"], "2026-12-04"),
    2,
  );
});

test("an entirely missed day resets the active streak", () => {
  assert.equal(
    calculateFocusStreak(["2026-12-01"], "2026-12-03"),
    0,
  );
  assert.equal(
    calculateFocusStreak(["2026-12-01", "2026-12-03"], "2026-12-03"),
    1,
  );
  assert.equal(calculateFocusStreak(["2026-12-03"], "2026-12-04"), 1);
});

test("persists unique valid completed dates and rejects malformed stored data", () => {
  const storage = createStorage();
  assert.equal(
    saveCompletedFocusDates(["2026-12-04", "2026-12-04", "not-a-date"], storage),
    true,
  );
  assert.equal(storage.getItem(COMPLETED_FOCUS_DATES_KEY), '["2026-12-04"]');
  assert.deepEqual(loadCompletedFocusDates(storage), ["2026-12-04"]);
  storage.setItem(COMPLETED_FOCUS_DATES_KEY, "{");
  assert.deepEqual(loadCompletedFocusDates(storage), []);
});
