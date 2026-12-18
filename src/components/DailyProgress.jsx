export default function DailyProgress({ sessions, focusSeconds, streak }) {
  const focusMinutes = Math.floor(focusSeconds / 60);

  return (
    <section className="progress-section" aria-labelledby="progress-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SHOWING UP ADDS UP</p>
          <h2 id="progress-heading">Today, so far</h2>
        </div>
      </div>
      <div className="progress-metrics">
        <div className="metric">
          <span className="metric-icon sessions-icon" aria-hidden="true">✓</span>
          <div>
            <p className="metric-value">{sessions}</p>
            <p className="metric-label">Completed sessions</p>
          </div>
        </div>
        <div className="metric">
          <span className="metric-icon time-icon" aria-hidden="true">◷</span>
          <div>
            <p className="metric-value">{focusMinutes}<span className="metric-unit"> min</span></p>
            <p className="metric-label">Focus time today</p>
          </div>
        </div>
      </div>
      <div
        className="streak-summary"
        aria-label={`${streak} consecutive day${streak === 1 ? "" : "s"}`}
      >
        <svg className="streak-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.1 2.2c.4 3.1-.6 4.7-2.2 6.4-1.3 1.4-2.8 2.8-2.8 5.2a4.9 4.9 0 0 0 4.9 5 4.9 4.9 0 0 0 4.9-5.1c0-2.1-1.1-4-2.8-5.8.1 1.7-.5 2.7-1.5 3.5.2-3.8-.5-6.2-.5-9.2Zm-.1 10.1c1.3 1.3 2 2.3 2 3.5a2 2 0 1 1-4 0c0-1 .6-1.9 2-3.5Z" />
        </svg>
        <span className="streak-count">{streak}</span>
        <span className="streak-label">day streak</span>
      </div>
    </section>
  );
}
