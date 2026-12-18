export default function TimerControls({
  isRunning,
  hasStarted,
  remainingSeconds,
  onStart,
  onPause,
  onReset,
}) {
  return (
    <div className="timer-controls">
      <button
        className="button button-primary"
        type="button"
        onClick={isRunning ? onPause : onStart}
        disabled={!isRunning && remainingSeconds === 0}
      >
        <span className="button-symbol" aria-hidden="true">{isRunning ? "Ⅱ" : "▶"}</span>
        {isRunning ? "Pause" : remainingSeconds === 0 ? "Complete" : hasStarted ? "Resume" : "Start"}
      </button>
      <button className="button button-secondary" type="button" onClick={onReset}>
        <span className="button-symbol reset-symbol" aria-hidden="true">↻</span>
        Reset
      </button>
    </div>
  );
}
