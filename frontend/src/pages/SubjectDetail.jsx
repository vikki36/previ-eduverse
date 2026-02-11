/**
 * Subject detail - module list with progress
 */
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { SAMPLE_SUBJECTS } from '../data/subjects'
import { DIFFICULTY_LABELS } from '../utils/constants'

export default function SubjectDetail() {
  const { subjectId } = useParams()
  const { userProfile } = useAuth()

  const subject = SAMPLE_SUBJECTS.find((s) => s.id === subjectId)
  const progress = userProfile?.progress || {}

  if (!subject) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/60">Subject not found</p>
      </div>
    )
  }

  const completedCount = (subject.modules || []).filter(
    (m) => progress[m.id]?.completed
  ).length
  const total = subject.modules?.length || 0

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-neon-blue mb-6 hover:underline"
      >
        ← Back to Dashboard
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 mb-8"
        style={{ borderLeft: `4px solid ${subject.color}` }}
      >
        <div className="text-5xl mb-4">{subject.icon}</div>
        <h1 className="text-3xl font-bold text-white">{subject.title}</h1>
        <p className="text-white/60 mt-2">{subject.description}</p>
        <div className="mt-4 flex items-center gap-4">
          <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden max-w-xs">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(completedCount / total) * 100}%` }}
              transition={{ duration: 0.8 }}
              className="h-full rounded-full"
              style={{ backgroundColor: subject.color }}
            />
          </div>
          <span className="text-white/60">{completedCount}/{total} completed</span>
        </div>
      </motion.div>

      <h2 className="text-xl font-semibold text-white mb-4">Modules</h2>
      <div className="space-y-4">
        {subject.modules?.map((module, i) => {
          const isCompleted = progress[module.id]?.completed
          return (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={`/subject/${subjectId}/module/${module.id}`}>
                <div
                  className="glass-card-hover p-6 flex items-center justify-between group"
                  style={{
                    borderLeft: `4px solid ${isCompleted ? '#22c55e' : subject.color}`,
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      {isCompleted ? '✓' : (i + 1)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {module.title}
                      </h3>
                      <p className="text-sm text-white/50">
                        {module.description} • {module.estimatedTime} min •{' '}
                        {DIFFICULTY_LABELS[module.difficulty] || module.difficulty}
                      </p>
                    </div>
                  </div>
                  <span className="text-neon-blue opacity-0 group-hover:opacity-100 transition-opacity">
                    Open →
                  </span>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
