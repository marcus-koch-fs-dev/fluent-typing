import { useRef, useState, type KeyboardEvent } from 'react';
import './DictateTypingArea.css';
import {
  IconGauge,
  IconHighlight,
  IconHighlightOff,
  IconKeyboardHide,
  IconKeyboardShow,
  IconRotateClockwise2,
} from '@tabler/icons-react';
import IconActionButton from '@/components/buttons/IconActionButton';
import IconToggleButton from '@/components/buttons/IconToggleButton';
import DictateTypingTextFrame from './DictateTypingTextFrame';

type DictateTypingAreaProps = {
  isVisible: boolean;
  showProgressDetails: boolean;
  showErrorHighlights: boolean;
  onToggleProgressDetails: () => void;
  onToggleErrorHighlights: () => void;
};

const REFERENCE_TEXT = `The clearest ideas arrive when your hands can keep up with your hearing.`;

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
  const [typedTextHidden, setTypedTextHidden] = useState(false);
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

  function handleRestartClick() {
    setTypedText('');
  }

  return (
    <section
      className={`dictate-typing ${isVisible ? '' : 'is-hidden'}`}
      aria-label="Dictate typing area"
    >
      <div className="dictate-typing__container">
        <DictateTypingTextFrame
          frameRef={frameRef}
          typedText={typedText}
          typedTextHidden={typedTextHidden}
          showErrorHighlights={showErrorHighlights}
          referenceText={REFERENCE_TEXT}
          onFocusFrame={focusFrame}
          onKeyDown={handleKeyDown}
        />
        <p className="dictate-typing__repeat-hint">Repeat Shift+Backspace</p>
      </div>
      <div className="dictate-typing__controls" aria-label="Typing controls">
        <IconActionButton
          label="Restart session"
          icon={IconRotateClockwise2}
          onClick={handleRestartClick}
        />
        <div className="dictate-typing__controls-divider" aria-hidden="true" />
        <div className="dictate-typing__toggles">
          <IconToggleButton
            isActive={!typedTextHidden}
            activeLabel="Typed text visible"
            inactiveLabel="Typed text hidden"
            activeIcon={IconKeyboardShow}
            inactiveIcon={IconKeyboardHide}
            onToggle={() => setTypedTextHidden((current) => !current)}
          />
          <IconToggleButton
            isActive={showProgressDetails}
            activeLabel="Progress details visible"
            inactiveLabel="Progress details hidden"
            activeIcon={IconGauge}
            inactiveIcon={IconGauge}
            onToggle={onToggleProgressDetails}
          />
          <IconToggleButton
            isActive={showErrorHighlights}
            activeLabel="Error highlights visible"
            inactiveLabel="Error highlights hidden"
            activeIcon={IconHighlight}
            inactiveIcon={IconHighlightOff}
            onToggle={onToggleErrorHighlights}
          />
        </div>
      </div>
    </section>
  );
}

export default DictateTypingArea;
