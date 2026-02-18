/**
 * Quiz page - multiple choice, submit to Firestore
 */
import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { addQuizResult, getQuizHistory } from '../db/localDB'
import { SAMPLE_SUBJECTS, getQuizForModule } from '../data/subjects'
import { useProgress } from '../hooks/useProgress'
import { checkAndAwardBadges } from '../services/badgeService'

export default function Quiz() {
  const { subjectId, moduleId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const uid = user?.id || user?.uid

  const subject = SAMPLE_SUBJECTS.find((s) => s.id === subjectId)
  const module = subject?.modules?.find((m) => m.id === moduleId)
  const questions = getQuizForModule(moduleId)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(null)
  const [loading, setLoading] = useState(false)

  const currentQuestion = questions[currentIndex]
  const isLast = currentIndex === questions.length - 1

  const handleAnswer = (optionIndex) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }))
    if (!isLast) {
      setCurrentIndex((i) => i + 1)
    }
  }

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== questions.length) return
    setLoading(true)
    const correct = questions.filter(
      (q) => answers[q.id] === q.correct
    ).length
    const percent = Math.round((correct / questions.length) * 100)
    setScore(percent)

    try {
      if (uid) {
        await addQuizResult(uid, {
          moduleId,
          score: percent,
          answers: Object.entries(answers).map(([qId, opt]) => ({
            questionId: qId,
            selected: opt,
          })),
        })
        // Add quiz score to progress tracking
        addQuizScore(uid, subjectId, percent)

        // Dispatch lightweight event so other parts (Dashboard) can refresh
        try {
          window.dispatchEvent(new CustomEvent('eduverse:quiz-submitted', { detail: { userId: uid } }))
        } catch (e) {
          // ignore - non-critical
        }

        // Check and award badges after quiz completion
        try {
          const quizAttempts = await getQuizHistory(uid)
          const progressKey = `progress_${uid}`
          const allProgress = JSON.parse(localStorage.getItem(progressKey) || '{}')
          const subjectProgress = allProgress[subjectId] || { completedSubtopics: [] }
          const completedSubtopics = subjectProgress.completedSubtopics || []
          
          // Check for new badges (non-blocking)
          checkAndAwardBadges(uid, quizAttempts, completedSubtopics)
        } catch (badgeError) {
          console.error('Error checking badges:', badgeError)
        }
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
      setSubmitted(true)
    }
  }

  if (!subject || !module) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/60">Quiz not found</p>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 max-w-md text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Quiz Complete!</h2>
          <div
            className={`text-6xl font-bold mb-4 ${
              score >= 70 ? 'text-green-400' : 'text-amber-400'
            }`}
          >
            {score}%
          </div>
          <p className="text-white/60 mb-6">
            {score >= 70
              ? 'Great job! You passed.'
              : 'Keep studying and try again.'}
          </p>
          <Link
            to={`/subject/${subjectId}`}
            className="inline-block px-6 py-3 rounded-xl bg-neon-blue font-semibold hover:opacity-90"
          >
            Back to Subject
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-bg p-6">
      <Link
        to={`/subject/${subjectId}/module/${moduleId}`}
        className="inline-flex items-center gap-2 text-neon-blue mb-6 hover:underline"
      >
        ← Back to Module
      </Link>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card p-8 max-w-2xl mx-auto"
      >
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-bold text-white">
            Quiz: {module.title}
          </h1>
          <span className="text-white/60">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-lg text-white mb-6">{currentQuestion.question}</h2>
            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className={`w-full p-4 rounded-xl text-left border transition-all ${
                    answers[currentQuestion.id] === idx
                      ? 'border-neon-blue bg-neon-blue/20 text-white'
                      : 'border-white/10 bg-white/5 text-white/80 hover:border-white/20'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            disabled={currentIndex === 0}
            className="px-4 py-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 disabled:opacity-30"
          >
            Previous
          </button>
          {isLast ? (
            <button
              onClick={handleSubmit}
              disabled={
                Object.keys(answers).length !== questions.length || loading
              }
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple font-semibold disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Quiz'}
            </button>
          ) : (
            <button
              onClick={() => setCurrentIndex((i) => i + 1)}
              disabled={answers[currentQuestion.id] === undefined}
              className="px-6 py-2 rounded-lg bg-neon-blue/20 border border-neon-blue/50 text-neon-blue"
            >
              Next
            </button>
          )}
        </div>
      </motion.div>
    </div>
  )
}
