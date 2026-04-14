import type { CSSProperties, FormEvent, KeyboardEvent } from 'react'
import { getTextareaFontStack, type TextAppearanceSettings } from '@lib/appSettings'

type TextAreasProps = {
  text: string
  onTextChange: (value: string) => void
  typedText: string
  onTypedTextChange: (value: string) => void
  onTypingKeyDown: (event: KeyboardEvent<HTMLTextAreaElement>) => void
  onTypingBeforeInput: (event: FormEvent<HTMLTextAreaElement>) => void
  onTypingInput: (event: FormEvent<HTMLTextAreaElement>) => void
  onTypingKeyUp: (event: KeyboardEvent<HTMLTextAreaElement>) => void
  showSourceText: boolean
  onToggleSourceText: () => void
  sessionActive: boolean
  textAppearance: TextAppearanceSettings
  metrics: {
    wpm: number | null
    errorCount: number | null
    flowLabel: string
    currentChunk: string | null
    error: string | null
  }
}

export function TextAreas({
  text,
  onTextChange,
  typedText,
  onTypedTextChange,
  onTypingKeyDown,
  onTypingBeforeInput,
  onTypingInput,
  onTypingKeyUp,
  showSourceText,
  onToggleSourceText,
  sessionActive,
  textAppearance,
  metrics,
}: TextAreasProps) {
  const sourceTextStyle: CSSProperties = {
    fontFamily: getTextareaFontStack(textAppearance.sourceFontFamily),
    fontSize: `${textAppearance.sourceFontSize}rem`,
  }
  const typingTextStyle: CSSProperties = {
    fontFamily: getTextareaFontStack(textAppearance.typingFontFamily),
    fontSize: `${textAppearance.typingFontSize}rem`,
  }

  return (
    <div className="training-stack">
      {showSourceText ? (
        <section className="secondary-panel">
          <div className="panel-body panel-body-compact">
            <div className="section-header">
              <div>
                <p className="panel-title">Reference</p>
                <h2 className="panel-heading">Source text</h2>
              </div>
              <button
                type="button"
                className="utility-button utility-button-subtle"
                onClick={onToggleSourceText}
              >
                Hide
              </button>
            </div>

            <textarea
              id="dictation-text"
              className="source-textarea text-surface"
              style={sourceTextStyle}
              value={text}
              onChange={(event) => onTextChange(event.target.value)}
              placeholder="Paste your training text here..."
              spellCheck={false}
              disabled={sessionActive}
            />
          </div>
        </section>
      ) : (
        <section className="secondary-panel secondary-panel-collapsed">
          <div className="panel-body panel-body-compact py-4">
            <div className="section-header">
              <div>
                <p className="panel-title">Reference</p>
                <h2 className="panel-heading">Source text hidden</h2>
              </div>
              <button
                type="button"
                className="utility-button"
                onClick={onToggleSourceText}
              >
                Show
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="focus-panel">
        <div className="panel-body gap-5">
          <div className="section-header">
            <div>
              <p className="panel-title">Practice</p>
              <h2 className="focus-heading">Typing area</h2>
            </div>
            <div className="status-pill">
              {sessionActive ? 'Locked source' : 'Ready'}
            </div>
          </div>

          <textarea
            id="typed-text"
            className="typing-textarea text-surface text-surface-primary"
            style={typingTextStyle}
            value={typedText}
            onChange={(event) => onTypedTextChange(event.target.value)}
            onKeyDown={onTypingKeyDown}
            onBeforeInput={onTypingBeforeInput}
            onInput={onTypingInput}
            onKeyUp={onTypingKeyUp}
            placeholder="Type what you hear..."
            spellCheck={false}
          />

          <div className="typing-meta">
            <div className="typing-meta__row">
              <span className="meta-chip">
                WPM
                <strong>{metrics.wpm ?? '—'}</strong>
              </span>
              <span className="meta-chip">
                Errors
                <strong>{metrics.errorCount ?? '—'}</strong>
              </span>
              <span className="meta-chip meta-chip-flow">
                Flow
                <strong>{metrics.flowLabel}</strong>
              </span>
              <span className="meta-shortcut">
                Repeat
                {' '}
                <kbd className="shortcut-key">Shift</kbd>
                {' + '}
                <kbd className="shortcut-key">Backspace</kbd>
              </span>
            </div>

            {metrics.currentChunk ? (
              <p className="chunk-inline">
                {metrics.currentChunk}
              </p>
            ) : null}

            {metrics.error ? (
              <p className="inline-error" role="alert">
                {metrics.error}
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  )
}
