/**
 * Teacher Quiz Manager - Add/Edit Quiz Questions
 * Part of Teacher Dashboard
 */
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SAMPLE_SUBJECTS, SAMPLE_QUIZZES } from '../data/subjects'
import { saveTeacherContentLog } from '../db/localDB'

// Local storage key for custom quizzes
const CUSTOM_QUIZZES_KEY = 'eduverse_custom_quizzes'

export default function TeacherQuizManager({ onUpdate }) {
  const [subjects] = useState(SAMPLE_SUBJECTS)
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [selectedModule, setSelectedModule] = useState(null)
  const [customQuizzes, setCustomQuizzes] = useState({})
  const [isAdding, setIsAdding] = useState(false)
  const [newQuestion, setNewQuestion] = useState({
    question: '',
    options: ['', '', '', ''],
    correct: 0,
    explanation: ''
  })

  // Load custom quizzes from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CUSTOM_QUIZZES_KEY)
      if (stored) {
        setCustomQuizzes(JSON.parse(stored))
      }
    } catch (error) {
      console.error('Error loading custom quizzes:', error)
    }
  }, [])

  // Save custom quizzes to localStorage
  const saveCustomQuizzes = (newQuizzes) => {
    try {
      localStorage.setItem(CUSTOM_QUIZZES_KEY, JSON.stringify(newQuizzes))
      setCustomQuizzes(newQuizzes)
    } catch (error) {
      console.error('Error saving custom quizzes:', error)
    }
  }

  // Get quiz questions for a module
  const getQuizQuestions = (moduleId) => {
    const defaultQuestions = SAMPLE_QUIZZES[moduleId] || []
    const custom = customQuizzes[moduleId] || []
    return { default: defaultQuestions, custom }
  }

  // Add new question
  const handleAddQuestion = () => {
    if (!selectedModule || !newQuestion.question.trim()) return

    const moduleId = selectedModule.id
    const updatedQuizzes = {
      ...customQuizzes,
      [moduleId]: [
        ...(customQuizzes[moduleId] || []),
        {
          ...newQuestion,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString()
        }
      ]
    }

    saveCustomQuizzes(updatedQuizzes)
    
    // Log the action
    saveTeacherContentLog(
      'Added quiz question',
      `${selectedSubject.title} > ${selectedModule.title}`,
      { question: newQuestion.question.substring(0, 50) }
    )

    // Reset form
    setNewQuestion({
      question: '',
      options: ['', '', '', ''],
      correct: 0,
      explanation: ''
    })
    setIsAdding(false)

    if (onUpdate) onUpdate()
  }

  // Delete custom question
  const handleDeleteQuestion = (questionId) => {
    if (!selectedModule) return

    const moduleId = selectedModule.id
    const updatedQuizzes = {
      ...customQuizzes,
      [moduleId]: (customQuizzes[moduleId] || []).filter(q => q.id !== questionId)
    }

    saveCustomQuizzes(updatedQuizzes)
    
    // Log the action
    saveTeacherContentLog(
      'Deleted quiz question',
      `${selectedSubject.title} > ${selectedModule.title}`,
      { questionId }
    )

    if (onUpdate) onUpdate()
  }

  // Update option text
  const updateOption = (index, value) => {
    const newOptions = [...newQuestion.options]
    newOptions[index] = value
    setNewQuestion({ ...newQuestion, options: newOptions })
  }

  // Get all modules from selected subject
  const modules = selectedSubject?.modules || []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Quiz Manager</h2>
        <p className="text-white/60">Add or edit quiz questions for modules</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject Selection */}
        <div className="glass-card p-4">
          <h3 className="text-lg font-semibold text-white mb-4">Select Subject</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {subjects.map(subject => (
              <button
                key={subject.id}
                onClick={() => {
                  setSelectedSubject(subject)
                  setSelectedModule(null)
                }}
                className={`w-full text-left p-3 rounded-lg transition-colors ${
                  selectedSubject?.id === subject.id
                    ? 'bg-neon-blue/20 border border-neon-blue/30'
                    : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{subject.icon}</span>
                  <div>
                    <p className="text-white font-medium">{subject.title}</p>
                    <p className="text-xs text-white/40">{subject.modules?.length || 0} modules</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Module Selection */}
        <div className="glass-card p-4">
          <h3 className="text-lg font-semibold text-white mb-4">Select Module</h3>
          {selectedSubject ? (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {modules.map(module => {
                const quizData = getQuizQuestions(module.id)
                const totalQuestions = (quizData.default?.length || 0) + (quizData.custom?.length || 0)
                return (
                  <button
                    key={module.id}
                    onClick={() => setSelectedModule(module)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedModule?.id === module.id
                        ? 'bg-neon-blue/20 border border-neon-blue/30'
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <p className="text-white font-medium">{module.title}</p>
                    <p className="text-xs text-white/40">{totalQuestions} questions</p>
                  </button>
                )
              })}
            </div>
          ) : (
            <p className="text-white/40 text-center py-8">Select a subject first</p>
          )}
        </div>

        {/* Question Management */}
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Questions</h3>
            {selectedModule && (
              <button
                onClick={() => setIsAdding(true)}
                className="px-3 py-1 rounded-lg bg-neon-blue/20 text-neon-blue text-sm hover:bg-neon-blue/30"
              >
                + Add
              </button>
            )}
          </div>

          {selectedModule ? (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {/* Default Questions */}
              {getQuizQuestions(selectedModule.id).default.map((q, idx) => (
                <div key={`default-${idx}`} className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <p className="text-white text-sm mb-2">{q.question}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded bg-blue-500/20 text-blue-400">
                      Default
                    </span>
                    <span className="text-xs text-white/40">
                      {q.options?.length || 0} options
                    </span>
                  </div>
                </div>
              ))}

              {/* Custom Questions */}
              {getQuizQuestions(selectedModule.id).custom.map(q => (
                <div key={q.id} className="p-3 rounded-lg bg-neon-blue/10 border border-neon-blue/20">
                  <p className="text-white text-sm mb-2">{q.question}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-1 rounded bg-green-500/20 text-green-400">
                      Custom
                    </span>
                    <button
                      onClick={() => handleDeleteQuestion(q.id)}
                      className="text-red-400 hover:text-red-300 text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white/40 text-center py-8">Select a module to view questions</p>
          )}
        </div>
      </div>

      {/* Add Question Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-xl font-bold text-white mb-4">Add New Question</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white/60 text-sm mb-1">Question</label>
                <textarea
                  value={newQuestion.question}
                  onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white h-20"
                  placeholder="Enter your question"
                />
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-2">Answer Options</label>
                <div className="space-y-2">
                  {newQuestion.options.map((opt, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="correct"
                        checked={newQuestion.correct === idx}
                        onChange={() => setNewQuestion({ ...newQuestion, correct: idx })}
                        className="w-4 h-4"
                      />
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => updateOption(idx, e.target.value)}
                        className="flex-1 p-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm"
                        placeholder={`Option ${idx + 1}`}
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-white/40 mt-1">Select the radio button for the correct answer</p>
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-1">Explanation (optional)</label>
                <textarea
                  value={newQuestion.explanation}
                  onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white h-20"
                  placeholder="Explain the correct answer"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setIsAdding(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-white/5 text-white hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={handleAddQuestion}
                className="flex-1 px-4 py-2 rounded-lg bg-neon-blue text-white font-medium hover:bg-neon-blue/80"
              >
                Add Question
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
