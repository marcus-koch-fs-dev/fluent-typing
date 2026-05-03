import type { KeyboardEvent, RefObject } from 'react';
import './DictateTypingTextFrame.css';
import { compareTypedText } from '@/lib/dictate/compareTypedText';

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
      </div>
    </div>
  );
}

export default DictateTypingTextFrame;
