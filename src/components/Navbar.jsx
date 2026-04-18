export default function Navbar({ onHome, theme, toggleTheme }) {
  return (
    <nav className="navbar doodle-box">
      <div className="navbar-container">
        <button className="navbar-logo doodle-btn doodle-btn-primary" onClick={onHome}>
          <span className="logo-emoji">🧩</span>
          <span className="logo-text">Chayut.Wann</span>
        </button>
        <div className="navbar-actions">
          <button className="navbar-theme-btn doodle-btn" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>
      </div>
    </nav>
  );
}
