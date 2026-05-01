import './sidebar.css';

type SidebarProps = {
  showModeOverlay: boolean;
  showStatsOverlay: boolean;
  onModeClick: () => void;
  onStatsClick: () => void;
};

export function Sidebar({
  showModeOverlay,
  showStatsOverlay,
  onModeClick,
  onStatsClick,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <nav className="sidebar__nav" aria-label="Primary navigation">
        <button
          type="button"
          className={`utility-button sidebar__button ${showModeOverlay ? 'is-active' : ''}`}
          onClick={onModeClick}
        >
          Mode
        </button>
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
