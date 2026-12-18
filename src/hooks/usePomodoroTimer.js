import { useCallback, useEffect, useRef, useState } from "react";

export function usePomodoroTimer({
  focusDuration,
  breakDuration,
  onComplete,
}) {
  const [mode, setMode] = useState("focus");
  const [remainingSeconds, setRemainingSeconds] = useState(focusDuration);
  const [intervalDurationSeconds, setIntervalDurationSeconds] = useState(focusDuration);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const deadlineRef = useRef(0);
  const activeDurationRef = useRef(focusDuration);
  const completionHandledRef = useRef(false);
  const currentModeDuration = mode === "focus" ? focusDuration : breakDuration;

  const completeInterval = useCallback(
    (completedMode) => {
      if (completionHandledRef.current) return;

      completionHandledRef.current = true;
      setRemainingSeconds(0);
      setIsRunning(false);
      onComplete(completedMode, activeDurationRef.current);
    },
    [onComplete],
  );

  useEffect(() => {
    if (!isRunning) return undefined;

    const updateCountdown = () => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((deadlineRef.current - Date.now()) / 1_000),
      );
      setRemainingSeconds(secondsLeft);

      if (secondsLeft === 0) completeInterval(mode);
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 200);
    return () => window.clearInterval(intervalId);
  }, [completeInterval, isRunning, mode]);

  const start = useCallback(() => {
    if (isRunning || remainingSeconds <= 0) return;

    completionHandledRef.current = false;
    deadlineRef.current = Date.now() + remainingSeconds * 1_000;
    setIsRunning(true);
    setHasStarted(true);
  }, [isRunning, remainingSeconds]);

  const pause = useCallback(() => {
    if (!isRunning) return;

    const secondsLeft = Math.max(
      0,
      Math.ceil((deadlineRef.current - Date.now()) / 1_000),
    );
    setRemainingSeconds(secondsLeft);
    setIsRunning(false);
    if (secondsLeft === 0) completeInterval(mode);
  }, [completeInterval, isRunning, mode]);

  const reset = useCallback(() => {
    completionHandledRef.current = false;
    setIsRunning(false);
    setHasStarted(false);
    deadlineRef.current = 0;
    setRemainingSeconds(currentModeDuration);
    setIntervalDurationSeconds(currentModeDuration);
    activeDurationRef.current = currentModeDuration;
  }, [currentModeDuration]);

  const switchMode = useCallback(
    (nextMode) => {
      if (nextMode === mode) return;

      completionHandledRef.current = false;
      deadlineRef.current = 0;
      setIsRunning(false);
      setHasStarted(false);
      setMode(nextMode);
      const nextDuration = nextMode === "focus" ? focusDuration : breakDuration;
      setRemainingSeconds(nextDuration);
      setIntervalDurationSeconds(nextDuration);
      activeDurationRef.current = nextDuration;
    },
    [breakDuration, focusDuration, mode],
  );

  return {
    mode,
    remainingSeconds,
    intervalDurationSeconds,
    isRunning,
    hasStarted,
    start,
    pause,
    reset,
    switchMode,
  };
}
