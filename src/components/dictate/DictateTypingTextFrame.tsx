import type { KeyboardEvent, RefObject } from 'react';
import './DictateTypingTextFrame.css';
import { compareTypedText } from '@/lib/dictate/compareTypedText';

const EMPTY_STATE_HINT = 'Click into the field and press Enter to start';

type DictateTypingTextFrameProps = {
  frameRef: RefObject<HTMLDivElement | null>;
  typedText: string;
  typedTextHidden: boolean;
  showErrorHighlights: boolean;
  referenceText: string;
  onFocusFrame: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
};

function DictateTypingTextFrame({
  frameRef,
  typedText,
  typedTextHidden,
  showErrorHighlights,
  referenceText,
  onFocusFrame,
  onKeyDown,
}: DictateTypingTextFrameProps) {
  const characterComparisons = compareTypedText(typedText, referenceText);
  const showCursor = !typedTextHidden;

  return (
    <div
      ref={frameRef}
      className="dictate-typing__text-frame"
      role="textbox"
      aria-label="Typing input surface"
      aria-multiline="false"
      tabIndex={0}
      onClick={onFocusFrame}
      onKeyDown={onKeyDown}
    >
      <div
        className={`dictate-typing__raw-text ${typedTextHidden ? 'dictate-typing__raw-text--hidden' : ''}`}
        aria-label="Typed text preview"
      >
        {typedText.length === 0 ? (
          <span className="dictate-typing__placeholder">{EMPTY_STATE_HINT}</span>
        ) : null}
        {characterComparisons.map((comparison, index) => {
          const useNeutralErrorStyle =
            !showErrorHighlights &&
            (comparison.state === 'wrong' || comparison.state === 'case-mismatch');
          const characterClassName = useNeutralErrorStyle
            ? 'dictate-typing__glyph dictate-typing__glyph--wrong-hidden'
            : `dictate-typing__glyph dictate-typing__glyph--${comparison.state}`;

          return (
            <span key={`${index}-${comparison.char}`} className={characterClassName}>
              {comparison.char}
            </span>
          );
        })}
        {showCursor ? (
          <span
            className="dictate-typing__cursor dictate-typing__cursor--pipe"
            aria-hidden="true"
          />
        ) : null}
      </div>
    </div>
  );
}

export default DictateTypingTextFrame;
