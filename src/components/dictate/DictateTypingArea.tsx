type DictateTypingAreaProps = {
  isVisible: boolean;
};

const PLACEHOLDER_TYPING =
  'Hit Enter to start\n\nThis area is a UI placeholder for the future dictate experience.';

function DictateTypingArea({ isVisible }: DictateTypingAreaProps) {
  return (
    <section
      className={`dictate-typing ${isVisible ? '' : 'is-hidden'}`}
      aria-label="Dictate typing area"
    >
      <label className="dictate-typing__label">Typing area</label>
      <div className="dictate-typing__frame">
        <p className="dictate-typing__text">{PLACEHOLDER_TYPING}</p>
        <p className="dictate-typing__repeat-hint">Repeat Shift+Backspace</p>
      </div>
    </section>
  );
}

export default DictateTypingArea;
