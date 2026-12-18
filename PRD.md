# FOCUS — Pomodoro Study App
## Product Requirements Document

**Program:** Ascent Labs Web Development Internship  
**Level:** Level 2 · **Task:** 3

## 1. Overview
FOCUS is a React study timer that structures study time into focus intervals and breaks. Users configure both durations, start/pause/reset the countdown, track completed focus sessions, and see their total focus time for the current local day.

The project demonstrates React components, props, `useState`, and `useEffect`.

## 2. Goals
- Configure focus and break durations.
- Start, pause, resume, and reset the timer.
- Track completed focus sessions.
- Display total completed focus time today.
- Build a responsive, accessible React application.

## 3. Scope

### Required by the available Task 3 brief
- React implementation.
- Configurable focus and break timers.
- Start, pause, and reset controls.
- Completed-session tracking.
- Daily total focus-time display.
- Use React components, props, `useState`, and `useEffect`.

### Recommended product behavior (implementation guidance)
- Sensible initial durations such as 25 minutes focus and 5 minutes break; both remain configurable. These defaults are suggestions, not stated task requirements.
- Clearly identify Focus and Break modes.
- Count a focus session only when its countdown reaches zero.
- Add the configured focus interval to daily focus time only on successful completion.
- Break completion does not affect focus statistics.
- Resetting or abandoning an unfinished focus interval does not count it.
- Prevent duplicate timer intervals and clean up effects.

### Out of scope unless separately requested
Authentication, cloud sync, social features, leaderboards, AI recommendations, task management, subscriptions, and unrelated analytics.

## 4. Target User
A student or individual who wants a simple work/break timer and a clear record of completed focus time.

## 5. Functional Requirements

### FR-01 — Configure focus duration
Users can set a valid positive focus duration. Changes must take effect predictably (recommended: on reset or the next interval, not by unexpectedly changing a running countdown).

### FR-02 — Configure break duration
Users can set a valid positive break duration. Apply changes predictably to a new or reset break interval.

### FR-03 — Start
Start begins the countdown. Repeated clicks must not create multiple intervals.

### FR-04 — Pause and resume
Pause stops the countdown while preserving remaining time. Start/Resume continues from that remaining time.

### FR-05 — Reset
Reset stops the timer and restores the configured duration for the active mode. An unfinished focus interval is not counted.

### FR-06 — Focus and Break modes
The current mode is clearly labeled. Switching modes stops the current timer and loads the selected mode's configured duration.

### FR-07 — Completed focus sessions
Increment the completed-session count exactly once when a focus interval reaches zero. Paused, reset, abandoned, or break intervals are not counted.

### FR-08 — Daily focus time
Display the total duration of completed focus intervals for the current local calendar day. Exclude breaks. Start a new daily total when the local date changes.

## 6. User Flow
1. Open FOCUS.
2. See the current mode and configured duration.
3. Optionally adjust focus and break durations.
4. Start the focus timer.
5. Pause, resume, or reset as needed.
6. On focus completion, update the session count and today's focus total once.
7. Switch to Break and run the break timer.
8. Break completion does not change focus statistics.
9. Repeat and review daily progress.

## 7. State and Data
Maintain state for:
- Current mode (`focus` or `break`).
- Configured focus and break durations.
- Remaining seconds.
- Running/paused status.
- Completed focus sessions today.
- Total focus seconds today.
- Local date associated with daily statistics.

Store durations internally in seconds. Derive the formatted timer display. Keep interval side effects in `useEffect` and clean them up on pause, reset, completion, dependency changes, and unmount.

Local storage persistence is optional; it is not explicitly required by the available brief. If implemented, persist the local date with daily statistics and reopen in a safe paused state.

## 8. Non-functional Requirements
- Responsive desktop, tablet, and mobile layouts.
- Accessible labels and keyboard-operable controls.
- Readable timer digits and sufficient contrast.
- No duplicate intervals or memory leaks.
- No console errors in normal use.
- Maintainable component structure and minimal dependencies.

## 9. Acceptance Criteria
- React app runs successfully.
- Focus and break durations can be configured.
- Start begins countdown; Pause freezes it; Resume continues it.
- Reset restores the active mode's configured duration.
- Focus completion increments sessions exactly once.
- Resetting or abandoning an unfinished focus interval does not count.
- Break completion does not affect focus statistics.
- Today's completed focus time is displayed accurately.
- Daily totals use the user's local calendar date.
- Timer intervals are not duplicated and are cleaned up.
- Components, props, `useState`, and `useEffect` are used appropriately.
- Interface works on mobile and desktop.

## 10. Edge Cases
Test invalid, empty, zero, negative, and non-numeric duration inputs; repeated Start; pause/resume; reset while running or paused; switching modes mid-session; timer completion; background tabs; midnight rollover; break completion; and component unmount during a running timer.

## 11. Submission Context
The retrieved Level 2 submission context specifies a live deployed link, public code repository, short reflection (what was built, what broke, what would change), and a brief code walkthrough. The walkthrough should cover components, props, state, effects, interval cleanup, completion handling, and daily statistics.
