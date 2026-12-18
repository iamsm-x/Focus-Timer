import { useEffect, useState } from "react";
import { parseDurationMinutes } from "../utils/time.js";

function DurationField({ id, label, value, onChange }) {
  const [draft, setDraft] = useState(String(value / 60));
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft(String(value / 60));
  }, [value]);

  const handleChange = (event) => {
    const nextValue = event.target.value;
    setDraft(nextValue);
    const parsed = parseDurationMinutes(nextValue);

    if (parsed === null) {
      setError("Enter a whole number from 1 to 180.");
      return;
    }

    setError("");
    onChange(parsed);
  };

  return (
    <div className="duration-field">
      <label htmlFor={id}>{label}</label>
      <div className={`input-wrap ${error ? "has-error" : ""}`}>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min="1"
          max="180"
          step="1"
          value={draft}
          onChange={handleChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : `${id}-hint`}
        />
        <span>min</span>
      </div>
      {error ? (
        <p className="field-message error-message" id={`${id}-error`} role="alert">{error}</p>
      ) : (
        <p className="field-message" id={`${id}-hint`}>Applied on reset</p>
      )}
    </div>
  );
}

export default function DurationSettings({
  focusDuration,
  breakDuration,
  onChange,
  soundEnabled,
  audioUnavailable,
  onSoundToggle,
}) {
  return (
    <section className="settings-section" aria-labelledby="settings-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">MAKE IT YOURS</p>
          <h2 id="settings-heading">Session length</h2>
        </div>
      </div>
      <div className="duration-fields">
        <DurationField
          id="focus-duration"
          label="Focus duration"
          value={focusDuration}
          onChange={(duration) => onChange("focus", duration)}
        />
        <DurationField
          id="break-duration"
          label="Break duration"
          value={breakDuration}
          onChange={(duration) => onChange("break", duration)}
        />
      </div>
      <div className="sound-setting">
        <div className="sound-copy">
          <p className="sound-title" id="sound-setting-label">Session-end sound</p>
          <p className="sound-description">
            {audioUnavailable
              ? "Audio is unavailable. Try enabling sound again."
              : "Play a soft chime when a session ends."}
          </p>
        </div>
        <button
          className={`sound-switch ${soundEnabled ? "is-on" : ""}`}
          type="button"
          role="switch"
          aria-labelledby="sound-setting-label"
          aria-checked={soundEnabled}
          onClick={onSoundToggle}
        >
          <span className="sound-switch-thumb" />
          <span className="sound-switch-state">{soundEnabled ? "On" : "Off"}</span>
        </button>
      </div>
    </section>
  );
}
