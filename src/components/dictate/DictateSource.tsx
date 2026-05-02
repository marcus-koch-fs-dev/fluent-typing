import './DictateSource.css';
import { IconEye, IconEyeOff } from '@tabler/icons-react';
import IconToggleButton from '@/components/buttons/IconToggleButton';

type DictateSourceProps = {
  isVisible: boolean;
  onToggleVisibility: () => void;
};

const PLACEHOLDER_SENTENCE =
  'The clearest ideas arrive when your hands can keep up with your hearing.';

function DictateSource({ isVisible, onToggleVisibility }: DictateSourceProps) {
  return (
    <section className="dictate-source" aria-label="Dictate source">
      <div className="dictate-source__row">
        <div
          className={`dictate-source__line ${isVisible ? '' : 'dictate-source__line--hidden'}`}
        >
          <p className="dictate-source__text">{PLACEHOLDER_SENTENCE}</p>
        </div>
        <IconToggleButton
          isActive={isVisible}
          activeLabel="Hide current text"
          inactiveLabel="Show current text"
          activeIcon={IconEyeOff}
          inactiveIcon={IconEye}
          onToggle={onToggleVisibility}
        />
      </div>
    </section>
  );
}

export default DictateSource;
