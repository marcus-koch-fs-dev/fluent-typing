import type { KeyboardEvent } from 'react'

type TextAreasProps = {
  text: string
  onTextChange: (value: string) => void
  typedText: string
  onTypedTextChange: (value: string) => void
  onTypingKeyDown: (event: KeyboardEvent<HTMLTextAreaElement>) => void
}

export function TextAreas({
  text,
  onTextChange,
  typedText,
  onTypedTextChange,
  onTypingKeyDown,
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
        placeholder="Press Enter or start typing to begin dictation..."
        spellCheck={false}
      />
    </>
  )
}
