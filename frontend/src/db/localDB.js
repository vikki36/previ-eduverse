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

// Clear all data (for testing)
export function clearAllData() {
  localStorage.removeItem(USERS_KEY)
  localStorage.removeItem(QUIZZES_KEY)
  localStorage.removeItem(VERSION_KEY)
}
