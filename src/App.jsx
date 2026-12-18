import { useCallback, useEffect, useState } from "react";
import DailyProgress from "./components/DailyProgress.jsx";
import DurationSettings from "./components/DurationSettings.jsx";
import Header from "./components/Header.jsx";
import ModeSelector from "./components/ModeSelector.jsx";
import TimerControls from "./components/TimerControls.jsx";
import TimerDisplay from "./components/TimerDisplay.jsx";
import { usePomodoroTimer } from "./hooks/usePomodoroTimer.js";
import { useSessionSound } from "./hooks/useSessionSound.js";
import {
  addCompletedFocusDate,
  calculateFocusStreak,
  loadCompletedFocusDates,
  saveCompletedFocusDates,
} from "./utils/focusStreak.js";
import { loadTheme, saveTheme } from "./utils/theme.js";
import { getLocalDateKey } from "./utils/time.js";

const DEFAULT_FOCUS_DURATION = 25 * 60;
const DEFAULT_BREAK_DURATION = 5 * 60;

function getNextLocalMidnight() {
  const nextMidnight = new Date();
  nextMidnight.setHours(24, 0, 0, 0);
  return nextMidnight.getTime();
}

export default function App() {
  const [focusDuration, setFocusDuration] = useState(DEFAULT_FOCUS_DURATION);
  const [breakDuration, setBreakDuration] = useState(DEFAULT_BREAK_DURATION);
  const [todayKey, setTodayKey] = useState(() => getLocalDateKey());
  const [dailyStats, setDailyStats] = useState(() => ({
    date: getLocalDateKey(),
    sessions: 0,
    focusSeconds: 0,
  }));
  const [completedFocusDates, setCompletedFocusDates] = useState(
    loadCompletedFocusDates,
  );
  const [completionMessage, setCompletionMessage] = useState("");
  const [theme, setTheme] = useState(loadTheme);
  const sessionSound = useSessionSound();

  const refreshLocalDay = useCallback(() => {
    const nextDate = getLocalDateKey();
    setTodayKey(nextDate);
    setDailyStats((current) =>
      current.date === nextDate
        ? current
        : { date: nextDate, sessions: 0, focusSeconds: 0 },
    );
  }, []);

  const handleComplete = useCallback(
    (completedMode, completedDuration) => {
      sessionSound.playCompletionSound();

      if (completedMode === "focus") {
        const date = getLocalDateKey();
        setTodayKey(date);
        setCompletedFocusDates((current) => addCompletedFocusDate(current, date));
        setDailyStats((current) => {
          const base =
            current.date === date
              ? current
              : { date, sessions: 0, focusSeconds: 0 };
          return {
            date,
            sessions: base.sessions + 1,
            focusSeconds: base.focusSeconds + completedDuration,
          };
        });
        setCompletionMessage("Focus session complete. Your progress has been updated.");
      } else {
        setCompletionMessage("Break complete. Ready for another focus session?");
      }
    },
    [sessionSound.playCompletionSound],
  );

  const timer = usePomodoroTimer({
    focusDuration,
    breakDuration,
    onComplete: handleComplete,
  });

  useEffect(() => {
    const timeoutId = window.setTimeout(
      refreshLocalDay,
      Math.max(1_000, getNextLocalMidnight() - Date.now()),
    );
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") refreshLocalDay();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [refreshLocalDay, todayKey]);

  useEffect(() => {
    saveCompletedFocusDates(completedFocusDates);
  }, [completedFocusDates]);

  useEffect(() => {
    saveTheme(theme);
  }, [theme]);

  const handleDurationChange = (mode, duration) => {
    if (mode === "focus") setFocusDuration(duration);
    else setBreakDuration(duration);
  };

  const shownStats =
    dailyStats.date === todayKey
      ? dailyStats
      : { sessions: 0, focusSeconds: 0 };

  return (
    <div className="app-shell" data-theme={theme}>
      <Header
        theme={theme}
        onThemeToggle={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
      />
      <main className="main-content">
        <div className="intro">
          <p className="eyebrow">A GENTLER WAY TO GET THINGS DONE</p>
          <h1>Make room for <em>focus.</em></h1>
          <p className="intro-copy">One thing at a time. Your next small step starts here.</p>
        </div>

        <div className="workspace">
          <section className="timer-panel" aria-label="Pomodoro timer">
            <ModeSelector
              mode={timer.mode}
              onModeChange={(mode) => {
                setCompletionMessage("");
                timer.switchMode(mode);
              }}
            />
            <TimerDisplay
              mode={timer.mode}
              remainingSeconds={timer.remainingSeconds}
              intervalDurationSeconds={timer.intervalDurationSeconds}
              isRunning={timer.isRunning}
              hasStarted={timer.hasStarted}
            />
            <TimerControls
              isRunning={timer.isRunning}
              hasStarted={timer.hasStarted}
              remainingSeconds={timer.remainingSeconds}
              onStart={() => {
                setCompletionMessage("");
                sessionSound.prepareAudio();
                timer.start();
              }}
              onPause={timer.pause}
              onReset={() => {
                setCompletionMessage("");
                timer.reset();
              }}
            />
            <p className="timer-hint" role="status" aria-live="polite">
              {completionMessage ||
                (timer.isRunning
                  ? "Stay with this moment."
                  : timer.remainingSeconds === 0
                    ? "Take a moment before you begin again."
                    : timer.hasStarted
                      ? "Paused. Pick up where you left off."
                      : "Settle in. You have got this.")}
            </p>
          </section>

          <aside className="side-panel">
            <DurationSettings
              focusDuration={focusDuration}
              breakDuration={breakDuration}
              onChange={handleDurationChange}
              soundEnabled={sessionSound.enabled}
              audioUnavailable={sessionSound.audioUnavailable}
              onSoundToggle={sessionSound.toggleSound}
            />
            <DailyProgress
              sessions={shownStats.sessions}
              focusSeconds={shownStats.focusSeconds}
              streak={calculateFocusStreak(completedFocusDates, todayKey)}
            />
          </aside>
        </div>
        <footer className="page-footer">
        </footer>
      </main>
    </div>
  );
}
