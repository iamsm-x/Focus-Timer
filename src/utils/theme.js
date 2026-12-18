import { getBrowserStorage } from "./browserStorage.js";

export const THEME_STORAGE_KEY = "focus-color-theme";

export function loadTheme(storage = getBrowserStorage()) {
  if (!storage) return "light";

  try {
    return storage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function saveTheme(theme, storage = getBrowserStorage()) {
  if (!storage) return false;

  try {
    storage.setItem(THEME_STORAGE_KEY, theme === "dark" ? "dark" : "light");
    return true;
  } catch {
    return false;
  }
}
