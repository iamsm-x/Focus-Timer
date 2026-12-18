import { getLocalDateKey } from "./time.js";
import { getBrowserStorage } from "./browserStorage.js";

export const COMPLETED_FOCUS_DATES_KEY = "focus-completed-session-dates";

function isValidDateKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function normalizeDates(dates) {
  if (!Array.isArray(dates)) return [];
  return [...new Set(dates.filter(isValidDateKey))].sort();
}

export function loadCompletedFocusDates(storage = getBrowserStorage()) {
  if (!storage) return [];

  try {
    const savedDates = storage.getItem(COMPLETED_FOCUS_DATES_KEY);
    return savedDates ? normalizeDates(JSON.parse(savedDates)) : [];
  } catch {
    return [];
  }
}

export function saveCompletedFocusDates(dates, storage = getBrowserStorage()) {
  if (!storage) return false;

  try {
    storage.setItem(
      COMPLETED_FOCUS_DATES_KEY,
      JSON.stringify(normalizeDates(dates)),
    );
    return true;
  } catch {
    return false;
  }
}

export function addCompletedFocusDate(dates, dateKey = getLocalDateKey()) {
  if (!isValidDateKey(dateKey)) return normalizeDates(dates);

  const normalized = normalizeDates(dates);
  if (normalized.includes(dateKey)) return normalized;
  return [...normalized, dateKey].sort();
}

function shiftDateKey(dateKey, days) {
  if (!isValidDateKey(dateKey)) return null;

  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  return getLocalDateKey(date);
}

export function calculateFocusStreak(
  completedDates,
  todayKey = getLocalDateKey(),
) {
  if (!isValidDateKey(todayKey)) return 0;

  const completed = new Set(normalizeDates(completedDates));
  let dateKey = completed.has(todayKey) ? todayKey : shiftDateKey(todayKey, -1);
  let streak = 0;

  while (dateKey && completed.has(dateKey)) {
    streak += 1;
    dateKey = shiftDateKey(dateKey, -1);
  }

  return streak;
}
