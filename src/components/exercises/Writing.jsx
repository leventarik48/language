import { useState } from 'react';
import './Exercise.css';

const Writing = ({ exercises, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  const currentExercise = exercises[currentIndex];

  const handleSubmit = () => {
    if (text.trim().length > 0) {
      setSubmitted(true);
      setCompletedCount(completedCount + 1);

      setTimeout(() => {
        if (currentIndex < exercises.length - 1) {
          setCurrentIndex(currentIndex + 1);
          setText('');
          setSubmitted(false);
        } else {
          onComplete && onComplete(completedCount + 1, exercises.length);
        }
      }, 2000);
    }
  };

  const wordCount = text.trim().split(/\s+/).filter(word => word.length > 0).length;

  if (!currentExercise) {
    return <div className="exercise-complete">Exercise complete!</div>;
  }

  return (
    <div className="exercise-container">
      <div className="exercise-header">
        <h3>Writing Exercise</h3>
        <div className="progress">
          Exercise {currentIndex + 1} of {exercises.length}
        </div>
      </div>

      <div className="exercise-content">
        <div className="writing-prompt">
          <h4>Prompt:</h4>
          <p>{currentExercise.prompt}</p>
        </div>

        {currentExercise.example && (
          <div className="example-box">
            <h4>Example:</h4>
            <p>{currentExercise.example}</p>
          </div>
        )}

        <div className="writing-area">
          <textarea
            className="writing-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your response here..."
            rows="8"
            disabled={submitted}
          />
          <div className="word-count">
            Words: {wordCount}
          </div>
        </div>

        {!submitted && (
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={text.trim().length === 0}
          >
            Submit
          </button>
        )}

        {submitted && (
          <div className="feedback correct">
            ✓ Great job! Your response has been recorded.
          </div>
        )}
      </div>

      <div className="score-display">
        Completed: {completedCount}/{exercises.length}
      </div>
    </div>
  );
};

export default Writing;
