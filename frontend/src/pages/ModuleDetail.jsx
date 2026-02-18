/**
 * Module detail - content + mark complete + quiz button
 */
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { updateUserProgress } from '../db/localDB'
import { SAMPLE_SUBJECTS } from '../data/subjects'
import { DIFFICULTY_LABELS } from '../utils/constants'
import { useProgress } from '../hooks/useProgress'

export default function ModuleDetail() {
  const { subjectId, moduleId } = useParams()
  const navigate = useNavigate()
  const { user, userProfile } = useAuth()
  const [marking, setMarking] = useState(false)

  const subject = SAMPLE_SUBJECTS.find((s) => s.id === subjectId)
  const module = subject?.modules?.find((m) => m.id === moduleId)
  const progress = userProfile?.progress || {}
  const isCompleted = progress[moduleId]?.completed

  const handleMarkComplete = async () => {
    if (!user || isCompleted) return
    setMarking(true)
    try {
      await updateUserProgress(user.id, moduleId, true)
      // Mark all subtopics as completed for progress tracking
      module.subtopics?.forEach((subtopic, index) => {
        const subtopicId = `${moduleId}-subtopic-${index}`
        markSubtopicCompleted(subtopicId)
      })
      // Refresh would happen via AuthContext - for now we navigate
      // In production, userProfile would update from localDB listener
    } catch (err) {
      console.error(err)
    } finally {
      setMarking(false)
    }
  }

  if (!subject || !module) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/60">Module not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <Link
        to={`/subject/${subjectId}`}
        className="inline-flex items-center gap-2 text-neon-blue mb-6 hover:underline"
      >
        ← Back to {subject.title}
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 mb-8"
      >
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">{module.title}</h1>
            <div className="flex gap-3 mt-2 text-sm text-white/60">
              <span>{module.estimatedTime} min</span>
              <span>•</span>
              <span>{DIFFICULTY_LABELS[module.difficulty]}</span>
            </div>
          </div>
          {isCompleted && (
            <span className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 border border-green-500/30">
              ✓ Completed
            </span>
          )}
        </div>

        <div className="mt-8 prose prose-invert max-w-none">
          <p className="text-white/80 leading-relaxed">{module.description}</p>

          {/* Subtopics Section */}
          {module.subtopics && module.subtopics.length > 0 && (
            <div className="mt-6 p-6 rounded-xl bg-white/5 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">
                Module Topics
              </h3>
              <div className="space-y-4">
                {module.subtopics.map((subtopic, index) => (
                  <div key={index} className="border-l-2 border-neon-blue/50 pl-4">
                    <h4 className="text-white font-medium mb-2">{subtopic.title}</h4>
                    <p className="text-white/70 text-sm">{subtopic.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 p-6 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-3">
              Learning Content
            </h3>
            <p className="text-white/70">
              This is placeholder content for the module. In production, you
              would load rich content (videos, articles, interactive exercises)
              here. The architecture supports AI tutor integration and VR mode
              for immersive learning.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          {!isCompleted && (
            <button
              onClick={handleMarkComplete}
              disabled={marking}
              className="px-6 py-3 rounded-xl bg-neon-blue/20 border border-neon-blue/50 text-neon-blue hover:bg-neon-blue/30 transition-colors disabled:opacity-50"
            >
              {marking ? 'Marking...' : 'Mark as Complete'}
            </button>
          )}
          <Link
            to={`/subject/${subjectId}/module/${moduleId}/quiz`}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple font-semibold hover:opacity-90 transition-opacity"
          >
            Take Quiz
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
