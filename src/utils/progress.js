// Local Storage utility functions for progress tracking

const STORAGE_KEY = 'polyglot_learn_progress';

/**
 * Get user progress from local storage
 * @returns {Object} User progress object
 */
export const getProgress = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error reading progress from localStorage:', error);
    return {};
  }
};

/**
 * Save user progress to local storage
 * @param {Object} progress - Progress object to save
 */
export const saveProgress = (progress) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress to localStorage:', error);
  }
};

/**
 * Mark a lesson as completed
 * @param {string} language - Language identifier
 * @param {string} level - Level identifier (A1, A2, B1, B2)
 * @param {string} lessonId - Lesson identifier
 */
export const markLessonComplete = (language, level, lessonId) => {
  const progress = getProgress();

  if (!progress[language]) {
    progress[language] = {};
  }

  if (!progress[language][level]) {
    progress[language][level] = {};
  }

  progress[language][level][lessonId] = {
    completed: true,
    completedAt: new Date().toISOString()
  };

  saveProgress(progress);
};

/**
 * Check if a lesson is completed
 * @param {string} language - Language identifier
 * @param {string} level - Level identifier
 * @param {string} lessonId - Lesson identifier
 * @returns {boolean} True if lesson is completed
 */
export const isLessonComplete = (language, level, lessonId) => {
  const progress = getProgress();
  return progress[language]?.[level]?.[lessonId]?.completed || false;
};

/**
 * Get completion statistics for a language and level
 * @param {string} language - Language identifier
 * @param {string} level - Level identifier
 * @returns {Object} Statistics object with completed and total counts
 */
export const getLevelStats = (language, level, totalLessons = 0) => {
  const progress = getProgress();
  const levelProgress = progress[language]?.[level] || {};
  const completed = Object.keys(levelProgress).filter(
    key => levelProgress[key].completed
  ).length;

  return {
    completed,
    total: totalLessons,
    percentage: totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0
  };
};

/**
 * Get overall statistics for a language
 * @param {string} language - Language identifier
 * @returns {Object} Statistics object
 */
export const getLanguageStats = (language) => {
  const progress = getProgress();
  const languageProgress = progress[language] || {};

  let totalCompleted = 0;
  Object.keys(languageProgress).forEach(level => {
    totalCompleted += Object.keys(languageProgress[level]).filter(
      key => languageProgress[level][key].completed
    ).length;
  });

  return {
    totalCompleted,
    levels: Object.keys(languageProgress)
  };
};

/**
 * Clear all progress (use with caution!)
 */
export const clearProgress = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing progress:', error);
  }
};

/**
 * Export progress data as JSON string
 * @returns {string} JSON string of progress data
 */
export const exportProgress = () => {
  const progress = getProgress();
  return JSON.stringify(progress, null, 2);
};

/**
 * Import progress data from JSON string
 * @param {string} jsonData - JSON string of progress data
 * @returns {boolean} True if import was successful
 */
export const importProgress = (jsonData) => {
  try {
    const progress = JSON.parse(jsonData);
    saveProgress(progress);
    return true;
  } catch (error) {
    console.error('Error importing progress:', error);
    return false;
  }
};

export default {
  getProgress,
  saveProgress,
  markLessonComplete,
  isLessonComplete,
  getLevelStats,
  getLanguageStats,
  clearProgress,
  exportProgress,
  importProgress
};
