import { Overlay } from './Overlay';
import './statsOverlayContent.css'

type StatsOverlayContentProps = {
  onClose: () => void;
};

export function StatsOverlayContent({ onClose }: StatsOverlayContentProps) {
  return (
    <Overlay eyebrow="Overlay - Stats" title="Stats will live here later" onClose={onClose}>
      <div className="overlay__content">
        <div className="overlay__stats-grid">
          <article className="overlay__metric">
            <span>Runs</span>
            <strong>--</strong>
          </article>
          <article className="overlay__metric">
            <span>Accuracy</span>
            <strong>--</strong>
          </article>
          <article className="overlay__metric">
            <span>WPM</span>
            <strong>--</strong>
          </article>
        </div>
        <p className="overlay__copy">
          This overlay is a visual placeholder while the repaired UI settles into place.
        </p>
      </div>
    </Overlay>
  );
}
