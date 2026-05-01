import { NavLink } from 'react-router-dom';
import { trainingModes } from '@lib/modes';
import { Overlay } from './Overlay';

type ModeOverlayContentProps = {
  onClose: () => void;
};

export function ModeOverlayContent({ onClose }: ModeOverlayContentProps) {
  return (
    <Overlay eyebrow="Overlay - Mode" title="Choose your mode" onClose={onClose}>
      <div className="overlay__content">
        <div className="overlay__list">
          {trainingModes.map((mode) => (
            <NavLink
              key={mode.id}
              to={`/${mode.id}`}
              className={({ isActive }) => `overlay__card ${isActive ? 'overlay__card--active' : ''}`}
              onClick={onClose}
            >
              <strong>{mode.label}</strong>
              <span>{mode.description}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </Overlay>
  );
}
