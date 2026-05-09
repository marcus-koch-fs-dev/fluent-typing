import React from 'react';
import './overlay.css';

type OverlayProps = {
  eyebrow: string;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  panelClassName?: string;
};

export function Overlay({ eyebrow, title, onClose, children, panelClassName }: OverlayProps) {
  return (
    <div className="overlay" role="presentation" onClick={onClose}>
      <section
        className={`overlay__panel ${panelClassName ?? ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="overlay-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="overlay__header">
          <div>
            <p className="overlay__eyebrow">{eyebrow}</p>
            <h2 id="overlay-title" className="overlay__title">
              {title}
            </h2>
          </div>
          <button
            type="button"
            className="utility-button utility-button--compact"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
