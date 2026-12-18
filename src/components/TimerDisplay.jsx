import { formatTime } from "../utils/time.js";

export default function TimerDisplay({
  mode,
  remainingSeconds,
  intervalDurationSeconds,
  isRunning,
  hasStarted,
}) {
  return (
    <section className={`timer-face ${mode}`} aria-label={`${mode} timer`}>
      <div className="timer-caption">
        <span>{mode === "focus" ? "Time to focus" : "Take a breather"}</span>
        <span className="timer-state">
          {isRunning
            ? "IN SESSION"
            : remainingSeconds === 0 && hasStarted
              ? "COMPLETE"
              : hasStarted
                ? "PAUSED"
                : "READY WHEN YOU ARE"}
        </span>
      </div>
      <p className="timer-value" role="timer" aria-live="off">
        {formatTime(remainingSeconds)}
      </p>
      <div className="timer-track" aria-hidden="true">
        <span
          style={{
            width: `${Math.max(
              0,
              Math.min(100, (remainingSeconds / intervalDurationSeconds) * 100),
            )}%`,
          }}
        />
      </div>
    </section>
  );
}
