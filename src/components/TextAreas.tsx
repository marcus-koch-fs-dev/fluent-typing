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
        <section className="glass-panel card border border-base-300 shadow-xl">
          <div className="card-body gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="panel-title">Reference</p>
                <h2 className="card-title text-xl">Source text</h2>
                <p className="text-sm text-base-content/70">
                  Paste or edit the dictation prompt before you start.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-xs text-base-content/70"
                onClick={onToggleSourceText}
              >
                Hide
              </button>
            </div>

            <textarea
              id="dictation-text"
              className="source-textarea textarea textarea-bordered w-full bg-base-100/80 text-base leading-7 shadow-inner"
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
        <section className="glass-panel card border border-dashed border-base-300 shadow-sm">
          <div className="card-body gap-2 py-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="panel-title">Reference</p>
                <p className="text-sm text-base-content/70">
                  Source text is hidden for a cleaner dictation run.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-xs"
                onClick={onToggleSourceText}
              >
                Show
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="glass-panel card border border-primary/20 shadow-2xl">
        <div className="card-body gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="panel-title">Practice</p>
              <h2 className="card-title text-xl">Typing area</h2>
              <p className="text-sm text-base-content/70">
                Focus here, then press Enter to start the dictation session.
              </p>
            </div>
            <div className="badge badge-primary badge-outline">
              {sessionActive ? 'Locked source' : 'Ready'}
            </div>
          </div>

          <textarea
            id="typed-text"
            className="typing-textarea textarea textarea-bordered w-full bg-base-100/90 font-medium shadow-inner"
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
        </div>
      </section>
    </div>
  )
}
