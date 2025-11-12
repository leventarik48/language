import Lesson from '../components/Lesson';
import AdSpace from '../components/layout/AdSpace';
import lessons from '../data/languages';
import './LessonPage.css';

const LessonPage = ({ language, level, lessonIndex, onBack, onComplete }) => {
  const lessonData = lessons[language]?.[level]?.[lessonIndex];

  if (!lessonData) {
    return (
      <div className="lesson-page-container">
        <div className="error-message">
          <h2>Lesson not found</h2>
          <p>The requested lesson could not be found.</p>
          <button className="btn btn-primary" onClick={onBack}>
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleComplete = () => {
    alert('Congratulations! You have completed this lesson! 🎉');
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <div className="lesson-page-container">
      <AdSpace size="banner" position="header" />

      <div className="lesson-page-content">
        <div className="lesson-main">
          <div className="lesson-nav">
            <button className="btn btn-secondary" onClick={onBack}>
              ← Back to Home
            </button>
            <div className="lesson-meta">
              <span className="meta-badge">{language}</span>
              <span className="meta-badge level-badge">{level}</span>
            </div>
          </div>

          <Lesson
            lesson={lessonData}
            language={language}
            onComplete={handleComplete}
          />
        </div>

        <aside className="lesson-sidebar">
          <AdSpace size="large" position="sidebar" />
        </aside>
      </div>

      <AdSpace size="banner" position="footer" />
    </div>
  );
};

export default LessonPage;
