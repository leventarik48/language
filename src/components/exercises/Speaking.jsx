import { useState } from 'react';
import './Exercise.css';

const Speaking = ({ exercises, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  const currentExercise = exercises[currentIndex];

  const handleRecord = () => {
    setIsRecording(true);

    // Simulate recording for 3 seconds
    setTimeout(() => {
      setIsRecording(false);
      setHasRecorded(true);
    }, 3000);
  };

  const handleNext = () => {
    setCompletedCount(completedCount + 1);

    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setHasRecorded(false);
    } else {
      onComplete && onComplete(completedCount + 1, exercises.length);
    }
  };

  const handlePlayback = () => {
    // Placeholder for audio playback
    alert('Playback feature - would play recorded audio');
  };

  if (!currentExercise) {
    return <div className="exercise-complete">Exercise complete!</div>;
  }

  return (
    <div className="exercise-container">
      <div className="exercise-header">
        <h3>Speaking Exercise</h3>
        <div className="progress">
          Exercise {currentIndex + 1} of {exercises.length}
        </div>
      </div>

      <div className="exercise-content">
        <div className="speaking-prompt">
          <h4>Say this:</h4>
          <p className="prompt-text">{currentExercise.prompt}</p>
        </div>

        {currentExercise.text && (
          <div className="example-box">
            <h4>Text to practice:</h4>
            <p className="practice-text">{currentExercise.text}</p>
          </div>
        )}

        <div className="recording-area">
          {!hasRecorded ? (
            <button
              className={`btn-record ${isRecording ? 'recording' : ''}`}
              onClick={handleRecord}
              disabled={isRecording}
            >
              {isRecording ? (
                <>
                  <span className="recording-dot"></span>
                  Recording...
                </>
              ) : (
                <>
                  🎤 Start Recording
                </>
              )}
            </button>
          ) : (
            <div className="recording-controls">
              <button className="btn btn-secondary" onClick={handlePlayback}>
                ▶ Listen
              </button>
              <button className="btn btn-primary" onClick={handleNext}>
                Next Exercise
              </button>
            </div>
          )}
        </div>

        {hasRecorded && (
          <div className="feedback correct">
            ✓ Recording complete! You can listen to your recording or move to the next exercise.
          </div>
        )}

        <div className="speaking-tips">
          <h4>Tips:</h4>
          <ul>
            <li>Speak clearly and at a natural pace</li>
            <li>Pay attention to pronunciation</li>
            <li>Try to sound natural and confident</li>
          </ul>
        </div>
      </div>

      <div className="score-display">
        Completed: {completedCount}/{exercises.length}
      </div>
    </div>
  );
};

export default Speaking;
