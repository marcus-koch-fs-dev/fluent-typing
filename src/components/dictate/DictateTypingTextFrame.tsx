import type { KeyboardEvent, RefObject } from 'react';
import './DictateTypingTextFrame.css';
import { compareTypedText } from '@/lib/dictate/compareTypedText';

const EMPTY_STATE_HINT = 'Click into the field and press Enter to start';
const DEFAULT_PREVIEW_TEXT =
  'A quiet preview helps you tune size, spacing, and rhythm before the session begins.';

type DictateTypingTextFrameProps = {
  frameRef?: RefObject<HTMLDivElement | null>;
  typedText?: string;
  typedTextHidden?: boolean;
  showErrorHighlights?: boolean;
  referenceText?: string;
  onFocusFrame?: () => void;
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
  previewText?: string;
  isInteractive?: boolean;
  ariaLabel?: string;
};

function DictateTypingTextFrame({
  frameRef,
  typedText = '',
  typedTextHidden = false,
  showErrorHighlights = true,
  referenceText = '',
  onFocusFrame,
  onKeyDown,
  previewText,
  isInteractive = true,
  ariaLabel = 'Typing input surface',
}: DictateTypingTextFrameProps) {
  const isPreview = typeof previewText === 'string';
  const characterComparisons = isPreview ? [] : compareTypedText(typedText, referenceText);
  const showCursor = !isPreview && !typedTextHidden;

  return (
    <div
      ref={frameRef}
      className={`dictate-typing__text-frame ${isPreview ? 'dictate-typing__text-frame--preview' : ''}`}
      role={isInteractive ? 'textbox' : undefined}
      aria-label={ariaLabel}
      aria-multiline={isInteractive ? 'false' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={isInteractive ? onFocusFrame : undefined}
      onKeyDown={isInteractive ? onKeyDown : undefined}
    >
      <div
        className={`dictate-typing__raw-text ${typedTextHidden ? 'dictate-typing__raw-text--hidden' : ''}`}
        aria-label="Typed text preview"
      >
        {isPreview ? (
          <p className="dictate-typing__preview-copy">{previewText ?? DEFAULT_PREVIEW_TEXT}</p>
        ) : null}
        {!isPreview && typedText.length === 0 ? (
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
