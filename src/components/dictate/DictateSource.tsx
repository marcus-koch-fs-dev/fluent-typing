import './DictateSource.css';
import { IconEye, IconEyeOff } from '@tabler/icons-react';

type DictateSourceProps = {
  isVisible: boolean;
  onToggleVisibility: () => void;
};

const PLACEHOLDER_SENTENCE =
  'The clearest ideas arrive when your hands can keep up with your hearing.';

function DictateSource({ isVisible, onToggleVisibility }: DictateSourceProps) {
  const toggleLabel = isVisible ? 'Hide current text' : 'Show current text';

  return (
    <section className="dictate-source" aria-label="Dictate source">
      <div className="dictate-source__meta">
        <p className="dictate-source__caption">Current text</p>
        <button
          type="button"
          className="dictate-source__toggle utility-button utility-button--compact"
          onClick={onToggleVisibility}
          aria-pressed={isVisible}
          aria-label={toggleLabel}
          title={toggleLabel}
        >
          {isVisible ? (
            <IconEyeOff className="dictate-source__toggle-icon" aria-hidden="true" size={20} />
          ) : (
            <IconEye className="dictate-source__toggle-icon" aria-hidden="true" size={20} />
          )}
        </button>
      </div>
      <div
        className={`dictate-source__line ${isVisible ? '' : 'dictate-source__line--hidden'}`}
      >
        <p className="dictate-source__text">{PLACEHOLDER_SENTENCE}</p>
      </div>
    </section>
  );
}

export default DictateSource;
