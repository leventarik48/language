import { useState } from 'react';
import './Exercise.css';

const WordCombination = ({ exercises, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState([]);
  const [availableWords, setAvailableWords] = useState([]);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);

  const currentExercise = exercises[currentIndex];

  useState(() => {
    if (currentExercise) {
      // Shuffle words for the current exercise
      const shuffled = [...currentExercise.words].sort(() => Math.random() - 0.5);
      setAvailableWords(shuffled);
    }
  }, [currentIndex]);

  const handleWordClick = (word, fromAvailable) => {
    if (fromAvailable) {
      setSelectedWords([...selectedWords, word]);
      setAvailableWords(availableWords.filter(w => w !== word));
    } else {
      setAvailableWords([...availableWords, word]);
      setSelectedWords(selectedWords.filter(w => w !== word));
    }
    setIsCorrect(null);
  };

  const checkAnswer = () => {
    const correct = JSON.stringify(selectedWords) === JSON.stringify(currentExercise.correctOrder);
    setIsCorrect(correct);

    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentIndex < exercises.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setSelectedWords([]);
        const shuffled = [...exercises[currentIndex + 1].words].sort(() => Math.random() - 0.5);
        setAvailableWords(shuffled);
        setIsCorrect(null);
      } else {
        onComplete && onComplete(score + (correct ? 1 : 0), exercises.length);
      }
    }, 2000);
  };

  const resetExercise = () => {
    setSelectedWords([]);
    const shuffled = [...currentExercise.words].sort(() => Math.random() - 0.5);
    setAvailableWords(shuffled);
    setIsCorrect(null);
  };

  if (!currentExercise) {
    return <div className="exercise-complete">Exercise complete!</div>;
  }

  return (
    <div className="exercise-container">
      <div className="exercise-header">
        <h3>Word Combination - Form a Sentence</h3>
        <div className="progress">
          Question {currentIndex + 1} of {exercises.length}
        </div>
      </div>

      <div className="exercise-content">
        <div className="translation-hint">
          Translation: {currentExercise.translation}
        </div>

        <div className="word-combination-area">
          <div className="selected-words-zone">
            <h4>Your Sentence:</h4>
            <div className="words-container">
              {selectedWords.length === 0 ? (
                <span className="placeholder">Click words below to form a sentence</span>
              ) : (
                selectedWords.map((word, index) => (
                  <button
                    key={index}
                    className="word-btn selected"
                    onClick={() => handleWordClick(word, false)}
                  >
                    {word}
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="available-words-zone">
            <h4>Available Words:</h4>
            <div className="words-container">
              {availableWords.map((word, index) => (
                <button
                  key={index}
                  className="word-btn available"
                  onClick={() => handleWordClick(word, true)}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="action-buttons">
          <button
            className="btn btn-primary"
            onClick={checkAnswer}
            disabled={selectedWords.length === 0 || isCorrect !== null}
          >
            Check Answer
          </button>
          <button className="btn btn-secondary" onClick={resetExercise}>
            Reset
          </button>
        </div>

        {isCorrect !== null && (
          <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
            {isCorrect
              ? '✓ Perfect! Correct sentence!'
              : `✗ Not quite. Correct order: ${currentExercise.correctOrder.join(' ')}`
            }
          </div>
        )}
      </div>

      <div className="score-display">
        Score: {score}/{exercises.length}
      </div>
    </div>
  );
};

export default WordCombination;
