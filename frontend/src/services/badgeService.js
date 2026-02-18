// Badge service - independent layer reading from localStorage
// Stores badges under key: eduverse_badges_<userId>

const USERS_KEY = 'eduverse_users'
const QUIZZES_KEY = 'eduverse_quizzes'

function safeParse(raw) {
  try {
    return raw ? JSON.parse(raw) : {}
  } catch (e) {
    console.error('badgeService: parse error', e)
    return {}
  }
}

function getBadgesKey(userId) {
  return `eduverse_badges_${userId}`
}

export function getBadgesForUser(userId) {
  if (!userId) return { userId: null, badges: [] }
  try {
    const raw = localStorage.getItem(getBadgesKey(userId))
    return raw ? JSON.parse(raw) : { userId, badges: [] }
  } catch (e) {
    console.error('badgeService: getBadgesForUser error', e)
    return { userId, badges: [] }
  }
}

export function saveBadgesForUser(userId, badgePayload) {
  try {
    localStorage.setItem(getBadgesKey(userId), JSON.stringify(badgePayload))
    return true
  } catch (e) {
    console.error('badgeService: save error', e)
    return false
  }
}

function badgeExists(badges, id) {
  return badges.some((b) => b.id === id)
}

function makeBadge(id, name, description, icon) {
  return {
    id,
    name,
    description,
    earnedDate: new Date().toISOString(),
    icon,
  }
}

// Lightweight evaluation - safe to run on dashboard load
export function evaluateAndSaveBadges(userId) {
  if (!userId) return getBadgesForUser(userId)

  try {
    const users = safeParse(localStorage.getItem(USERS_KEY))
    const quizzes = safeParse(localStorage.getItem(QUIZZES_KEY))
    const user = users[userId] || { progress: {}, quizzes: [] }

    const stored = getBadgesForUser(userId)
    const badges = Array.isArray(stored.badges) ? [...stored.badges] : []

    // First Quiz Completed
    const quizAttempts = Array.isArray(user.quizzes) ? user.quizzes : []
    if (quizAttempts.length >= 1 && !badgeExists(badges, 'first-quiz')) {
      badges.push(
        makeBadge(
          'first-quiz',
          'First Quiz Completed',
          'Completed your first quiz',
          '🎉'
        )
      )
    }

    // 5 Subtopics Completed
    const completedSubtopics = Object.values(user.progress || {}).filter(
      (p) => p && p.completed
    ).length
    if (completedSubtopics >= 5 && !badgeExists(badges, '5-subtopics')) {
      badges.push(
        makeBadge(
          '5-subtopics',
          '5 Subtopics Completed',
          'Completed 5 subtopics',
          '🏅'
        )
      )
    }

    // High Score Badge (>= 80%) - check quizzes store for scores
    const quizValues = Object.values(quizzes || {})
    const hasHighScore = quizValues.some(
      (q) => q.userId === userId && typeof q.score === 'number' && q.score >= 80
    )
    if (hasHighScore && !badgeExists(badges, 'high-score')) {
      badges.push(
        makeBadge(
          'high-score',
          'High Score',
          'Scored 80% or higher on a quiz',
          '🔥'
        )
      )
    }

    const payload = { userId, badges }
    saveBadgesForUser(userId, payload)
    return payload
  } catch (e) {
    console.error('badgeService: evaluate error', e)
    return getBadgesForUser(userId)
  }
}
/**
 * Badge Service - Achievement Badge System
 * Reads from existing localStorage data without modifying it
 * Uses separate storage keys: eduverse_badges_{userId}
 */

// Badge definitions
const BADGE_DEFINITIONS = [
  {
    id: 'first_quiz',
    name: 'First Quiz Completed',
    description: 'Completed your first quiz',
    icon: '🎯'
  },
  {
    id: 'five_subtopics',
    name: 'Quick Learner',
    description: 'Completed 5 subtopics',
    icon: '📚'
  },
  {
    id: 'high_score',
    name: 'High Achiever',
    description: 'Scored 80% or higher on any quiz',
    icon: '🏆'
  }
]

// Storage key prefix
const BADGES_KEY_PREFIX = 'eduverse_badges_'

// Get user's badge data
export function getUserBadges(userId) {
  if (!userId) return { userId, badges: [] }
  
  try {
    const key = `${BADGES_KEY_PREFIX}${userId}`
    const data = localStorage.getItem(key)
    if (data) {
      return JSON.parse(data)
    }
  } catch (error) {
    console.error('Error reading badges:', error)
  }
  
  return { userId, badges: [] }
}

// Save user's badge data
function saveUserBadges(userId, badgeData) {
  if (!userId) return
  
  try {
    const key = `${BADGES_KEY_PREFIX}${userId}`
    localStorage.setItem(key, JSON.stringify(badgeData))
  } catch (error) {
    console.error('Error saving badges:', error)
  }
}

// Check and award badges based on existing data
export function checkAndAwardBadges(userId, quizAttempts = [], completedSubtopics = []) {
  if (!userId) return getUserBadges(userId)
  
  // Get existing badges
  const existingData = getUserBadges(userId)
  const existingBadgeIds = existingData.badges.map(b => b.id)
  
  const newBadges = []
  const now = new Date().toISOString()
  
  // Check First Quiz badge
  if (!existingBadgeIds.includes('first_quiz') && quizAttempts.length >= 1) {
    newBadges.push({
      ...BADGE_DEFINITIONS.find(b => b.id === 'first_quiz'),
      earnedDate: now
    })
  }
  
  // Check 5 Subtopics badge
  if (!existingBadgeIds.includes('five_subtopics') && completedSubtopics.length >= 5) {
    newBadges.push({
      ...BADGE_DEFINITIONS.find(b => b.id === 'five_subtopics'),
      earnedDate: now
    })
  }
  
  // Check High Score badge
  if (!existingBadgeIds.includes('high_score')) {
    const hasHighScore = quizAttempts.some(quiz => quiz.score >= 80)
    if (hasHighScore) {
      newBadges.push({
        ...BADGE_DEFINITIONS.find(b => b.id === 'high_score'),
        earnedDate: now
      })
    }
  }
  
  // If new badges earned, save them
  if (newBadges.length > 0) {
    const updatedData = {
      userId,
      badges: [...existingData.badges, ...newBadges]
    }
    saveUserBadges(userId, updatedData)
    return updatedData
  }
  
  return existingData
}

// Lightweight check for dashboard load - checks if user has any badges
export function getBadgeCount(userId, quizAttempts = [], completedSubtopics = []) {
  if (!userId) return 0
  
  // Check existing badges first
  const existingData = getUserBadges(userId)
  if (existingData.badges.length > 0) {
    return existingData.badges.length
  }
  
  // Lightweight check for new badges
  let count = 0
  if (quizAttempts.length >= 1) count++
  if (completedSubtopics.length >= 5) count++
  if (quizAttempts.some(quiz => quiz.score >= 80)) count++
  
  return count
}

export { BADGE_DEFINITIONS }
