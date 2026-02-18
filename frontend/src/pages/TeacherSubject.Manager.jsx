/**
 * Teacher Subject Manager - Enable/Disable Subjects
 * Part of Teacher Dashboard
 */
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SAMPLE_SUBJECTS } from '../data/subjects'
import { 
  getSubjectsWithStatus, 
  toggleSubjectVisibility,
  isSubjectActive
} from '../db/localDB'

export default function TeacherSubjectManager({ onUpdate }) {
  const [subjects, setSubjects] = useState([])
  const [filter, setFilter] = useState('all') // all, active, disabled
  const [loading, setLoading] = useState(false)

  // Load subjects with their status
  useEffect(() => {
    const loadSubjects = () => {
      try {
        const subjectStatus = getSubjectsWithStatus()
        const subjectsWithStatus = SAMPLE_SUBJECTS.map(subject => ({
          ...subject,
          isActive: subjectStatus[subject.id] !== false // Default to true
        }))
        setSubjects(subjectsWithStatus)
      } catch (error) {
        console.error('Error loading subjects:', error)
        // Fallback to default
        setSubjects(SAMPLE_SUBJECTS.map(s => ({ ...s, isActive: true })))
      }
    }
    loadSubjects()
  }, [])

  // Filter subjects based on status
  const filteredSubjects = subjects.filter(subject => {
    if (filter === 'active') return subject.isActive !== false
    if (filter === 'disabled') return subject.isActive === false
    return true
  })

  // Toggle subject visibility
  const handleToggle = async (subjectId, currentStatus) => {
    setLoading(true)
    try {
      const newStatus = currentStatus !== false // Toggle: if currently undefined/true, set to false
      await toggleSubjectVisibility(subjectId, newStatus)
      
      // Update local state
      setSubjects(prev => prev.map(s => 
        s.id === subjectId ? { ...s, isActive: newStatus } : s
      ))
      
      // Notify parent to refresh
      if (onUpdate) onUpdate()
    } catch (error) {
      console.error('Error toggling subject:', error)
    } finally {
      setLoading(false)
    }
  }

  // Get stats
  const stats = {
    total: subjects.length,
    active: subjects.filter(s => s.isActive !== false).length,
    disabled: subjects.filter(s => s.isActive === false).length
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Subject Manager</h2>
        <p className="text-white/60">Enable or disable subjects for students</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <FilterButton 
          active={filter === 'all'} 
          onClick={() => setFilter('all')}
          label={`All (${stats.total})`}
        />
        <FilterButton 
          active={filter === 'active'} 
          onClick={() => setFilter('active')}
          label={`Active (${stats.active})`}
        />
        <FilterButton 
          active={filter === 'disabled'} 
          onClick={() => setFilter('disabled')}
          label={`Disabled (${stats.disabled})`}
        />
      </div>

      {/* Subject List */}
      <div className="space-y-4">
        {filteredSubjects.map((subject, index) => (
          <motion.div
            key={subject.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`glass-card p-5 flex items-center justify-between ${
              subject.isActive === false ? 'opacity-60' : ''
            }`}
            style={{ borderLeft: `4px solid ${subject.isActive !== false ? subject.color : '#666'}` }}
          >
            <div className="flex items-center gap-4">
              <div className="text-3xl">{subject.icon}</div>
              <div>
                <h3 className="text-lg font-semibold text-white">{subject.title}</h3>
                <p className="text-sm text-white/50">{subject.description}</p>
                <div className="flex gap-3 mt-1 text-xs text-white/40">
                  <span>{subject.modules?.length || 0} modules</span>
                  <span>•</span>
                  <span>{subject.prerequisites || 'No prerequisites'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Status Badge */}
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                subject.isActive !== false 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {subject.isActive !== false ? 'Active' : 'Disabled'}
              </span>

              {/* Toggle Button */}
              <button
                onClick={() => handleToggle(subject.id, subject.isActive)}
                disabled={loading}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  subject.isActive !== false
                    ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400'
                    : 'bg-green-500/20 hover:bg-green-500/30 text-green-400'
                }`}
              >
                {subject.isActive !== false ? 'Disable' : 'Enable'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredSubjects.length === 0 && (
        <div className="text-center py-8 text-white/40">
          No subjects found in this category
        </div>
      )}
    </div>
  )
}

// Filter Button Component
function FilterButton({ active, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
        active
          ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30'
          : 'bg-white/5 text-white/60 hover:bg-white/10'
      }`}
    >
      {label}
    </button>
  )
}
