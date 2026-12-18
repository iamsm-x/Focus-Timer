import { getBrowserStorage } from "./browserStorage.js";

export const SOUND_ENABLED_STORAGE_KEY = "focus-session-sound-enabled";
export const SESSION_SOUND_URL = "/sounds/session-end.wav";

export function loadSoundEnabled(storage = getBrowserStorage()) {
  if (!storage) return true;

  try {
    const savedValue = storage.getItem(SOUND_ENABLED_STORAGE_KEY);
    return savedValue !== "false";
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled, storage = getBrowserStorage()) {
  if (!storage) return false;

  try {
    storage.setItem(SOUND_ENABLED_STORAGE_KEY, String(Boolean(enabled)));
    return true;
  } catch {
    return false;
  }
}

export async function loadSessionChime(
  context,
  fetchAudio = globalThis.fetch,
) {
  if (typeof fetchAudio !== "function") {
    throw new Error("Audio file loading is unavailable.");
  }

  const response = await fetchAudio(SESSION_SOUND_URL);
  if (!response.ok) {
    throw new Error(`Unable to load session sound (${response.status}).`);
  }

  return context.decodeAudioData(await response.arrayBuffer());
}

export function playSessionChime(context, audioBuffer) {
  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = audioBuffer;
  gain.gain.setValueAtTime(0.65, context.currentTime);

  source.connect(gain);
  gain.connect(context.destination);
  source.start();
}
