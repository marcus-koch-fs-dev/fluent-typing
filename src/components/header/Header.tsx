import './header.css';
import ThemeController from './ThemeController';

function Header() {
  return (
    <header className="header">
      <h1 className="header__brand">Fluent Typing</h1>
      <div className="header__meta" aria-label="Toolbar status">
        <span className="header__meta-item">User</span>
        <ThemeController />
      </div>
    </header>
  );
}

export default Header;
