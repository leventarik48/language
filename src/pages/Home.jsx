import { languages } from '../data/languages';
import { levelColors } from '../styles/colors';
import AdSpace from '../components/layout/AdSpace';
import './Home.css';

const Home = ({ onSelectLesson, currentLanguage }) => {
  const levels = ['A1', 'A2', 'B1', 'B2'];

  const levelDescriptions = {
    A1: 'Beginner - Basic phrases and everyday expressions',
    A2: 'Elementary - Simple conversations and routine tasks',
    B1: 'Intermediate - Main points on familiar matters',
    B2: 'Upper Intermediate - Complex texts and abstract topics'
  };

  return (
    <div className="home-container">
      <AdSpace size="banner" position="header" />

      <div className="home-content">
        <div className="main-section">
          <section className="hero-section">
            <h1>Welcome to PolyGlot Learn</h1>
            <p className="hero-description">
              Master German, English, Dutch, and Finnish from A1 to B2 level with
              interactive exercises designed to improve your speaking, writing, and
              comprehension skills.
            </p>
          </section>

          <section className="language-info">
            <h2>Currently Learning: {languages[currentLanguage]?.name} {languages[currentLanguage]?.flag}</h2>
            <p>Select a level to start your language journey!</p>
          </section>

          <section className="levels-grid">
            {levels.map((level) => (
              <div
                key={level}
                className="level-card"
                style={{ borderColor: levelColors[level] }}
              >
                <div
                  className="level-badge"
                  style={{ backgroundColor: levelColors[level] }}
                >
                  {level}
                </div>
                <h3>{level} Level</h3>
                <p className="level-description">{levelDescriptions[level]}</p>

                <div className="lesson-list">
                  <h4>Available Lessons:</h4>
                  {/* This would be populated from actual data */}
                  <button
                    className="lesson-btn"
                    onClick={() => onSelectLesson(currentLanguage, level, 0)}
                  >
                    📚 Lesson 1
                  </button>
                  <button
                    className="lesson-btn"
                    onClick={() => onSelectLesson(currentLanguage, level, 1)}
                  >
                    📚 Lesson 2
                  </button>
                </div>

                <div className="exercise-types">
                  <span className="exercise-icon" title="Fill in the Blank">📝</span>
                  <span className="exercise-icon" title="Word Combination">🔤</span>
                  <span className="exercise-icon" title="Writing">✍️</span>
                  <span className="exercise-icon" title="Speaking">🎤</span>
                </div>
              </div>
            ))}
          </section>

          <section className="features-section">
            <h2>Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">📝</div>
                <h3>Fill in the Blank</h3>
                <p>Test your grammar and vocabulary with contextual exercises</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔤</div>
                <h3>Word Combination</h3>
                <p>Build sentences by arranging words in the correct order</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">✍️</div>
                <h3>Writing Practice</h3>
                <p>Improve your writing skills with guided prompts</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎤</div>
                <h3>Speaking Exercises</h3>
                <p>Practice pronunciation and speaking fluency</p>
              </div>
            </div>
          </section>
        </div>

        <aside className="sidebar">
          <AdSpace size="medium" position="sidebar" />
          <AdSpace size="medium" position="sidebar" />
        </aside>
      </div>

      <AdSpace size="banner" position="footer" />
    </div>
  );
};

export default Home;
