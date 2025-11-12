import { useState } from 'react';
import './Header.css';

const Header = ({ currentLanguage, onLanguageChange, onThemeChange }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const languages = [
    { id: 'german', name: 'German', flag: '🇩🇪' },
    { id: 'english', name: 'English', flag: '🇬🇧' },
    { id: 'dutch', name: 'Dutch', flag: '🇳🇱' },
    { id: 'finnish', name: 'Finnish', flag: '🇫🇮' }
  ];

  const themes = [
    { id: 'sakura', name: 'Sakura' },
    { id: 'sora', name: 'Sora' },
    { id: 'mori', name: 'Mori' },
    { id: 'yuyake', name: 'Yuyake' },
    { id: 'umi', name: 'Umi' }
  ];

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>🌍 PolyGlot Learn</h1>
          <p className="tagline">Master Languages A1-B2</p>
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <div className="nav-section">
            <label>Language:</label>
            <select
              value={currentLanguage}
              onChange={(e) => {
                onLanguageChange(e.target.value);
                setMenuOpen(false);
              }}
              className="language-select"
            >
              {languages.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>

          <div className="nav-section">
            <label>Theme:</label>
            <select
              onChange={(e) => {
                onThemeChange(e.target.value);
                setMenuOpen(false);
              }}
              className="theme-select"
            >
              {themes.map((theme) => (
                <option key={theme.id} value={theme.id}>
                  {theme.name}
                </option>
              ))}
            </select>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
