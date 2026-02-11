/**
 * Daily streak tracker - counts consecutive learning days
 */
import { useState, useEffect } from 'react'

const STREAK_KEY = 'eduverse-streak'
const LAST_ACTIVE_KEY = 'eduverse-last-active'

function getToday() {
  return new Date().toDateString()
}

export function useStreak() {
  const [streak, setStreak] = useState(0)

  useEffect(() => {
    const today = getToday()
    const lastActive = localStorage.getItem(LAST_ACTIVE_KEY)
    const savedStreak = parseInt(localStorage.getItem(STREAK_KEY) || '0', 10)

    if (!lastActive) {
      // First visit
      setStreak(1)
      localStorage.setItem(STREAK_KEY, '1')
      localStorage.setItem(LAST_ACTIVE_KEY, today)
    } else if (lastActive === today) {
      setStreak(savedStreak)
    } else {
      const last = new Date(lastActive)
      const now = new Date()
      const diffDays = Math.floor((now - last) / (1000 * 60 * 60 * 24))

      if (diffDays === 1) {
        const newStreak = savedStreak + 1
        setStreak(newStreak)
        localStorage.setItem(STREAK_KEY, String(newStreak))
      } else if (diffDays > 1) {
        setStreak(1)
        localStorage.setItem(STREAK_KEY, '1')
      }
      localStorage.setItem(LAST_ACTIVE_KEY, today)
    }
  }, [])

  return streak
}
