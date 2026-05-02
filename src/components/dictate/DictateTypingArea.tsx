import { useRef, useState, type KeyboardEvent } from 'react';
import './DictateTypingArea.css';
import {
  IconGauge,
  IconHighlight,
  IconHighlightOff,
  IconKeyboardHide,
  IconKeyboardShow,
} from '@tabler/icons-react';
import IconToggleButton from '@/components/buttons/IconToggleButton';

type DictateTypingAreaProps = {
  isVisible: boolean;
  showProgressDetails: boolean;
  showErrorHighlights: boolean;
  onToggleProgressDetails: () => void;
  onToggleErrorHighlights: () => void;
};

/**
 * Minimal typing surface for raw keyboard input before dictation rules are applied.
 */
function DictateTypingArea({
  isVisible,
  showProgressDetails,
  showErrorHighlights,
  onToggleProgressDetails,
  onToggleErrorHighlights,
}: DictateTypingAreaProps) {
  const [typedText, setTypedText] = useState('');
  const [blindTypingEnabled, setBlindTypingEnabled] = useState(false);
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
      <div className="dictate-typing__container">
        <div
          ref={frameRef}
          className="dictate-typing__text-frame"
          role="textbox"
          aria-label="Typing input surface"
          aria-multiline="false"
          tabIndex={0}
          onClick={focusFrame}
          onKeyDown={handleKeyDown}
        >
          <div
            className={`dictate-typing__raw-text ${blindTypingEnabled ? 'dictate-typing__raw-text--hidden' : ''}`}
            aria-label="Typed text preview"
          >
            {typedText}
          </div>
        </div>
        <p className="dictate-typing__repeat-hint">Repeat Shift+Backspace</p>
      </div>
      <div className="dictate-typing__toggles">
        <IconToggleButton
          isActive={blindTypingEnabled}
          activeLabel="Disable blind typing"
          inactiveLabel="Enable blind typing"
          activeIcon={IconKeyboardShow}
          inactiveIcon={IconKeyboardHide}
          onToggle={() => setBlindTypingEnabled((current) => !current)}
        />
        <IconToggleButton
          isActive={showProgressDetails}
          activeLabel="Hide progress details"
          inactiveLabel="Show progress details"
          activeIcon={IconGauge}
          inactiveIcon={IconGauge}
          onToggle={onToggleProgressDetails}
        />
        <IconToggleButton
          isActive={showErrorHighlights}
          activeLabel="Hide error highlights"
          inactiveLabel="Show error highlights"
          activeIcon={IconHighlight}
          inactiveIcon={IconHighlightOff}
          onToggle={onToggleErrorHighlights}
        />
      </div>
    </section>
  );
}

export default DictateTypingArea;
