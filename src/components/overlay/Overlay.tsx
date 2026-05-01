import './overlay.css';

type OverlayProps = {
  showStatsOverlay: boolean;
  onClose: () => void;
};

export function Overlay({ showStatsOverlay, onClose }: OverlayProps) {
  if (!showStatsOverlay) {
    return null;
  }

  return (
    <div className="overlay" role="presentation" onClick={onClose}>
      <section
        className="overlay__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="overlay-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="overlay__header">
          <div>
            <p className="overlay__eyebrow">Overlay - Stats</p>
            <h2 id="overlay-title" className="overlay__title">Stats will live here later</h2>
          </div>
          <button
            type="button"
            className="utility-button utility-button--compact"
            onClick={onClose}
          >
            Close
          </button>
        </div>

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
      </section>
    </div>
  );
}
