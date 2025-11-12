import { useState } from 'react';
import './Exercise.css';

const FillInBlank = ({ exercises, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);

  const currentExercise = exercises[currentIndex];

  const handleAnswer = (option) => {
    setSelectedAnswer(option);
    const correct = option === currentExercise.answer;
    setIsCorrect(correct);

    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentIndex < exercises.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setSelectedAnswer('');
        setIsCorrect(null);
      } else {
        onComplete && onComplete(score + (correct ? 1 : 0), exercises.length);
      }
    }, 1500);
  };

  if (!currentExercise) {
    return <div className="exercise-complete">Exercise complete!</div>;
  }

  return (
    <div className="exercise-container">
      <div className="exercise-header">
        <h3>Fill in the Blank</h3>
        <div className="progress">
          Question {currentIndex + 1} of {exercises.length}
        </div>
      </div>

      <div className="exercise-content">
        <div className="sentence-display">
          {currentExercise.sentence}
        </div>

        <div className="options-grid">
          {currentExercise.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${
                selectedAnswer === option
                  ? isCorrect
                    ? 'correct'
                    : 'incorrect'
                  : ''
              }`}
              onClick={() => handleAnswer(option)}
              disabled={selectedAnswer !== ''}
            >
              {option}
            </button>
          ))}
        </div>

        {isCorrect !== null && (
          <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
            {isCorrect ? '✓ Correct!' : `✗ Wrong. The answer is: ${currentExercise.answer}`}
          </div>
        )}
      </div>

      <div className="score-display">
        Score: {score}/{exercises.length}
      </div>
    </div>
  );
};

export default FillInBlank;
