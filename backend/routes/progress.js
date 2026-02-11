const express = require('express');
const router = express.Router();

// In-memory storage for progress - in production, use database
const progressStore = {};

// Get user progress for all subjects
router.get('/:userId', (req, res) => {
  const userId = req.params.userId;
  const userProgress = progressStore[userId] || {};
  res.json(userProgress);
});

// Get progress for specific subject
router.get('/:userId/:subjectId', (req, res) => {
  const { userId, subjectId } = req.params;
  const userProgress = progressStore[userId] || {};
  const subjectProgress = userProgress[subjectId] || {
    completedSubtopics: [],
    quizScores: [],
    completionPercentage: 0,
    averageQuizScore: 0
  };
  res.json(subjectProgress);
});

// Update progress for a subject
router.post('/:userId/:subjectId', (req, res) => {
  const { userId, subjectId } = req.params;
  const { completedSubtopics, quizScores } = req.body;

  if (!progressStore[userId]) {
    progressStore[userId] = {};
  }

  // Calculate completion percentage and average score
  const completionPercentage = calculateCompletion(subjectId, completedSubtopics);
  const averageQuizScore = calculateAverageScore(quizScores);

  progressStore[userId][subjectId] = {
    completedSubtopics: completedSubtopics || [],
    quizScores: quizScores || [],
    completionPercentage,
    averageQuizScore,
    lastUpdated: new Date()
  };

  res.json(progressStore[userId][subjectId]);
});

// Mark subtopic as completed
router.post('/:userId/:subjectId/complete', (req, res) => {
  const { userId, subjectId } = req.params;
  const { subtopicId } = req.body;

  if (!progressStore[userId]) {
    progressStore[userId] = {};
  }

  if (!progressStore[userId][subjectId]) {
    progressStore[userId][subjectId] = {
      completedSubtopics: [],
      quizScores: [],
      completionPercentage: 0,
      averageQuizScore: 0
    };
  }

  const progress = progressStore[userId][subjectId];
  if (!progress.completedSubtopics.includes(subtopicId)) {
    progress.completedSubtopics.push(subtopicId);
    progress.completionPercentage = calculateCompletion(subjectId, progress.completedSubtopics);
    progress.lastUpdated = new Date();
  }

  res.json(progress);
});

// Add quiz score
router.post('/:userId/:subjectId/quiz', (req, res) => {
  const { userId, subjectId } = req.params;
  const { score } = req.body;

  if (!progressStore[userId]) {
    progressStore[userId] = {};
  }

  if (!progressStore[userId][subjectId]) {
    progressStore[userId][subjectId] = {
      completedSubtopics: [],
      quizScores: [],
      completionPercentage: 0,
      averageQuizScore: 0
    };
  }

  const progress = progressStore[userId][subjectId];
  progress.quizScores.push(score);
  progress.averageQuizScore = calculateAverageScore(progress.quizScores);
  progress.lastUpdated = new Date();

  res.json(progress);
});

// Helper functions
function calculateCompletion(subjectId, completedSubtopics) {
  // This is a simplified calculation - in production, get total subtopics from subjects data
  // For now, assume each subject has different totals
  const subjectTotals = {
    'physics': 6, // 2 modules * 3 subtopics each
    'chemistry': 3 // 1 module * 3 subtopics
  };

  const total = subjectTotals[subjectId] || 0;
  return total > 0 ? Math.round((completedSubtopics.length / total) * 100) : 0;
}

function calculateAverageScore(quizScores) {
  if (quizScores.length === 0) return 0;
  const sum = quizScores.reduce((a, b) => a + b, 0);
  return Math.round(sum / quizScores.length);
}

module.exports = router;
