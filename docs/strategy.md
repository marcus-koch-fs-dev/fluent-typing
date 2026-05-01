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

## Modes (Current Direction)

- `Dictation`:
  - Audio-first.
  - Text is spoken in chunks.
  - Session starts on `Enter` or first real keystroke in the typing field.
  - Typing stays continuous in one input field.
  - Playback advances chunk by chunk only after the typed input has reached the expected cumulative text for the current chunk.
  - Final evaluation still belongs to the end of the session, but chunk progress is gated during playback.
- `Motorik`:
  - Single letters, letter groups or short word groups.
  - Focus on finger memory, rhythm and repetition.
  - Independent from full-text dictation flow.
- `Mode 3`:
  - Intentionally open.
  - Architecture should allow a third mode without rewriting the dictation flow.

## Dictation Rules (Current)

- Chunking:
  - Hard boundaries at `.`, `!`, `?`, `:`
  - Soft boundary at `,` only when a segment grows too long
  - Long segments split again at roughly `5-6` words
  - Quotes are spoken normally but do not define chunk boundaries
- Start:
  - `Enter` in the typing field starts the session
  - First real keystroke can also start the session automatically
- Playback flow:
  - Chunks are for speech playback and typed-progress gating, not for independent live scoring
  - Each chunk is spoken in sequence
  - The next chunk starts only after the continuous typing field matches the expected cumulative text up to the current chunk
  - Typing continues in a single text field across the full session
- Evaluation:
  - No per-keystroke scoring during dictation mode
  - Chunk completion is used only to unlock the next playback step
  - Final evaluation still happens only after the full text has been dictated and typed

## Next Implementation Steps

1. Add a minimal mode structure with `Dictation` as the first concrete mode.
2. Implement dictation chunking as a separate function.
3. Implement dictation session start rules:
   - `Enter`
   - first keystroke
4. Play dictation chunks sequentially with chunk-to-chunk gating based on cumulative typed progress.
5. Keep user input separate from source text and reserve scoring for the end of the session while using chunk completion only for playback control.
6. Add `Motorik` on top of the same mode structure after dictation flow is stable.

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
