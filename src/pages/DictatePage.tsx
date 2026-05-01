import { useState } from 'react';

const PLACEHOLDER_SENTENCE =
  'The clearest ideas arrive when your hands can keep up with your hearing.';

const PLACEHOLDER_TYPING =
  'Hit Enter to start\n\nThis area is a UI placeholder for the future dictate experience.';

export function DictatePage() {
  const [showCurrentDictateSentence, setShowCurrentDictateSentence] = useState(true);
  const [showCurrentProgress, setShowCurrentProgress] = useState(true);
  const [showTypingFailures, setShowTypingFailures] = useState(true);
  const [showTypingArea, setShowTypingArea] = useState(true);

  return (
    <section className="dictate-workspace" aria-label="Dictate workspace">
      <div className="dictate-surface">
        <div className="dictate-surface__frame">
          {showCurrentDictateSentence ? (
            <section className="dictate-source" aria-label="Current sentence panel">
              <div className="dictate-source__header">
                <div>
                  <p className="dictate-kicker">Current sentence</p>
                  <p className="dictate-source__text">{PLACEHOLDER_SENTENCE}</p>
                </div>
                <button
                  type="button"
                  className="utility-button utility-button--compact"
                  onClick={() => setShowCurrentDictateSentence(false)}
                >
                  Hide
                </button>
              </div>
            </section>
          ) : (
            <section
              className="dictate-source dictate-source--collapsed"
              aria-label="Sentence hidden"
            >
              <div className="dictate-source__header">
                <div>
                  <p className="dictate-kicker">Current sentence</p>
                  <p className="dictate-inline-note">Sentence panel hidden</p>
                </div>
                <button
                  type="button"
                  className="utility-button utility-button--compact"
                  onClick={() => setShowCurrentDictateSentence(true)}
                >
                  Show
                </button>
              </div>
            </section>
          )}

          <div className="dictate-main-grid">
            <section className="dictate-stage" aria-label="Typing area panel">
              {showCurrentProgress ? (
                <div className="dictate-progress" aria-label="Progress summary">
                  <span>WPM --</span>
                  <span>Acc --</span>
                  <span>Chunk --</span>
                </div>
              ) : (
                <div
                  className="dictate-progress dictate-progress--muted"
                  aria-label="Progress summary hidden"
                >
                  <span>Progress hidden</span>
                </div>
              )}

              {showTypingArea ? (
                <div className="dictate-typing-shell">
                  <textarea
                    className="dictate-typing-area"
                    value={PLACEHOLDER_TYPING}
                    readOnly
                    spellCheck={false}
                    aria-label="Typing area"
                  />
                </div>
              ) : (
                <div className="dictate-typing-shell dictate-typing-shell--hidden">
                  <p className="dictate-inline-note">Typing area hidden</p>
                </div>
              )}
            </section>

            <aside className="dictate-rail" aria-label="Dictate display toggles">
              <button
                type="button"
                className={`utility-button dictate-rail__button ${showCurrentProgress ? 'is-active' : ''}`}
                onClick={() => setShowCurrentProgress((current) => !current)}
              >
                Stats
              </button>
              <button
                type="button"
                className={`utility-button dictate-rail__button ${showTypingFailures ? 'is-active' : ''}`}
                onClick={() => setShowTypingFailures((current) => !current)}
              >
                Failure
              </button>
              <button
                type="button"
                className={`utility-button dictate-rail__button ${showTypingArea ? 'is-active' : ''}`}
                onClick={() => setShowTypingArea((current) => !current)}
              >
                Typing Area
              </button>
            </aside>
          </div>

          <div className="dictate-footer-row">
            <div>
              <p className="dictate-mode-line">Mode - Dictate</p>
              <p className="dictate-inline-note">learnModes</p>
            </div>
            <p className="dictate-repeat-hint">Repeat Shift+Backspace</p>
          </div>

          {showTypingFailures ? (
            <section className="dictate-failures" aria-label="Typing failures panel">
              <p className="dictate-kicker">Typing failures</p>
              <div className="dictate-failure-chips">
                <span className="dictate-failure-chip">Spacing</span>
                <span className="dictate-failure-chip">Timing</span>
                <span className="dictate-failure-chip">Chunk sync</span>
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </section>
  );
}
