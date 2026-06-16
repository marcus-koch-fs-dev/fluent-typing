import { useContext, useState } from 'react';
import './DictatePage.css';
import { DictateSettingsContext } from '@/context/DictateSettingsContext';
import { useSourceTextContext } from '@/context/sourceTextContext/SourceTextContext';
import DictateSource from '@/components/dictate/DictateSource';
import DictateTypingArea from '@/components/dictate/DictateTypingArea';
import DictateProgressDetails from '@/components/dictate/DictateProgressDetails';
import { dictateFontFamilies } from '@/themes/dictateSettings';

export function DictatePage() {
  const [showCurrentProgress, setShowCurrentProgress] = useState(true);
  const [showSourceContent, setShowSourceContent] = useState(true);
  const [showTypingArea, setShowTypingArea] = useState(true);
  const [showErrorHighlights, setShowErrorHighlights] = useState(true);
  const { settings } = useContext(DictateSettingsContext)!;
  const { previewText } = useSourceTextContext();

  return (
    <section
      className="dictate-page"
      aria-label="Dictate workspace"
      style={
        {
          '--dictate-font-size': `${settings.fontSize}px`,
          '--dictate-line-height': `${settings.lineHeight}`,
          '--dictate-letter-spacing': `${settings.letterSpacing}px`,
          '--dictate-font-family': dictateFontFamilies[settings.fontFamily].cssValue,
        } as React.CSSProperties
      }
    >
      <div className="dictate-page__slot dictate-page__slot--progress">
        <DictateProgressDetails isVisible={showCurrentProgress} />
      </div>
      <div className="dictate-page__slot dictate-page__slot--source">
        <DictateSource
          isVisible={showSourceContent}
          sourceText={previewText}
          onToggleVisibility={() => setShowSourceContent((current) => !current)}
        />
      </div>
      <div className="dictate-page__slot dictate-page__slot--typing">
        <DictateTypingArea
          isVisible={showTypingArea}
          referenceText={previewText}
          showProgressDetails={showCurrentProgress}
          showErrorHighlights={showErrorHighlights}
          onToggleProgressDetails={() => setShowCurrentProgress((current) => !current)}
          onToggleErrorHighlights={() => setShowErrorHighlights((current) => !current)}
        />
      </div>
    </section>
  );
}
