type DictateDisplayTogglesProps = {
  showSourceContent: boolean;
  showCurrentProgress: boolean;
  showTypingFailures: boolean;
  showTypingArea: boolean;
  onToggleSourceContent: () => void;
  onToggleCurrentProgress: () => void;
  onToggleTypingFailures: () => void;
  onToggleTypingArea: () => void;
};

function DictateDisplayToggles({
  showSourceContent,
  showCurrentProgress,
  showTypingFailures,
  showTypingArea,
  onToggleSourceContent,
  onToggleCurrentProgress,
  onToggleTypingFailures,
  onToggleTypingArea,
}: DictateDisplayTogglesProps) {
  return (
    <aside className="dictate-toggles" aria-label="Dictate display toggles">
      <button
        type="button"
        className={`utility-button dictate-toggles__button ${showSourceContent ? 'is-active' : ''}`}
        onClick={onToggleSourceContent}
      >
        Source
      </button>
      <button
        type="button"
        className={`utility-button dictate-toggles__button ${showCurrentProgress ? 'is-active' : ''}`}
        onClick={onToggleCurrentProgress}
      >
        Stats
      </button>
      <button
        type="button"
        className={`utility-button dictate-toggles__button ${showTypingFailures ? 'is-active' : ''}`}
        onClick={onToggleTypingFailures}
      >
        Failures
      </button>
      <button
        type="button"
        className={`utility-button dictate-toggles__button ${showTypingArea ? 'is-active' : ''}`}
        onClick={onToggleTypingArea}
      >
        Typing Area
      </button>
    </aside>
  );
}

export default DictateDisplayToggles;
