import { useState } from 'react';
import FillInBlank from './exercises/FillInBlank';
import WordCombination from './exercises/WordCombination';
import Writing from './exercises/Writing';
import Speaking from './exercises/Speaking';
import './Lesson.css';

const Lesson = ({ lesson, language, onComplete }) => {
  const [currentExerciseType, setCurrentExerciseType] = useState('fillInBlank');
  const [completedExercises, setCompletedExercises] = useState({
    fillInBlank: false,
    wordCombination: false,
    writing: false,
    speaking: false
  });

  const handleExerciseComplete = (type, score, total) => {
    setCompletedExercises({ ...completedExercises, [type]: true });

    // Check if all exercises are complete
    const newCompleted = { ...completedExercises, [type]: true };
    const allComplete = Object.values(newCompleted).every(val => val === true);

    if (allComplete && onComplete) {
      onComplete();
    }
  };

  const exerciseTypes = [
    { id: 'fillInBlank', name: 'Fill in the Blank', icon: '📝' },
    { id: 'wordCombination', name: 'Word Combination', icon: '🔤' },
    { id: 'writing', name: 'Writing', icon: '✍️' },
    { id: 'speaking', name: 'Speaking', icon: '🎤' }
  ];

  const renderExercise = () => {
    const exercises = lesson.exercises;

    switch (currentExerciseType) {
      case 'fillInBlank':
        return exercises.fillInBlank && exercises.fillInBlank.length > 0 ? (
          <FillInBlank
            exercises={exercises.fillInBlank}
            onComplete={(score, total) => handleExerciseComplete('fillInBlank', score, total)}
          />
        ) : (
          <div className="no-exercises">No exercises available for this type</div>
        );
      case 'wordCombination':
        return exercises.wordCombination && exercises.wordCombination.length > 0 ? (
          <WordCombination
            exercises={exercises.wordCombination}
            onComplete={(score, total) => handleExerciseComplete('wordCombination', score, total)}
          />
        ) : (
          <div className="no-exercises">No exercises available for this type</div>
        );
      case 'writing':
        return exercises.writing && exercises.writing.length > 0 ? (
          <Writing
            exercises={exercises.writing}
            onComplete={(score, total) => handleExerciseComplete('writing', score, total)}
          />
        ) : (
          <div className="no-exercises">No exercises available for this type</div>
        );
      case 'speaking':
        return exercises.speaking && exercises.speaking.length > 0 ? (
          <Speaking
            exercises={exercises.speaking}
            onComplete={(score, total) => handleExerciseComplete('speaking', score, total)}
          />
        ) : (
          <div className="no-exercises">No exercises available for this type</div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="lesson-container">
      <div className="lesson-header">
        <h2>{lesson.title}</h2>
        <div className="vocabulary-section">
          <h3>Vocabulary:</h3>
          <div className="vocabulary-list">
            {lesson.vocabulary.map((word, index) => (
              <span key={index} className="vocabulary-item">
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="exercise-selector">
        <h3>Choose Exercise Type:</h3>
        <div className="exercise-tabs">
          {exerciseTypes.map((type) => (
            <button
              key={type.id}
              className={`exercise-tab ${currentExerciseType === type.id ? 'active' : ''} ${
                completedExercises[type.id] ? 'completed' : ''
              }`}
              onClick={() => setCurrentExerciseType(type.id)}
            >
              <span className="tab-icon">{type.icon}</span>
              <span className="tab-name">{type.name}</span>
              {completedExercises[type.id] && <span className="check-mark">✓</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="exercise-area">
        {renderExercise()}
      </div>
    </div>
  );
};

export default Lesson;
