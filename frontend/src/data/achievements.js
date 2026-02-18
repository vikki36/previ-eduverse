/**
 * Achievement badges - unlocked based on progress
 */
export const ACHIEVEMENTS = [
  { id: 'first-module', label: 'First Steps', icon: '🌟', condition: (p) => p.completed >= 1 },
  { id: 'five-modules', label: 'Dedicated', icon: '📚', condition: (p) => p.completed >= 5 },
  { id: 'first-quiz', label: 'Quiz Master', icon: '🧠', condition: (p) => p.quizCount >= 1 },
  { id: 'perfect-quiz', label: 'Perfect Score', icon: '💯', condition: (p) => p.perfectQuiz },
  { id: 'streak-7', label: 'Week Warrior', icon: '🔥', condition: (p) => p.streak >= 7 },
]

export function getUnlockedAchievements({ completed = 0, quizCount = 0, perfectQuiz = false, streak = 0 }) {
  return ACHIEVEMENTS.filter((a) =>
    a.condition({ completed, quizCount, perfectQuiz, streak })
  )
}
