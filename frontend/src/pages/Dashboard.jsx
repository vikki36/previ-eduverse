/**
 * 3D Dashboard - Subject portal grid with Three.js background
 */
import { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useIsMobile } from '../hooks/useIsMobile'
import { useTheme } from '../hooks/useTheme'
import { useStreak } from '../hooks/useStreak'
import { useSound } from '../hooks/useSound'
import { Scene3D } from '../three/Scene3D'
import { SubjectPortal } from '../components/SubjectPortal'
import { AchievementBadges } from '../components/AchievementBadges'
import { SAMPLE_SUBJECTS } from '../data/subjects'
import { getUnlockedAchievements } from '../data/achievements'
import { getUserProgress, saveUserProgress } from '../db/localDB'

export default function Dashboard() {
  const { user, userProfile, signOut } = useAuth()
  const isMobile = useIsMobile()
  const { dark, toggleTheme } = useTheme()
  const streak = useStreak()
  const { enabled: soundEnabled, toggle: toggleSound } = useSound()

  const [progress, setProgress] = useState({})

  useEffect(() => {
    if (user) {
      const uid = user?.id || user?.uid
      getUserProgress(uid).then(setProgress)
    }
  }, [user])

  useEffect(() => {
    // Refresh progress when a quiz is submitted elsewhere in the app
    const handler = (e) => {
      const uid = user?.id || user?.uid
      const sender = e?.detail?.userId
      if (uid && (!sender || sender === uid)) {
        getUserProgress(uid).then(setProgress).catch(() => {})
      }
    }
    window.addEventListener('eduverse:quiz-submitted', handler)
    return () => window.removeEventListener('eduverse:quiz-submitted', handler)
  }, [user])

  const progressBySubject = useMemo(() => {
    const progress = userProfile?.progress || {}
    const bySubject = {}
    SAMPLE_SUBJECTS.forEach((s) => {
      const completed = (s.modules || []).filter(
        (m) => progress[m.id]?.completed
      ).length
      bySubject[s.id] = completed
    })
    return bySubject
  }, [userProfile?.progress])

  const totalModules = SAMPLE_SUBJECTS.reduce(
    (acc, s) => acc + (s.modules?.length || 0),
    0
  )
  const completedModules = Object.values(progressBySubject).reduce(
    (a, b) => a + b,
    0
  )
  const overallProgress =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0

  const quizCount = userProfile?.quizzes?.length || 0
  const achievements = useMemo(
    () =>
      getUnlockedAchievements({
        completed: completedModules,
        quizCount,
        perfectQuiz: false,
        streak,
      }),
    [completedModules, quizCount, streak]
  )

  return (
    <div className="min-h-screen relative">
      {/* 3D Background - disabled on mobile for performance */}
      {!isMobile && <Scene3D />}

      {/* UI Layer */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Glass header */}
        <header className="glass-card border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">EduVerse</h1>
            <p className="text-sm text-white/60">
              {userProfile?.email} • {userProfile?.role}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/20 text-amber-400" title="Daily streak">
              🔥 {streak}
            </div>
            {achievements.slice(0, 3).map((a) => (
              <span key={a.id} className="text-lg" title={a.label}>{a.icon}</span>
            ))}
            <button
              onClick={toggleSound}
              className={`p-2 rounded-lg transition-colors ${soundEnabled ? 'bg-neon-blue/20' : 'bg-white/5 hover:bg-white/10'}`}
              aria-label="Sound"
              title="Sound ambience"
            >
              {soundEnabled ? '🔊' : '🔇'}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              aria-label="Toggle theme"
            >
              {dark ? '🌙' : '☀️'}
            </button>
            <Link
              to="/analytics"
              className="px-4 py-2 rounded-lg bg-white/5 hover:bg-neon-blue/20 border border-white/10 transition-colors text-sm"
            >
              Analytics
            </Link>
            <button
              onClick={signOut}
              className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors text-sm"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Progress indicator */}
        <div className="px-6 py-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 max-w-2xl"
          >
            <h2 className="text-lg font-semibold text-white mb-2">
              Your Progress
            </h2>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${overallProgress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-neon-blue to-neon-purple"
                />
              </div>
              <span className="text-neon-blue font-bold">
                {completedModules}/{totalModules} modules
              </span>
            </div>
          </motion.div>
        </div>

        {/* Subject portal grid */}
        <main className="flex-1 px-6 pb-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            Explore Subjects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SAMPLE_SUBJECTS.map((subject, i) => (
              <SubjectPortal
                key={subject.id}
                subject={subject}
                index={i}
                completedCount={progressBySubject[subject.id] || 0}
              />
            ))}
          </div>
        </main>
        {/* Achievement badges (non-blocking, reads localStorage only) */}
        <div>
          <AchievementBadges user={user} />
        </div>
      </div>
    </div>
  )
}
