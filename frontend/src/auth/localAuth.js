/**
 * Local Authentication System - replaces Firebase Auth
 * Uses LocalStorage for user accounts and SessionStorage for login sessions
 */

// Storage keys
const USERS_KEY = 'eduverse_users'
const SESSION_KEY = 'eduverse_session_user'
const VERSION_KEY = 'eduverse_version'

// Data version for future migrations
const CURRENT_VERSION = 1

// Helper functions
export const isLocalStorageAvailable = () => {
  try {
    const test = "__test__"
    localStorage.setItem(test, test)
    localStorage.removeItem(test)
    return true
  } catch {
    return false
  }
}

const isSessionStorageAvailable = () => {
  try {
    const test = "__test__"
    sessionStorage.setItem(test, test)
    sessionStorage.removeItem(test)
    return true
  } catch {
    return false
  }
}

// Simple password hashing (Base64 for demo purposes)
const hashPassword = (password) => {
  return btoa(password) // Base64 encode - NOT secure for production
}

const verifyPassword = (inputPassword, storedHash) => {
  return hashPassword(inputPassword) === storedHash
}

// Generate UUID for user IDs
const generateUserId = () => {
  return crypto.randomUUID()
}

// Initialize data version
const initializeVersion = () => {
  if (!localStorage.getItem(VERSION_KEY)) {
    localStorage.setItem(VERSION_KEY, CURRENT_VERSION.toString())
  }
}

// Get users from LocalStorage
const getUsers = () => {
  if (!isLocalStorageAvailable()) {
    throw new Error('LocalStorage is not available')
  }
  initializeVersion()
  const data = localStorage.getItem(USERS_KEY)
  return data ? JSON.parse(data) : {}
}

// Save users to LocalStorage
const saveUsers = (users) => {
  if (!isLocalStorageAvailable()) {
    throw new Error('LocalStorage is not available')
  }
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

// Register new user
export const register = async (email, password) => {
  if (!isLocalStorageAvailable()) {
    throw new Error('LocalStorage is not available. Please enable LocalStorage to use this app.')
  }

  const users = getUsers()

  // Check if email already exists
  const existingUser = Object.values(users).find(user => user.email === email)
  if (existingUser) {
    throw new Error('An account with this email already exists')
  }

  // Create new user
  const userId = generateUserId()
  const hashedPassword = hashPassword(password)
  const newUser = {
    id: userId,
    email,
    password: hashedPassword,
    role: 'student',
    createdAt: new Date().toISOString(),
    progress: {},
    quizzes: []
  }

  users[userId] = newUser
  saveUsers(users)

  // Auto-login after registration
  if (isSessionStorageAvailable()) {
    sessionStorage.setItem(SESSION_KEY, userId)
  }

  return { id: userId, email, role: 'student' }
}

// Login user
export const login = async (email, password) => {
  if (!isLocalStorageAvailable()) {
    throw new Error('LocalStorage is not available. Please enable LocalStorage to use this app.')
  }

  const users = getUsers()

  // Find user by email
  const user = Object.values(users).find(u => u.email === email)
  if (!user) {
    throw new Error('Invalid email or password')
  }

  // Verify password
  if (!verifyPassword(password, user.password)) {
    throw new Error('Invalid email or password')
  }

  // Set session
  if (isSessionStorageAvailable()) {
    sessionStorage.setItem(SESSION_KEY, user.id)
  }

  return { id: user.id, email: user.email, role: user.role }
}

// Logout user
export const logout = () => {
  if (isSessionStorageAvailable()) {
    sessionStorage.removeItem(SESSION_KEY)
  }
}

// Get current user from session
export const getCurrentUser = () => {
  if (!isSessionStorageAvailable()) {
    return null
  }

  const userId = sessionStorage.getItem(SESSION_KEY)
  if (!userId) {
    return null
  }

  if (!isLocalStorageAvailable()) {
    return null
  }

  const users = getUsers()
  const user = users[userId]
  return user ? { id: user.id, email: user.email, role: user.role } : null
}

// Check if user is logged in
export const isLoggedIn = () => {
  return getCurrentUser() !== null
}
