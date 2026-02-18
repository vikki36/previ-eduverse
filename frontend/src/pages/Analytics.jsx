/**
 * Analytics page - progress, quiz scores, learning activity
 */
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { getQuizHistory } from '../db/localDB'
import { SAMPLE_SUBJECTS } from '../data/subjects'

export default function Analytics() {
  const { user, userProfile } = useAuth()
  const [quizHistory, setQuizHistory] = useState([])

  const progress = userProfile?.progress || {}

  const totalModules = SAMPLE_SUBJECTS.reduce(
    (acc, s) => acc + (s.modules?.length || 0),
    0
  )
  const completedModules = Object.values(progress).filter(
    (p) => p?.completed
  ).length
  const startedModules = Object.keys(progress).length

  useEffect(() => {
    const uid = user?.uid || userProfile?.id
    if (uid) {
      getQuizHistory(uid)
        .then(setQuizHistory)
        .catch(() => setQuizHistory([]))
    }
  }, [user?.uid, userProfile?.id])

  const quizScores = quizHistory
    .map((q) => q.score)
    .filter((s) => typeof s === 'number')
  const avgScore =
    quizScores.length > 0
      ? Math.round(
          quizScores.reduce((a, b) => a + b, 0) / quizScores.length
        )
      : 0

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-neon-blue mb-6 hover:underline"
      >
        ← Back to Dashboard
      </Link>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl"
      >
        <h1 className="text-3xl font-bold text-white mb-8">Analytics</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-card p-6">
            <p className="text-white/60 text-sm mb-1">Modules Started</p>
            <p className="text-3xl font-bold text-neon-blue">{startedModules}</p>
          </div>
          <div className="glass-card p-6">
            <p className="text-white/60 text-sm mb-1">Modules Completed</p>
            <p className="text-3xl font-bold text-green-400">
              {completedModules} / {totalModules}
            </p>
          </div>
          <div className="glass-card p-6">
            <p className="text-white/60 text-sm mb-1">Quiz Average</p>
            <p className="text-3xl font-bold text-neon-purple">{avgScore}%</p>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold text-white mb-4">
            Learning Activity
          </h2>
          {quizHistory.length > 0 ? (
            <div className="space-y-4">
              {quizHistory.slice(0, 10).map((quiz, i) => (
                <div
                  key={quiz.id || i}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5"
                >
                  <div>
                    <p className="text-white font-medium">
                      Module: {quiz.moduleId}
                    </p>
                    <p className="text-sm text-white/50">
                      {quiz.submittedAt?.toDate?.()?.toLocaleString() ||
                        'Recently'}
                    </p>
                  </div>
                  <span
                    className={`font-bold ${
                      quiz.score >= 70 ? 'text-green-400' : 'text-amber-400'
                    }`}
                  >
                    {quiz.score}%
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white/50">
              No quiz attempts yet. Complete modules and take quizzes to see your
              activity here.
            </p>
          )}
        </div>
      </motion.div>
    </div>
  )
}
