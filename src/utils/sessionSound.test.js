import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  loadSessionChime,
  loadSoundEnabled,
  playSessionChime,
  saveSoundEnabled,
  SOUND_ENABLED_STORAGE_KEY,
} from "./sessionSound.js";

function createStorage(initialValue = null) {
  const values = new Map();
  if (initialValue !== null) values.set(SOUND_ENABLED_STORAGE_KEY, initialValue);
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test("sound is enabled by default and its preference persists", () => {
  const storage = createStorage();
  assert.equal(loadSoundEnabled(storage), true);
  assert.equal(saveSoundEnabled(false, storage), true);
  assert.equal(loadSoundEnabled(storage), false);
  assert.equal(saveSoundEnabled(true, storage), true);
  assert.equal(loadSoundEnabled(storage), true);
  storage.setItem(SOUND_ENABLED_STORAGE_KEY, "invalid");
  assert.equal(loadSoundEnabled(storage), true);
});

test("loads the local WAV and decodes it into a Web Audio buffer", async () => {
  const bytes = new ArrayBuffer(4);
  let fetchedUrl;
  let decodedBytes;
  const context = {
    decodeAudioData: async (data) => {
      decodedBytes = data;
      return { duration: 6 };
    },
  };
  const buffer = await loadSessionChime(context, async (url) => {
    fetchedUrl = url;
    return { ok: true, arrayBuffer: async () => bytes };
  });

  assert.equal(fetchedUrl, "/sounds/session-end.wav");
  assert.equal(decodedBytes, bytes);
  assert.equal(buffer.duration, 6);
});

test("ships a 5-to-7 second mono PCM WAV asset", async () => {
  const wav = await readFile(
    new URL("../../public/sounds/session-end.wav", import.meta.url),
  );

  assert.equal(wav.toString("ascii", 0, 4), "RIFF");
  assert.equal(wav.toString("ascii", 8, 12), "WAVE");
  assert.equal(wav.readUInt16LE(20), 1);
  assert.equal(wav.readUInt16LE(22), 1);
  assert.equal(wav.readUInt32LE(24), 22_050);
  const duration = wav.readUInt32LE(40) / wav.readUInt32LE(28);
  assert.ok(duration >= 5 && duration <= 7, `expected 5–7 seconds, got ${duration}`);
});

test("plays one local audio buffer through a low-volume Web Audio gain", () => {
  const calls = [];
  const parameter = (name) => ({
    setValueAtTime: (value, time) => calls.push([name, "set", value, time]),
  });
  const audioBuffer = { duration: 6 };
  const source = {
    connect: (node) => calls.push(["source", "connect", node]),
    start: () => calls.push(["source", "start"]),
  };
  const gain = {
    gain: parameter("gain"),
    connect: (node) => calls.push(["gain", "connect", node]),
  };
  const context = {
    currentTime: 3,
    destination: {},
    createBufferSource: () => (calls.push(["createBufferSource"]), source),
    createGain: () => (calls.push(["createGain"]), gain),
  };

  playSessionChime(context, audioBuffer);

  assert.equal(source.buffer, audioBuffer);
  assert.equal(calls.filter(([name]) => name === "createBufferSource").length, 1);
  assert.deepEqual(calls.find(([name, action]) => name === "source" && action === "start"), [
    "source",
    "start",
  ]);
  assert.ok(calls.some(([name, action, value]) => name === "gain" && action === "set" && value === 0.65));
});

test("reports a missing local sound file instead of playing fallback audio", async () => {
  await assert.rejects(
    loadSessionChime({ decodeAudioData: async () => null }, async () => ({
      ok: false,
      status: 404,
    })),
    /Unable to load session sound \(404\)/,
  );
});
