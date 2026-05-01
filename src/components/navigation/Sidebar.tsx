import { NavLink } from 'react-router-dom';
import { trainingModes } from '@lib/modes';
import './sidebar.css';

type SidebarProps = {
  showStatsOverlay: boolean;
  onStatsClick: () => void;
};

export function Sidebar({ showStatsOverlay, onStatsClick }: SidebarProps) {
  return (
    <aside className="sidebar">
      <nav className="sidebar__nav" aria-label="Primary navigation">
        {trainingModes.map((mode) => (
          <NavLink
            key={mode.id}
            to={`/${mode.id}`}
            className={({ isActive }) =>
              `utility-button sidebar__button ${isActive ? 'is-active' : ''}`
            }
          >
            {mode.label}
          </NavLink>
        ))}
        <button
          type="button"
          className={`utility-button sidebar__button ${showStatsOverlay ? 'is-active' : ''}`}
          onClick={onStatsClick}
        >
          Stats
        </button>
      </nav>
    </aside>
  );
}
