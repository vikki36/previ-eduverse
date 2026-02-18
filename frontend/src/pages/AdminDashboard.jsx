/**
 * Admin Dashboard - System-level control and analytics
 * Completely isolated from student and teacher modules
 */
import { useState, useEffect, Suspense, lazy } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

// Lazy load sub-managers for performance
const AdminUserManager = lazy(() => import('./AdminUserManager'))
const AdminSystemAnalytics = lazy(() => import('./AdminSystemAnalytics'))
const AdminContentControl = lazy(() => import('./AdminContentControl'))

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="w-8 h-8 border-3 border-neon-blue/30 border-t-neon-blue rounded-full animate-spin" />
    </div>
  )
}

export default function AdminDashboard() {
  const { user, userProfile, signOut } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')

  // Check if user is admin
  useEffect(() => {
    if (userProfile && userProfile.role !== 'admin') {
      navigate('/dashboard')
    }
  }, [userProfile, navigate])

  const tabs = [
    { id: 'overview', label: 'System Overview', icon: '📊' },
    { id: 'users', label: 'User Management', icon: '👥' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'content', label: 'Content Control', icon: '🔧' },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <SystemOverview />
      case 'users':
        return <AdminUserManager />
      case 'analytics':
        return <AdminSystemAnalytics />
      case 'content':
        return <AdminContentControl />
      default:
        return <SystemOverview />
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="glass-card border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-white">⚙️ Admin Dashboard</h1>
          <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm">
            System Control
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
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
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

// System Overview Component
function SystemOverview() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTeachers: 0,
    totalStudents: 0,
    totalSubjects: 0,
    activeSubjects: 0,
    disabledSubjects: 0
  })

  useEffect(() => {
    const loadStats = async () => {
      try {
        const { getAllUsers, getSubjectsWithStatus } = await import('../db/localDB')
        const { SAMPLE_SUBJECTS } = await import('../data/subjects')
        
        const users = getAllUsers()
        const subjectStatus = getSubjectsWithStatus()
        
        setStats({
          totalUsers: users.length,
          totalTeachers: users.filter(u => u.role === 'teacher').length,
          totalStudents: users.filter(u => u.role === 'student').length,
          totalSubjects: SAMPLE_SUBJECTS.length,
          activeSubjects: SAMPLE_SUBJECTS.filter(s => subjectStatus[s.id] !== false).length,
          disabledSubjects: SAMPLE_SUBJECTS.filter(s => subjectStatus[s.id] === false).length
        })
      } catch (error) {
        console.error('Error loading stats:', error)
      }
    }
    loadStats()
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">System Overview</h2>
        <p className="text-white/60">Platform statistics at a glance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Total Users" value={stats.totalUsers} icon="👥" color="from-blue-500 to-blue-600" />
        <StatCard label="Teachers" value={stats.totalTeachers} icon="🎓" color="from-green-500 to-green-600" />
        <StatCard label="Students" value={stats.totalStudents} icon="📚" color="from-amber-500 to-amber-600" />
        <StatCard label="Total Subjects" value={stats.totalSubjects} icon="📖" color="from-purple-500 to-purple-600" />
        <StatCard label="Active Subjects" value={stats.activeSubjects} icon="✅" color="from-emerald-500 to-emerald-600" />
        <StatCard label="Disabled Subjects" value={stats.disabledSubjects} icon="⏸️" color="from-red-500 to-red-600" />
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <QuickAction label="Manage Users" description="View and edit user accounts" icon="👥" />
          <QuickAction label="View Analytics" description="Platform performance metrics" icon="📈" />
          <QuickAction label="Control Content" description="Manage subjects and modules" icon="🔧" />
        </div>
      </div>
    </div>
  )
}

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

function QuickAction({ label, description, icon }) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
      <span className="text-2xl">{icon}</span>
      <div>
        <p className="text-white font-medium">{label}</p>
        <p className="text-white/40 text-sm">{description}</p>
      </div>
    </div>
  )
}
