/**
 * Subject portal card - floating 3D-style cube representation
 */
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useProgress } from '../hooks/useProgress'

export function SubjectPortal({ subject, index, completedCount = 0 }) {
  const { user } = useAuth()
  const uid = user?.id || user?.uid
  const { progress: progressData } = useProgress(uid, subject.id)
  const total = subject.modules?.length || 0
  const progress = total > 0 ? (completedCount / total) * 100 : 0
  const totalSubtopics = subject.modules?.reduce((sum, module) => sum + (module.subtopics?.length || 0), 0) || 0

  return (
    <Link to={`/subject/${subject.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        whileHover={{ y: -8, scale: 1.02 }}
        className="glass-card-hover p-6 rounded-2xl group relative overflow-hidden"
        style={{
          borderLeft: `4px solid ${subject.color || '#00d4ff'}`,
        }}
      >
        {/* Background Image */}
        {subject.image && (
          <div
            className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"
            style={{
              backgroundImage: `url(${subject.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        )}

        <div className="relative z-10">
          <div className="text-4xl mb-3 opacity-80 group-hover:scale-110 transition-transform">
            {subject.icon}
          </div>
          <h3 className="text-xl font-bold text-white mb-1">{subject.title}</h3>
          <p className="text-sm text-white/60 mb-2">{subject.description}</p>

          {/* Prerequisites */}
          {subject.prerequisites && subject.prerequisites !== 'None' && (
            <p className="text-xs text-white/40 mb-3">
              Prerequisites: {subject.prerequisites}
            </p>
          )}

          {/* Module and Subtopic Count */}
          <div className="flex items-center justify-between text-xs text-white/50 mb-4">
            <span>{total} modules</span>
            <span>{totalSubtopics} subtopics</span>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressData.completionPercentage}%` }}
                transition={{ duration: 0.8 }}
                className="h-full rounded-full"
                style={{ backgroundColor: subject.color }}
              />
            </div>
            <span className="text-xs text-white/60">
              {progressData.completionPercentage}%
            </span>
          </div>

          {/* Quiz Score */}
          {progressData.averageQuizScore > 0 && (
            <div className="text-xs text-white/50 mt-1">
              Avg Quiz: {progressData.averageQuizScore}%
            </div>
          )}
        </div>
      </motion.div>
    </Link>
  )
}
