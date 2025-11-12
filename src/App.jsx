import { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Home from './pages/Home';
import LessonPage from './pages/LessonPage';
import { wadaSanzoThemes } from './styles/colors';
import './styles/global.css';
import './App.css';

function App() {
  const [currentLanguage, setCurrentLanguage] = useState('german');
  const [currentTheme, setCurrentTheme] = useState('sakura');
  const [currentView, setCurrentView] = useState('home');
  const [selectedLesson, setSelectedLesson] = useState(null);

  // Apply theme colors to CSS variables
  useEffect(() => {
    const theme = wadaSanzoThemes[currentTheme];
    const root = document.documentElement;

    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--secondary', theme.secondary);
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--background', theme.background);
    root.style.setProperty('--text', theme.text);
    root.style.setProperty('--card', theme.card);
    root.style.setProperty('--border', theme.border);
  }, [currentTheme]);

  const handleLanguageChange = (language) => {
    setCurrentLanguage(language);
    setCurrentView('home');
    setSelectedLesson(null);
  };

  const handleThemeChange = (theme) => {
    setCurrentTheme(theme);
  };

  const handleSelectLesson = (language, level, lessonIndex) => {
    setSelectedLesson({
      language,
      level,
      lessonIndex
    });
    setCurrentView('lesson');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedLesson(null);
  };

  const handleLessonComplete = () => {
    // Could add progress tracking here
    setCurrentView('home');
    setSelectedLesson(null);
  };

  return (
    <div className="app">
      <Header
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
        onThemeChange={handleThemeChange}
      />

      <main className="main-content">
        {currentView === 'home' ? (
          <Home
            onSelectLesson={handleSelectLesson}
            currentLanguage={currentLanguage}
          />
        ) : (
          <LessonPage
            language={selectedLesson?.language}
            level={selectedLesson?.level}
            lessonIndex={selectedLesson?.lessonIndex}
            onBack={handleBackToHome}
            onComplete={handleLessonComplete}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <p>© 2024 PolyGlot Learn - Master Languages from A1 to B2</p>
          <p className="footer-note">
            Designed with Wada Sanzo-inspired color palettes
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
