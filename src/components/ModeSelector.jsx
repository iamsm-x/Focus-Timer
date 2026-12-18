export default function ModeSelector({ mode, onModeChange, disabled }) {
  return (
    <div className="mode-selector" role="group" aria-label="Timer mode">
      <button
        className={`mode-option ${mode === "focus" ? "is-selected" : ""}`}
        type="button"
        aria-pressed={mode === "focus"}
        disabled={disabled}
        onClick={() => onModeChange("focus")}
      >
        <span className="mode-dot focus-dot" aria-hidden="true" />
        Focus
      </button>
      <button
        className={`mode-option ${mode === "break" ? "is-selected" : ""}`}
        type="button"
        aria-pressed={mode === "break"}
        disabled={disabled}
        onClick={() => onModeChange("break")}
      >
        <span className="mode-dot break-dot" aria-hidden="true" />
        Break
      </button>
    </div>
  );
}
