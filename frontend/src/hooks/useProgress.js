import { useState } from 'react'
import { SAMPLE_SUBJECTS } from '../data/subjects'

const PROGRESS_KEY_PREFIX = 'progress_'

export function useProgress(userId, subjectId) {
  const [progress, setProgressState] = useState(() => {
    if (!userId || !subjectId) return {
      completedSubtopics: [],
      quizScores: [],
      completionPercentage: 0,
      averageQuizScore: 0
    }
    const key = `${PROGRESS_KEY_PREFIX}${userId}`
    const allProgress = JSON.parse(localStorage.getItem(key) || '{}')
    return allProgress[subjectId] || {
      completedSubtopics: [],
      quizScores: [],
      completionPercentage: 0,
      averageQuizScore: 0
    }
  })

  const saveProgress = (newProgress) => {
    if (!userId || !subjectId) return
    const key = `${PROGRESS_KEY_PREFIX}${userId}`
    const allProgress = JSON.parse(localStorage.getItem(key) || '{}')
    allProgress[subjectId] = newProgress
    localStorage.setItem(key, JSON.stringify(allProgress))
    setProgressState(newProgress)
  }

  const markSubtopicCompleted = (subtopicId) => {
    if (!progress.completedSubtopics.includes(subtopicId)) {
      const newCompleted = [...progress.completedSubtopics, subtopicId]
      const completionPercentage = calculateCompletion(subjectId, newCompleted)
      saveProgress({
        ...progress,
        completedSubtopics: newCompleted,
        completionPercentage
      })
    }
  }

  const addQuizScore = (score) => {
    const newScores = [...progress.quizScores, score]
    const averageQuizScore = calculateAverageScore(newScores)
    saveProgress({
      ...progress,
      quizScores: newScores,
      averageQuizScore
    })
  }

  return {
    progress,
    markSubtopicCompleted,
    addQuizScore
  }
}

function calculateCompletion(subjectId, completedSubtopics) {
  const subject = SAMPLE_SUBJECTS.find(s => s.id === subjectId)
  if (!subject) return 0
  const totalSubtopics = subject.modules.reduce((sum, module) => sum + (module.subtopics?.length || 0), 0)
  return totalSubtopics > 0 ? Math.round((completedSubtopics.length / totalSubtopics) * 100) : 0
}

function calculateAverageScore(quizScores) {
  if (quizScores.length === 0) return 0
  const sum = quizScores.reduce((a, b) => a + b, 0)
  return Math.round(sum / quizScores.length)
}
