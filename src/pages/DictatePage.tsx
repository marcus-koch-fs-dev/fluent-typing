import { useState } from 'react';
import './DictatePage.css';
import DictateSource from '@/components/dictate/DictateSource';
import DictateTypingArea from '@/components/dictate/DictateTypingArea';
import DictateDisplayToggles from '@/components/dictate/DictateDisplayToggles';

export function DictatePage() {
  const [showCurrentProgress, setShowCurrentProgress] = useState(true);
  const [showTypingFailures, setShowTypingFailures] = useState(true);
  const [showSourceContent, setShowSourceContent] = useState(true);
  const [showTypingArea, setShowTypingArea] = useState(true);

  return (
    <section className="dictate-page" aria-label="Dictate workspace">
      <DictateSource
        isVisible={showSourceContent}
        onToggleVisibility={() => setShowSourceContent((current) => !current)}
      />
      <div
        className={`dictate-page__progress ${showCurrentProgress ? '' : 'is-hidden'}`}
        aria-label="Progress summary"
      >
        <span>WPM --</span>
        <span>Acc --</span>
        <span>Chunk --</span>
      </div>
      <DictateTypingArea isVisible={showTypingArea} />
      <DictateDisplayToggles
        showSourceContent={showSourceContent}
        showCurrentProgress={showCurrentProgress}
        showTypingFailures={showTypingFailures}
        showTypingArea={showTypingArea}
        onToggleSourceContent={() => setShowSourceContent((current) => !current)}
        onToggleCurrentProgress={() => setShowCurrentProgress((current) => !current)}
        onToggleTypingFailures={() => setShowTypingFailures((current) => !current)}
        onToggleTypingArea={() => setShowTypingArea((current) => !current)}
      />
      <div className="dictate-page__footer">
        <div>
          <p className="dictate-mode-line">Mode - Dictate</p>
          <p className="dictate-inline-note">learnModes</p>
        </div>
      </div>
      <div
        className={`dictate-page__failures ${showTypingFailures ? '' : 'is-hidden'}`}
      >
        <span className="dictate-page__failure-chip">Spacing</span>
        <span className="dictate-page__failure-chip">Timing</span>
        <span className="dictate-page__failure-chip">Chunk sync</span>
      </div>
    </section>
  );
}
