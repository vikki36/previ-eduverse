/**
 * Teacher Dashboard - Content Management Panel
 * Isolated from student learning flow
 */
import { useState, useEffect, Suspense, lazy } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { SAMPLE_SUBJECTS } from '../data/subjects'
import { getTeacherContentLogs, saveTeacherContentLog } from '../db/localDB'

// Lazy load sub-managers for better performance
const TeacherSubjectManager = lazy(() => import('./TeacherSubjectManager'))
const TeacherSubtopicManager = lazy(() => import('./TeacherSubtopicManager'))
const TeacherQuizManager = lazy(() => import('./TeacherQuizManager'))

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="w-8 h-8 border-3 border-neon-blue/30 border-t-neon-blue rounded-full animate-spin" />
    </div>
  )
}

export default function TeacherDashboard() {
  const { user, userProfile, signOut } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [contentStats, setContentStats] = useState({
    totalSubjects: 0,
    activeSubjects: 0,
    disabledSubjects: 0,
    totalModules: 0,
    totalSubtopics: 0,
    recentUpdates: []
  })

  // Check if user is teacher
  useEffect(() => {
    if (userProfile && userProfile.role !== 'teacher') {
      navigate('/dashboard')
    }
  }, [userProfile, navigate])

  // Load content statistics
  useEffect(() => {
    const loadStats = () => {
      try {
        const subjects = SAMPLE_SUBJECTS
        const active = subjects.filter(s => s.isActive !== false).length
        const disabled = subjects.filter(s => s.isActive === false).length
        const modules = subjects.reduce((acc, s) => acc + (s.modules?.length || 0), 0)
        const subtopics = subjects.reduce((acc, s) => 
          acc + (s.modules || []).reduce((a, m) => a + (m.subtopics?.length || 0), 0), 0)
        
        // Get recent updates from logs
        let recentUpdates = []
        try {
          const logs = getTeacherContentLogs()
          recentUpdates = logs.slice(-5).reverse()
        } catch (e) {
          console.log('No content logs found')
        }

        setContentStats({
          totalSubjects: subjects.length,
          activeSubjects: active,
          disabledSubjects: disabled,
          totalModules: modules,
          totalSubtopics: subtopics,
          recentUpdates
        })
      } catch (error) {
        console.error('Error loading stats:', error)
      }
    }

    loadStats()
  }, [])

  const tabs = [
    { id: 'overview', label: 'Dashboard Overview', icon: '📊' },
    { id: 'subjects', label: 'Subject Manager', icon: '📚' },
    { id: 'subtopics', label: 'Subtopic Manager', icon: '📝' },
    { id: 'quizzes', label: 'Quiz Manager', icon: '❓' },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewPanel stats={contentStats} />
      case 'subjects':
        return <TeacherSubjectManager onUpdate={() => {
          // Refresh stats after update
          setTimeout(() => window.location.reload(), 500)
        }} />
      case 'subtopics':
        return <TeacherSubtopicManager onUpdate={() => {
          setTimeout(() => window.location.reload(), 500)
        }} />
      case 'quizzes':
        return <TeacherQuizManager onUpdate={() => {
          setTimeout(() => window.location.reload(), 500)
        }} />
      default:
        return <OverviewPanel stats={contentStats} />
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="glass-card border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-white">🎓 Teacher Dashboard</h1>
          <span className="px-3 py-1 rounded-full bg-neon-blue/20 text-neon-blue text-sm">
            Content Management
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm transition-colors"
          >
            ← Back to Student View
          </Link>
          <button
            onClick={signOut}
            className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm transition-colors"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="w-64 min-h-screen bg-black/20 border-r border-white/5 p-4">
          <ul className="space-y-2">
            {tabs.map(tab => (
              <li key={tab.id}>
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                    activeTab === tab.id
                      ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30'
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span className="font-medium">{tab.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Suspense fallback={<LoadingSpinner />}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </Suspense>
        </main>
      </div>
    </div>
  )
}

// Overview Panel Component
function OverviewPanel({ stats }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Content Overview</h2>
        <p className="text-white/60">Manage your educational content</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Subjects"
          value={stats.totalSubjects}
          icon="📚"
          color="from-neon-blue to-blue-500"
        />
        <StatCard
          label="Active Subjects"
          value={stats.activeSubjects}
          icon="✅"
          color="from-green-500 to-green-600"
        />
        <StatCard
          label="Disabled Subjects"
          value={stats.disabledSubjects}
          icon="⏸️"
          color="from-amber-500 to-amber-600"
        />
        <StatCard
          label="Total Modules"
          value={stats.totalModules}
          icon="📖"
          color="from-purple-500 to-purple-600"
        />
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Content Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-white/60">Total Subtopics</span>
              <span className="text-white font-medium">{stats.totalSubtopics}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/60">Average Modules per Subject</span>
              <span className="text-white font-medium">
                {stats.totalSubjects > 0 ? (stats.totalModules / stats.totalSubjects).toFixed(1) : 0}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/60">Average Subtopics per Module</span>
              <span className="text-white font-medium">
                {stats.totalModules > 0 ? (stats.totalSubtopics / stats.totalModules).toFixed(1) : 0}
              </span>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <QuickAction
              label="Enable/Disable Subjects"
              description="Toggle subject visibility for students"
              icon="🔄"
            />
            <QuickAction
              label="Add New Subtopics"
              description="Add learning content to modules"
              icon="➕"
            />
            <QuickAction
              label="Manage Quizzes"
              description="Add or edit quiz questions"
              icon="❓"
            />
          </div>
        </div>
      </div>

      {/* Recent Updates */}
      {stats.recentUpdates && stats.recentUpdates.length > 0 && (
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Content Updates</h3>
          <div className="space-y-2">
            {stats.recentUpdates.map((log, index) => (
              <div key={index} className="flex items-center gap-3 text-sm">
                <span className="text-white/40">{log.timestamp}</span>
                <span className="text-white/60">{log.action}</span>
                <span className="text-neon-blue">{log.target}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Stat Card Component
function StatCard({ label, value, icon, color }) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl">{icon}</span>
        <span className={`text-3xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
          {value}
        </span>
      </div>
      <p className="text-white/60 text-sm">{label}</p>
    </div>
  )
}

// Quick Action Component
function QuickAction({ label, description, icon }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
      <span className="text-xl">{icon}</span>
      <div>
        <p className="text-white font-medium">{label}</p>
        <p className="text-white/40 text-sm">{description}</p>
      </div>
    </div>
  )
}
