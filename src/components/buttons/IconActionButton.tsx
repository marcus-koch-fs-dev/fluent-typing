import type { ComponentType } from 'react';
import './IconActionButton.css';

type IconProps = {
  className?: string;
  'aria-hidden'?: boolean;
  size?: number;
};

type IconActionButtonProps = {
  label: string;
  icon: ComponentType<IconProps>;
  onClick: () => void;
};

function IconActionButton({ label, icon: Icon, onClick }: IconActionButtonProps) {
  return (
    <button
      type="button"
      className="icon-action-button"
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <Icon className="icon-action-button__icon" aria-hidden size={20} />
    </button>
  );
}

export default IconActionButton;
