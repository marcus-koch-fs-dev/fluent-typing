import { useState } from 'react';
import './DictatePage.css';
import DictateSource from '@/components/dictate/DictateSource';
import DictateTypingArea from '@/components/dictate/DictateTypingArea';
import DictateProgressDetails from '@/components/dictate/DictateProgressDetails';

export function DictatePage() {
  const [showCurrentProgress, setShowCurrentProgress] = useState(true);
  const [showSourceContent, setShowSourceContent] = useState(true);
  const [showTypingArea, setShowTypingArea] = useState(true);
  const [showErrorHighlights, setShowErrorHighlights] = useState(true);

  return (
    <section className="dictate-page" aria-label="Dictate workspace">
      <div className="dictate-page__slot dictate-page__slot--progress">
        <DictateProgressDetails isVisible={showCurrentProgress} />
      </div>
      <div className="dictate-page__slot dictate-page__slot--source">
        <DictateSource
          isVisible={showSourceContent}
          onToggleVisibility={() => setShowSourceContent((current) => !current)}
        />
      </div>
      <div className="dictate-page__slot dictate-page__slot--typing">
        <DictateTypingArea
          isVisible={showTypingArea}
          showProgressDetails={showCurrentProgress}
          showErrorHighlights={showErrorHighlights}
          onToggleProgressDetails={() => setShowCurrentProgress((current) => !current)}
          onToggleErrorHighlights={() => setShowErrorHighlights((current) => !current)}
        />
      </div>
    </section>
  );
}
