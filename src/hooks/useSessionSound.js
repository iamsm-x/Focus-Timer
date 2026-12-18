import { useCallback, useEffect, useRef, useState } from "react";
import {
  loadSessionChime,
  loadSoundEnabled,
  playSessionChime,
  saveSoundEnabled,
} from "../utils/sessionSound.js";

export function useSessionSound() {
  const [enabled, setEnabled] = useState(loadSoundEnabled);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const enabledRef = useRef(enabled);
  const audioContextRef = useRef(null);
  const audioBufferRef = useRef(null);
  const audioBufferPromiseRef = useRef(null);

  const getAudioContext = useCallback(() => {
    const AudioContextConstructor =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return null;

    if (!audioContextRef.current || audioContextRef.current.state === "closed") {
      audioContextRef.current = new AudioContextConstructor();
    }

    return audioContextRef.current;
  }, []);

  const getAudioBuffer = useCallback((context) => {
    if (audioBufferRef.current) {
      return Promise.resolve(audioBufferRef.current);
    }

    if (!audioBufferPromiseRef.current) {
      audioBufferPromiseRef.current = loadSessionChime(context)
        .then((buffer) => {
          audioBufferRef.current = buffer;
          return buffer;
        })
        .catch(() => {
          audioBufferPromiseRef.current = null;
          setAudioUnavailable(true);
          return null;
        });
    }

    return audioBufferPromiseRef.current;
  }, []);

  const prepareAudio = useCallback(() => {
    if (!enabledRef.current) return;

    try {
      const context = getAudioContext();
      if (!context) {
        setAudioUnavailable(true);
        return;
      }

      const resume =
        context.state === "suspended" ? context.resume() : Promise.resolve();
      Promise.all([resume, getAudioBuffer(context)])
        .then(([, buffer]) => {
          setAudioUnavailable(!buffer || context.state !== "running");
        })
        .catch(() => setAudioUnavailable(true));
    } catch {
      setAudioUnavailable(true);
    }
  }, [getAudioBuffer, getAudioContext]);

  const playCompletionSound = useCallback(() => {
    if (!enabledRef.current) return;

    try {
      const context = getAudioContext();
      if (!context) {
        setAudioUnavailable(true);
        return;
      }

      getAudioBuffer(context)
        .then(async (buffer) => {
          if (!buffer || !enabledRef.current) return;
          if (context.state === "suspended") await context.resume();
          if (context.state !== "running") {
            setAudioUnavailable(true);
            return;
          }

          playSessionChime(context, buffer);
          setAudioUnavailable(false);
        })
        .catch(() => setAudioUnavailable(true));
    } catch {
      setAudioUnavailable(true);
    }
  }, [getAudioBuffer, getAudioContext]);

  const toggleSound = useCallback(() => {
    const nextEnabled = !enabledRef.current;
    enabledRef.current = nextEnabled;
    setEnabled(nextEnabled);
    setAudioUnavailable(false);
    if (nextEnabled) prepareAudio();
  }, [prepareAudio]);

  useEffect(() => {
    enabledRef.current = enabled;
    saveSoundEnabled(enabled);
  }, [enabled]);

  useEffect(
    () => () => {
      const context = audioContextRef.current;
      if (context && context.state !== "closed") {
        context.close().catch(() => {});
      }
    },
    [],
  );

  return { enabled, audioUnavailable, prepareAudio, playCompletionSound, toggleSound };
}
