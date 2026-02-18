/**
 * Admin Content Control - Global content management
 * Enable/disable subjects, view teacher changes
 */
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SAMPLE_SUBJECTS } from '../data/subjects'
import { 
  getSubjectsWithStatus, 
  toggleSubjectVisibility,
  getTeacherContentLogs
} from '../db/localDB'

export default function AdminContentControl() {
  const [subjects, setSubjects] = useState([])
  const [teacherLogs, setTeacherLogs] = useState([])
  const [filter, setFilter] = useState('all') // all, active, disabled

  // Load data
  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    try {
      const subjectStatus = getSubjectsWithStatus()
      const subjectsWithStatus = SAMPLE_SUBJECTS.map(subject => ({
        ...subject,
        isActive: subjectStatus[subject.id] !== false
      }))
      setSubjects(subjectsWithStatus)

      // Load teacher logs
      const logs = getTeacherContentLogs()
      setTeacherLogs(logs.slice(-10).reverse())
    } catch (error) {
      console.error('Error loading data:', error)
    }
  }

  // Toggle subject visibility
  const handleToggle = (subjectId, currentStatus) => {
    const newStatus = !currentStatus
    toggleSubjectVisibility(subjectId, newStatus)
    loadData()
  }

  // Filter subjects
  const filteredSubjects = subjects.filter(subject => {
    if (filter === 'active') return subject.isActive
    if (filter === 'disabled') return !subject.isActive
    return true
  })

  // Stats
  const stats = {
    total: subjects.length,
    active: subjects.filter(s => s.isActive).length,
    disabled: subjects.filter(s => !s.isActive).length
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Content Control</h2>
        <p className="text-white/60">Manage platform content globally</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-white">{stats.total}</p>
          <p className="text-white/40 text-sm">Total Subjects</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-green-400">{stats.active}</p>
          <p className="text-white/40 text-sm">Active</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-red-400">{stats.disabled}</p>
          <p className="text-white/40 text-sm">Disabled</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        <FilterButton active={filter === 'all'} onClick={() => setFilter('all')} label={`All (${stats.total})`} />
        <FilterButton active={filter === 'active'} onClick={() => setFilter('active')} label={`Active (${stats.active})`} />
        <FilterButton active={filter === 'disabled'} onClick={() => setFilter('disabled')} label={`Disabled (${stats.disabled})`} />
      </div>

      {/* Subject Control */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Subject Visibility</h3>
        {filteredSubjects.map((subject, index) => (
          <motion.div
            key={subject.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="glass-card p-4 flex items-center justify-between"
            style={{ borderLeft: `4px solid ${subject.isActive ? subject.color : '#666'}` }}
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{subject.icon}</span>
              <div>
                <p className="text-white font-medium">{subject.title}</p>
                <p className="text-white/40 text-sm">{subject.modules?.length || 0} modules</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs ${
                subject.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {subject.isActive ? 'Active' : 'Disabled'}
              </span>
              <button
                onClick={() => handleToggle(subject.id, subject.isActive)}
                className={`px-4 py-2 rounded-lg text-sm ${
                  subject.isActive 
                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                    : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                }`}
              >
                {subject.isActive ? 'Disable' : 'Enable'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Teacher Activity */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">📝 Recent Teacher Activity</h3>
        {teacherLogs.length === 0 ? (
          <p className="text-white/40 text-center py-4">No teacher activity yet</p>
        ) : (
          <div className="space-y-2">
            {teacherLogs.map((log, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-white/5">
                <span className="text-white/40 text-sm">{new Date(log.timestamp).toLocaleString()}</span>
                <span className="text-purple-400">{log.action}</span>
                <span className="text-white">{log.target}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function FilterButton({ active, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
        active
          ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
          : 'bg-white/5 text-white/60 hover:bg-white/10'
      }`}
    >
      {label}
    </button>
  )
}
