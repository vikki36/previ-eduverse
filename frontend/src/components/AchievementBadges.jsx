import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { evaluateAndSaveBadges, getBadgesForUser } from '../services/badgeService'

export function AchievementBadges({ user: userProp }) {
  const { user: authUser } = useAuth()
  const user = userProp || authUser
  const [badges, setBadges] = useState([])

  useEffect(() => {
    const uid = user?.id || user?.uid
    if (!user || !uid) return
    try {
      const res = evaluateAndSaveBadges(uid)
      setBadges(res.badges || [])
    } catch (e) {
      console.error('AchievementBadges load error', e)
      const stored = getBadgesForUser(uid)
      setBadges(stored.badges || [])
    }
  }, [user && (user.id || user.uid)])

  if (!badges || badges.length === 0) {
    return (
      <div className="px-6 py-6">
        <div className="glass-card p-6 max-w-2xl">
          <h3 className="text-lg font-semibold text-white">Achievements</h3>
          <p className="text-sm text-white/60 mt-2">No badges yet. Keep learning!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 max-w-2xl"
      >
        <h3 className="text-lg font-semibold text-white mb-4">🏆 Your Achievements</h3>
        <div className="flex flex-wrap gap-3">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.id}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.05 * i }}
              className="flex items-center gap-3 bg-white/3 rounded-lg px-3 py-2"
              title={badge.description}
            >
              <div className="text-2xl">{badge.icon}</div>
              <div>
                <div className="font-semibold text-white">{badge.name}</div>
                <div className="text-xs text-white/60">{badge.description} • {badge.earnedDate ? new Date(badge.earnedDate).toLocaleDateString() : ''}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default AchievementBadges
