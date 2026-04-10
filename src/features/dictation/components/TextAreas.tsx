import type { KeyboardEvent } from 'react'

type TextAreasProps = {
  text: string
  onTextChange: (value: string) => void
  typedText: string
  onTypedTextChange: (value: string) => void
  onTypingKeyDown: (event: KeyboardEvent<HTMLTextAreaElement>) => void
  sessionActive: boolean
}

export function TextAreas({
  text,
  onTextChange,
  typedText,
  onTypedTextChange,
  onTypingKeyDown,
  sessionActive,
}: TextAreasProps) {
  return (
    <>
      <label htmlFor="dictation-text" className="label">
        Source text
      </label>
      <textarea
        id="dictation-text"
        className="text-input"
        value={text}
        onChange={(event) => onTextChange(event.target.value)}
        placeholder="Paste your training text here..."
        spellCheck={false}
        disabled={sessionActive}
      />

      <label htmlFor="typed-text" className="label">
        Typing area
      </label>
      <textarea
        id="typed-text"
        className="text-input typing-area"
        value={typedText}
        onChange={(event) => onTypedTextChange(event.target.value)}
        onKeyDown={onTypingKeyDown}
        placeholder="Focus here, then press Enter to start the dictation session..."
        spellCheck={false}
      />
    </>
  )
}
