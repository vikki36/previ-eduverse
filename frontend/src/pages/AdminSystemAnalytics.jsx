/**
 * Admin System Analytics - Lightweight, fast analytics
 * Uses cached calculations for instant response
 */
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getAnalytics, calculateAndCacheAnalytics } from '../db/localDB'

export default function AdminSystemAnalytics() {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)

  // Load analytics with cache
  useEffect(() => {
    loadAnalytics()
  }, [])

  const loadAnalytics = () => {
    setLoading(true)
    try {
      // Try to get cached analytics first
      let data = getAnalytics()
      
      // If no cache, calculate fresh
      if (!data) {
        data = calculateAndCacheAnalytics()
      }
      
      if (data) {
        setAnalytics(data)
        setLastUpdated(data.calculatedAt)
      }
    } catch (error) {
      console.error('Error loading analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  // Refresh analytics
  const handleRefresh = () => {
    const data = calculateAndCacheAnalytics()
    if (data) {
      setAnalytics(data)
      setLastUpdated(data.calculatedAt)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-3 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="text-center py-12 text-white/40">
        No analytics data available
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Platform Analytics</h2>
          <p className="text-white/60">Real-time platform performance metrics</p>
        </div>
        <button
          onClick={handleRefresh}
          className="px-4 py-2 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors"
        >
          🔄 Refresh
        </button>
      </div>

      {lastUpdated && (
        <p className="text-white/40 text-sm">
          Last updated: {new Date(lastUpdated).toLocaleString()}
        </p>
      )}

      {/* Quiz Performance */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">📊 Quiz Performance</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-white/5">
            <p className="text-3xl font-bold text-purple-400">{analytics.averageQuizScore}%</p>
            <p className="text-white/60 text-sm">Average Quiz Score</p>
          </div>
          <div className="p-4 rounded-lg bg-white/5">
            <p className="text-3xl font-bold text-neon-blue">{analytics.totalQuizAttempts}</p>
            <p className="text-white/60 text-sm">Total Quiz Attempts</p>
          </div>
        </div>
      </div>

      {/* Subject Analytics */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">📚 Subject Analytics</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-white/5">
            <p className="text-xl font-bold text-green-400">{analytics.mostStudied}</p>
            <p className="text-white/60 text-sm">Most Studied Subject</p>
          </div>
          <div className="p-4 rounded-lg bg-white/5">
            <p className="text-xl font-bold text-amber-400">{analytics.leastStudied}</p>
            <p className="text-white/60 text-sm">Least Studied Subject</p>
          </div>
        </div>
      </div>

      {/* Completion Rate */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">✅ Completion Rate</h3>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-4 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${analytics.completionRate}%` }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-gradient-to-r from-purple-500 to-neon-blue"
            />
          </div>
          <span className="text-2xl font-bold text-white">{analytics.completionRate}%</span>
        </div>
        <p className="text-white/40 text-sm mt-2">Overall module completion rate</p>
      </div>

      {/* User Distribution */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">👥 User Distribution</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-white/5">
            <p className="text-3xl font-bold text-green-400">{analytics.totalTeachers}</p>
            <p className="text-white/60 text-sm">Teachers</p>
          </div>
          <div className="p-4 rounded-lg bg-white/5">
            <p className="text-3xl font-bold text-amber-400">{analytics.totalStudents}</p>
            <p className="text-white/60 text-sm">Students</p>
          </div>
        </div>
      </div>
    </div>
  )
}
