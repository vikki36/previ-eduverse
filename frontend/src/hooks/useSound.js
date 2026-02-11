/**
 * Sound ambience toggle - future: ambient space sounds
 */
import { useState, useEffect } from 'react'

const SOUND_KEY = 'eduverse-sound'

export function useSound() {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(SOUND_KEY) === 'true'
    }
    return false
  })

  useEffect(() => {
    localStorage.setItem(SOUND_KEY, enabled ? 'true' : 'false')
  }, [enabled])

  const toggle = () => setEnabled((e) => !e)

  return { enabled, toggle }
}
