import './IconToggleButton.css';
import type { ComponentType } from 'react';

type IconProps = {
  className?: string;
  'aria-hidden'?: boolean;
  size?: number;
};

type IconToggleButtonProps = {
  isActive: boolean;
  activeLabel: string;
  inactiveLabel: string;
  activeIcon: ComponentType<IconProps>;
  inactiveIcon: ComponentType<IconProps>;
  onToggle: () => void;
};

/**
 * Reusable icon-only toggle button with active and inactive icon states.
 */
function IconToggleButton({
  isActive,
  activeLabel,
  inactiveLabel,
  activeIcon: ActiveIcon,
  inactiveIcon: InactiveIcon,
  onToggle,
}: IconToggleButtonProps) {
  const label = isActive ? activeLabel : inactiveLabel;

  return (
    <button
      type="button"
      className={`icon-toggle-button ${isActive ? 'icon-toggle-button--active' : 'icon-toggle-button--inactive'}`}
      onClick={onToggle}
      aria-pressed={isActive}
      aria-label={label}
      title={label}
    >
      {isActive ? (
        <ActiveIcon className="icon-toggle-button__icon" aria-hidden size={20} />
      ) : (
        <InactiveIcon className="icon-toggle-button__icon" aria-hidden size={20} />
      )}
    </button>
  );
}

export default IconToggleButton;
