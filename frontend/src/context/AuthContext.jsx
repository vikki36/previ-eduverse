import { createContext, useContext, useState, useEffect } from 'react'
import { login, register, logout, getCurrentUser } from '../auth/localAuth'
import { getUser } from '../db/localDB'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Session restore on load
    const currentUser = getCurrentUser()
    if (currentUser) {
      setUser(currentUser)
      getUser(currentUser.id).then(setUserProfile)
    }
    setLoading(false)
  }, [])

  const signIn = async (email, password) => {
    const userData = await login(email, password)
    setUser(userData)
    getUser(userData.id).then(setUserProfile)
  }

  const signUp = async (email, password, role = 'student', profileData = {}) => {
    const userData = await register(email, password, role, profileData)
    setUser(userData)
    getUser(userData.id).then(setUserProfile)
  }

  const signOut = () => {
    logout()
    setUser(null)
    setUserProfile(null)
  }

  const value = {
    user,
    userProfile,
    loading,
    signIn,
    signUp,
    signOut
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
