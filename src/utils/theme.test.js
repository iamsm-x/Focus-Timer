import assert from "node:assert/strict";
import test from "node:test";
import { loadTheme, saveTheme, THEME_STORAGE_KEY } from "./theme.js";

function createStorage(initialValue = null) {
  const values = new Map();
  if (initialValue !== null) values.set(THEME_STORAGE_KEY, initialValue);
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test("theme defaults to light and persists the selected theme", () => {
  const storage = createStorage();

  assert.equal(loadTheme(storage), "light");
  assert.equal(saveTheme("dark", storage), true);
  assert.equal(loadTheme(storage), "dark");
  assert.equal(saveTheme("light", storage), true);
  assert.equal(loadTheme(storage), "light");
});

test("invalid saved themes fall back to light", () => {
  assert.equal(loadTheme(createStorage("sepia")), "light");
});
