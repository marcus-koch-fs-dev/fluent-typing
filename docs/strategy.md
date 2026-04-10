# Fluent Typing Strategy

## Product Goal
- Primary: hear spoken text and type it correctly.
- Secondary: show reference text and on-screen keyboard as optional assistance.
- Training intent: build muscle memory by reducing visual dependency and reinforcing audio-to-motor mapping.

## Scope Now vs Later
### Now (MVP)
- Paste text input.
- Local persistence (browser storage).
- Speech playback via browser API.
- High-speed typing capture (target: 120 WPM capable).
- Core feedback loop: listen -> type -> evaluate -> repeat.

### Later
- Database-backed text/session storage.
- Sync and multi-device features.
- Additional advanced training analytics.

## Architecture Principles (SOLID-Oriented)
- Keep domain/core independent from React and browser-specific APIs.
- Use contracts/interfaces for replaceable modules.
- Prefer composition over large shared state objects.

### Core Modules
- `SessionFlow`: lifecycle and mode transitions.
- `SpeechEngine`: speak/pause/resume/stop and speech events.
- `InputCapture`: keyboard event ingestion with timestamped keystrokes.
- `EvaluationEngine`: accuracy/completion/WPM/error classification.
- `TextRepository`: text source and persistence (local now, DB adapter later).
- `TrainingMode`: mode-specific rules and thresholds.

## Replaceable Interfaces
- `SpeechEngine`:
  - Initial adapter: Web Speech API.
  - Future adapter: remote TTS provider.
- `InputSource`:
  - Physical keyboard first-class.
  - On-screen keyboard as secondary input/visual aid.
- `ScoringStrategy`:
  - Accuracy-first.
  - Speed-first.
  - Muscle-memory focused strategy.
- `TextRepository`:
  - Local storage adapter now.
  - DB adapter later without core rewrite.

## State and Event Model
- Session state machine:
  - `idle -> preparing -> speaking -> typing -> evaluating -> completed`
- Event streams to define early:
  - Speech: `start`, `boundary`, `end`, `error`
  - Input: `keydown`, `beforeinput`, `input`, `keyup`
  - Session: `mode_started`, `attempt_submitted`, `attempt_scored`, `session_completed`

## Performance-Critical Requirements
- Capture keystrokes reliably at 120 WPM without dropped input.
- Avoid heavy per-keystroke React re-renders.
- Buffer input events and batch processing at short intervals (e.g. animation frame).
- Keep scoring and normalization deterministic and testable.

## Modes (Initial Proposal)
- `Dictation`:
  - Audio-first, no visible reference text during typing.
- `Assisted`:
  - Audio with optional visible text and keyboard hints.
- `Sprint`:
  - Time-boxed attempts with speed emphasis.

## Critical Path (Implementation Order)
1. Define interfaces/contracts for all replaceable modules.
2. Implement one vertical slice:
   - single mode (`Dictation`)
   - Web Speech adapter
   - physical keyboard capture
   - evaluation + basic feedback
   - local storage
3. Validate 120 WPM capture behavior and latency.
4. Add second mode (`Assisted`) to verify extensibility.
5. Add on-screen keyboard as assistive layer.
6. Introduce DB adapter after core contracts are stable.

## UI Tooling Decision (Current)
- Keep it simple for now:
  - no Storybook yet
  - no DaisyUI dependency for core phase
- Reason: current risk is core correctness/performance, not component-catalog scale.
- Revisit Storybook once reusable UI surface is large enough (multiple shared components and mode states).
