/**
 * Local database utilities - replaces Firestore with localStorage
 * For demo purposes, stores data in browser's localStorage
 * Updated for local-only architecture with UUID user IDs and versioning
 */

// Storage keys
const USERS_KEY = 'eduverse_users'
const QUIZZES_KEY = 'eduverse_quizzes'
const VERSION_KEY = 'eduverse_version'

// Data version for future migrations
const CURRENT_VERSION = 1

// Helper functions
const isLocalStorageAvailable = () => {
  try {
    const test = "__test__"
    localStorage.setItem(test, test)
    localStorage.removeItem(test)
    return true
  } catch {
    return false
  }
}

const getFromStorage = (key) => {
  if (!isLocalStorageAvailable()) {
    throw new Error('LocalStorage is not available')
  }
  // Initialize version if not set
  if (!localStorage.getItem(VERSION_KEY)) {
    localStorage.setItem(VERSION_KEY, CURRENT_VERSION.toString())
  }
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : {}
  } catch (error) {
    console.error('Error reading from localStorage:', error)
    return {}
  }
}

const saveToStorage = (key, data) => {
  if (!isLocalStorageAvailable()) {
    throw new Error('LocalStorage is not available')
  }
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

// User operations (progress only - users created by localAuth)
export async function getUser(userId) {
  const users = getFromStorage(USERS_KEY)
  const user = users[userId]
  if (user) {
    // Return user data without sensitive information
    const { password, ...safeUser } = user
    return { id: userId, ...safeUser }
  }
  return null
}

export async function updateUserProgress(userId, moduleId, completed = true) {
  const users = getFromStorage(USERS_KEY)
  if (!users[userId]) {
    users[userId] = { progress: {}, quizzes: [] }
  }
  users[userId].progress = users[userId].progress || {}
  users[userId].progress[moduleId] = {
    completed,
    completedAt: new Date().toISOString()
  }
  saveToStorage(USERS_KEY, users)
  return users[userId].progress
}

export async function saveUserProgress(userId, progressData) {
  const users = getFromStorage(USERS_KEY)
  if (!users[userId]) {
    users[userId] = { progress: {}, quizzes: [] }
  }
  users[userId].progress = progressData
  saveToStorage(USERS_KEY, users)
  return users[userId].progress
}

export async function getUserProgress(userId) {
  const user = await getUser(userId)
  return user ? user.progress : {}
}

// Quiz operations
export async function addQuizResult(userId, quizData) {
  const quizzes = getFromStorage(QUIZZES_KEY)
  const quizId = crypto.randomUUID() // Use UUID instead of Date.now()
  const quizRecord = {
    id: quizId,
    userId,
    moduleId: quizData.moduleId,
    score: quizData.score,
    answers: quizData.answers,
    submittedAt: new Date().toISOString(),
  }
  quizzes[quizId] = quizRecord
  saveToStorage(QUIZZES_KEY, quizzes)

  // Update user's quiz list
  const users = getFromStorage(USERS_KEY)
  if (!users[userId]) {
    users[userId] = { progress: {}, quizzes: [] }
  }
  users[userId].quizzes = users[userId].quizzes || []
  users[userId].quizzes.push(quizId)
  saveToStorage(USERS_KEY, users)

  return quizRecord
}

export async function saveQuizResult(userId, quizData) {
  return addQuizResult(userId, quizData)
}

export async function getQuizHistory(userId, limitCount = 20) {
  const quizzes = getFromStorage(QUIZZES_KEY)
  const userQuizzes = Object.values(quizzes)
    .filter(quiz => quiz.userId === userId)
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
    .slice(0, limitCount)

  return userQuizzes
}

// Teacher content logs key
const TEACHER_LOGS_KEY = 'eduverse_teacher_logs'

// Teacher content management functions
export function getTeacherContentLogs() {
  try {
    const logs = localStorage.getItem(TEACHER_LOGS_KEY)
    return logs ? JSON.parse(logs) : []
  } catch (error) {
    console.error('Error reading teacher logs:', error)
    return []
  }
}

export function saveTeacherContentLog(action, target, details = {}) {
  try {
    const logs = getTeacherContentLogs()
    const newLog = {
      id: crypto.randomUUID(),
      action,
      target,
      details,
      timestamp: new Date().toISOString()
    }
    logs.push(newLog)
    // Keep only last 100 logs
    const trimmedLogs = logs.slice(-100)
    localStorage.setItem(TEACHER_LOGS_KEY, JSON.stringify(trimmedLogs))
    return newLog
  } catch (error) {
    console.error('Error saving teacher log:', error)
    return null
  }
}

// Get subjects from SAMPLE_SUBJECTS with isActive status
export function getSubjectsWithStatus() {
  try {
    // Get custom subject status from localStorage
    const customStatus = localStorage.getItem('eduverse_subject_status')
    const statusMap = customStatus ? JSON.parse(customStatus) : {}
    
    // Return map of subjectId -> isActive
    return statusMap
  } catch (error) {
    console.error('Error getting subject status:', error)
    return {}
  }
}

// Toggle subject visibility
export function toggleSubjectVisibility(subjectId, isActive) {
  try {
    const customStatus = localStorage.getItem('eduverse_subject_status')
    const statusMap = customStatus ? JSON.parse(customStatus) : {}
    
    statusMap[subjectId] = isActive
    localStorage.setItem('eduverse_subject_status', JSON.stringify(statusMap))
    
    // Log the action
    saveTeacherContentLog(
      isActive ? 'Enabled subject' : 'Disabled subject',
      subjectId,
      { isActive }
    )
    
    return true
  } catch (error) {
    console.error('Error toggling subject visibility:', error)
    return false
  }
}

// Get subject isActive status (defaults to true if not set)
export function isSubjectActive(subjectId) {
  const statusMap = getSubjectsWithStatus()
  // Default to true if not explicitly set to false
  return statusMap[subjectId] !== false
}

// Clear all data (for testing)
export function clearAllData() {
  localStorage.removeItem(USERS_KEY)
  localStorage.removeItem(QUIZZES_KEY)
  localStorage.removeItem(VERSION_KEY)
  localStorage.removeItem(TEACHER_LOGS_KEY)
  localStorage.removeItem('eduverse_subject_status')
  localStorage.removeItem('eduverse_admin_analytics_cache')
}

// ============================================
// ADMIN FUNCTIONS
// ============================================

const ADMIN_ANALYTICS_CACHE_KEY = 'eduverse_admin_analytics_cache'

// Get all users (admin function)
export function getAllUsers() {
  try {
    const users = getFromStorage(USERS_KEY)
    // Return users without passwords
    return Object.entries(users).map(([id, user]) => {
      const { password, ...safeUser } = user
      return { id, ...safeUser }
    })
  } catch (error) {
    console.error('Error getting all users:', error)
    return []
  }
}

// Update user role (admin function)
export function updateUserRole(userId, newRole) {
  try {
    const users = getFromStorage(USERS_KEY)
    if (users[userId]) {
      users[userId].role = newRole
      users[userId].roleUpdatedAt = new Date().toISOString()
      saveToStorage(USERS_KEY, users)
      return true
    }
    return false
  } catch (error) {
    console.error('Error updating user role:', error)
    return false
  }
}

// Disable user account (soft flag)
export function disableUserAccount(userId, disabled = true) {
  try {
    const users = getFromStorage(USERS_KEY)
    if (users[userId]) {
      users[userId].disabled = disabled
      users[userId].disabledAt = disabled ? new Date().toISOString() : null
      saveToStorage(USERS_KEY, users)
      return true
    }
    return false
  } catch (error) {
    console.error('Error disabling user:', error)
    return false
  }
}

// Get admin analytics cache
export function getAdminAnalyticsCache() {
  try {
    const cache = localStorage.getItem(ADMIN_ANALYTICS_CACHE_KEY)
    return cache ? JSON.parse(cache) : null
  } catch (error) {
    console.error('Error reading analytics cache:', error)
    return null
  }
}

// Save admin analytics cache
export function saveAdminAnalyticsCache(analyticsData) {
  try {
    const cache = {
      data: analyticsData,
      timestamp: new Date().toISOString()
    }
    localStorage.setItem(ADMIN_ANALYTICS_CACHE_KEY, JSON.stringify(cache))
    return true
  } catch (error) {
    console.error('Error saving analytics cache:', error)
    return false
  }
}

// Calculate and cache analytics (optimized)
export function calculateAndCacheAnalytics() {
  try {
    const users = getAllUsers()
    const quizzes = getFromStorage(QUIZZES_KEY)
    const subjectStatus = getSubjectsWithStatus()

    // Calculate stats
    const totalUsers = users.length
    const totalTeachers = users.filter(u => u.role === 'teacher').length
    const totalStudents = users.filter(u => u.role === 'student').length

    // Calculate quiz stats
    const quizValues = Object.values(quizzes)
    const totalQuizAttempts = quizValues.length
    const averageQuizScore = totalQuizAttempts > 0
      ? Math.round(quizValues.reduce((sum, q) => sum + (q.score || 0), 0) / totalQuizAttempts)
      : 0

    // Calculate subject stats
    const { SAMPLE_SUBJECTS } = require('../data/subjects')
    const totalSubjects = SAMPLE_SUBJECTS.length
    const activeSubjects = SAMPLE_SUBJECTS.filter(s => subjectStatus[s.id] !== false).length
    const disabledSubjects = SAMPLE_SUBJECTS.filter(s => subjectStatus[s.id] === false).length

    // Calculate completion rate
    let totalModules = 0
    let completedModules = 0
    users.forEach(user => {
      const progress = user.progress || {}
      const completed = Object.values(progress).filter(p => p.completed).length
      completedModules += completed
      totalModules += SAMPLE_SUBJECTS.reduce((sum, s) => sum + (s.modules?.length || 0), 0)
    })
    const completionRate = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0

    // Find most/least studied subjects
    const subjectStudyCount = {}
    quizValues.forEach(quiz => {
      if (quiz.moduleId) {
        const moduleId = quiz.moduleId
        const subject = SAMPLE_SUBJECTS.find(s => s.modules?.some(m => m.id === moduleId))
        if (subject) {
          subjectStudyCount[subject.id] = (subjectStudyCount[subject.id] || 0) + 1
        }
      }
    })

    const studiedSubjects = Object.entries(subjectStudyCount).sort((a, b) => b[1] - a[1])
    const mostStudied = studiedSubjects[0] ? SAMPLE_SUBJECTS.find(s => s.id === studiedSubjects[0][0])?.title : 'N/A'
    const leastStudied = studiedSubjects[studiedSubjects.length - 1] ? SAMPLE_SUBJECTS.find(s => s.id === studiedSubjects[studiedSubjects.length - 1][0])?.title : 'N/A'

    const analytics = {
      totalUsers,
      totalTeachers,
      totalStudents,
      totalSubjects,
      activeSubjects,
      disabledSubjects,
      totalQuizAttempts,
      averageQuizScore,
      completionRate,
      mostStudied,
      leastStudied,
      calculatedAt: new Date().toISOString()
    }

    saveAdminAnalyticsCache(analytics)
    return analytics
  } catch (error) {
    console.error('Error calculating analytics:', error)
    return null
  }
}

// Get analytics (with cache)
export function getAnalytics() {
  try {
    const cache = getAdminAnalyticsCache()
    if (cache) {
      // Check if cache is less than 5 minutes old
      const cacheAge = Date.now() - new Date(cache.timestamp).getTime()
      if (cacheAge < 5 * 60 * 1000) {
        return cache.data
      }
    }
    // Recalculate if cache is old or missing
    return calculateAndCacheAnalytics()
  } catch (error) {
    console.error('Error getting analytics:', error)
    return null
  }
}
