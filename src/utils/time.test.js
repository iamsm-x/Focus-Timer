import assert from "node:assert/strict";
import test from "node:test";
import { formatTime, getLocalDateKey, parseDurationMinutes } from "./time.js";

test("formats timer values with stable minute and second digits", () => {
  assert.equal(formatTime(0), "00:00");
  assert.equal(formatTime(65), "01:05");
  assert.equal(formatTime(10_800), "180:00");
});

test("formats a calendar date using local date parts", () => {
  const localDate = new Date(2026, 11, 4, 23, 30);
  assert.equal(getLocalDateKey(localDate), "2026-12-04");
});

test("accepts only whole minute durations from 1 through 180", () => {
  assert.equal(parseDurationMinutes("25"), 1_500);
  assert.equal(parseDurationMinutes("180"), 10_800);
  for (const value of ["", "0", "-1", "1.5", "181", "abc", "  "]) {
    assert.equal(parseDurationMinutes(value), null, `rejected ${JSON.stringify(value)}`);
  }
});
