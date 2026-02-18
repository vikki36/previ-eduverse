/**
 * Teacher Subtopic Manager - Add/Edit Subtopics
 * Part of Teacher Dashboard
 */
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SAMPLE_SUBJECTS } from '../data/subjects'
import { saveTeacherContentLog } from '../db/localDB'

// Local storage key for custom subtopics
const CUSTOM_SUBTOPICS_KEY = 'eduverse_custom_subtopics'

export default function TeacherSubtopicManager({ onUpdate }) {
  const [subjects] = useState(SAMPLE_SUBJECTS)
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [selectedModule, setSelectedModule] = useState(null)
  const [customSubtopics, setCustomSubtopics] = useState({})
  const [isAdding, setIsAdding] = useState(false)
  const [newSubtopic, setNewSubtopic] = useState({
    title: '',
    content: '',
    videoUrl: '',
    type: 'text' // text, video, interactive
  })

  // Load custom subtopics from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CUSTOM_SUBTOPICS_KEY)
      if (stored) {
        setCustomSubtopics(JSON.parse(stored))
      }
    } catch (error) {
      console.error('Error loading custom subtopics:', error)
    }
  }, [])

  // Save custom subtopics to localStorage
  const saveCustomSubtopics = (newSubtopics) => {
    try {
      localStorage.setItem(CUSTOM_SUBTOPICS_KEY, JSON.stringify(newSubtopics))
      setCustomSubtopics(newSubtopics)
    } catch (error) {
      console.error('Error saving custom subtopics:', error)
    }
  }

  // Get subtopics for a module (custom + default)
  const getModuleSubtopics = (subjectId, moduleId) => {
    const defaultSubtopics = subjects
      .find(s => s.id === subjectId)
      ?.modules?.find(m => m.id === moduleId)
      ?.subtopics || []
    
    const custom = customSubtopics[`${subjectId}_${moduleId}`] || []
    
    return { default: defaultSubtopics, custom }
  }

  // Add new subtopic
  const handleAddSubtopic = () => {
    if (!selectedModule || !newSubtopic.title.trim()) return

    const key = `${selectedSubject.id}_${selectedModule.id}`
    const updatedSubtopics = {
      ...customSubtopics,
      [key]: [
        ...(customSubtopics[key] || []),
        {
          ...newSubtopic,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString()
        }
      ]
    }

    saveCustomSubtopics(updatedSubtopics)
    
    // Log the action
    saveTeacherContentLog(
      'Added subtopic',
      `${selectedSubject.title} > ${selectedModule.title} > ${newSubtopic.title}`,
      { type: newSubtopic.type }
    )

    // Reset form
    setNewSubtopic({
      title: '',
      content: '',
      videoUrl: '',
      type: 'text'
    })
    setIsAdding(false)

    if (onUpdate) onUpdate()
  }

  // Delete custom subtopic
  const handleDeleteSubtopic = (subtopicId) => {
    if (!selectedModule) return

    const key = `${selectedSubject.id}_${selectedModule.id}`
    const updatedSubtopics = {
      ...customSubtopics,
      [key]: (customSubtopics[key] || []).filter(st => st.id !== subtopicId)
    }

    saveCustomSubtopics(updatedSubtopics)
    
    // Log the action
    saveTeacherContentLog(
      'Deleted subtopic',
      `${selectedSubject.title} > ${selectedModule.title}`,
      { subtopicId }
    )

    if (onUpdate) onUpdate()
  }

  // Get all modules from selected subject
  const modules = selectedSubject?.modules || []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Subtopic Manager</h2>
        <p className="text-white/60">Add learning content to modules</p>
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
              {modules.map(module => (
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
                  <p className="text-xs text-white/40">{module.subtopics?.length || 0} subtopics</p>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-white/40 text-center py-8">Select a subject first</p>
          )}
        </div>

        {/* Subtopic Management */}
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Subtopics</h3>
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
              {/* Default Subtopics */}
              {getModuleSubtopics(selectedSubject.id, selectedModule.id).default.map((subtopic, idx) => (
                <div key={`default-${idx}`} className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">{subtopic.title}</p>
                      <p className="text-xs text-white/40">Default content</p>
                    </div>
                    <span className="text-xs px-2 py-1 rounded bg-blue-500/20 text-blue-400">
                      Default
                    </span>
                  </div>
                </div>
              ))}

              {/* Custom Subtopics */}
              {getModuleSubtopics(selectedSubject.id, selectedModule.id).custom.map(subtopic => (
                <div key={subtopic.id} className="p-3 rounded-lg bg-neon-blue/10 border border-neon-blue/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">{subtopic.title}</p>
                      <p className="text-xs text-white/40">
                        Type: {subtopic.type}
                        {subtopic.videoUrl && ' • Video'}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteSubtopic(subtopic.id)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white/40 text-center py-8">Select a module to view subtopics</p>
          )}
        </div>
      </div>

      {/* Add Subtopic Form Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 w-full max-w-md"
          >
            <h3 className="text-xl font-bold text-white mb-4">Add New Subtopic</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white/60 text-sm mb-1">Title</label>
                <input
                  type="text"
                  value={newSubtopic.title}
                  onChange={(e) => setNewSubtopic({ ...newSubtopic, title: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white"
                  placeholder="Enter subtopic title"
                />
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-1">Content</label>
                <textarea
                  value={newSubtopic.content}
                  onChange={(e) => setNewSubtopic({ ...newSubtopic, content: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white h-24"
                  placeholder="Enter learning content"
                />
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-1">Type</label>
                <select
                  value={newSubtopic.type}
                  onChange={(e) => setNewSubtopic({ ...newSubtopic, type: e.target.value })}
                  className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white"
                >
                  <option value="text">Text</option>
                  <option value="video">Video</option>
                  <option value="interactive">Interactive</option>
                </select>
              </div>

              {newSubtopic.type === 'video' && (
                <div>
                  <label className="block text-white/60 text-sm mb-1">YouTube URL</label>
                  <input
                    type="text"
                    value={newSubtopic.videoUrl}
                    onChange={(e) => setNewSubtopic({ ...newSubtopic, videoUrl: e.target.value })}
                    className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white"
                    placeholder="Enter YouTube URL"
                  />
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setIsAdding(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-white/5 text-white hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSubtopic}
                className="flex-1 px-4 py-2 rounded-lg bg-neon-blue text-white font-medium hover:bg-neon-blue/80"
              >
                Add Subtopic
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
