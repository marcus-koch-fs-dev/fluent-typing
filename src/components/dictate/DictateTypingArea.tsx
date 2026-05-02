import { useRef, useState, type KeyboardEvent } from 'react';
import './DictateTypingArea.css';

type DictateTypingAreaProps = {
  isVisible: boolean;
};

/**
 * Minimal typing surface for raw keyboard input before dictation rules are applied.
 */
function DictateTypingArea({ isVisible }: DictateTypingAreaProps) {
  const [typedText, setTypedText] = useState('');
  const frameRef = useRef<HTMLDivElement | null>(null);

  /** Moves keyboard focus into the custom typing surface after a mouse click. */
  function focusFrame() {
    frameRef.current?.focus();
  }

  /** Captures raw character input and backspace for the local typed text state. */
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Backspace') {
      event.preventDefault();
      setTypedText((current) => current.slice(0, -1));
      return;
    }

    if (event.key.length !== 1) {
      return;
    }

    event.preventDefault();
    setTypedText((current) => `${current}${event.key}`);
  }

  return (
    <section
      className={`dictate-typing ${isVisible ? '' : 'is-hidden'}`}
      aria-label="Dictate typing area"
    >
      <label className="dictate-typing__label">Typing area</label>
      <div
        ref={frameRef}
        className="dictate-typing__frame"
        role="textbox"
        aria-label="Typing input surface"
        aria-multiline="false"
        tabIndex={0}
        onClick={focusFrame}
        onKeyDown={handleKeyDown}
      >
        <div className="dictate-typing__raw-text" aria-label="Typed text preview">
          {typedText}
        </div>
      </div>
      <p className="dictate-typing__repeat-hint">Repeat Shift+Backspace</p>
    </section>
  );
}

export default DictateTypingArea;
