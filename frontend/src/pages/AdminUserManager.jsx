/**
 * Admin User Manager - User management for admins
 * Safe mode: View, change roles, disable accounts (soft flag)
 */
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getAllUsers, updateUserRole, disableUserAccount } from '../db/localDB'

export default function AdminUserManager() {
  const [users, setUsers] = useState([])
  const [filter, setFilter] = useState('all') // all, teachers, students, disabled
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState(null)

  // Load users
  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = () => {
    setLoading(true)
    try {
      const allUsers = getAllUsers()
      setUsers(allUsers)
    } catch (error) {
      console.error('Error loading users:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filter users
  const filteredUsers = users.filter(user => {
    if (filter === 'teachers') return user.role === 'teacher'
    if (filter === 'students') return user.role === 'student'
    if (filter === 'disabled') return user.disabled === true
    return true
  })

  // Handle role change
  const handleRoleChange = (userId, newRole) => {
    const success = updateUserRole(userId, newRole)
    if (success) {
      loadUsers()
    }
  }

  // Handle disable/enable user
  const handleToggleDisable = (userId, currentDisabled) => {
    const success = disableUserAccount(userId, !currentDisabled)
    if (success) {
      loadUsers()
    }
  }

  // Get stats
  const stats = {
    total: users.length,
    teachers: users.filter(u => u.role === 'teacher').length,
    students: users.filter(u => u.role === 'student').length,
    disabled: users.filter(u => u.disabled).length
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">User Management</h2>
        <p className="text-white/60">Manage user accounts safely</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-white">{stats.total}</p>
          <p className="text-white/40 text-sm">Total</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-green-400">{stats.teachers}</p>
          <p className="text-white/40 text-sm">Teachers</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-amber-400">{stats.students}</p>
          <p className="text-white/40 text-sm">Students</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-red-400">{stats.disabled}</p>
          <p className="text-white/40 text-sm">Disabled</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <FilterButton active={filter === 'all'} onClick={() => setFilter('all')} label={`All (${stats.total})`} />
        <FilterButton active={filter === 'teachers'} onClick={() => setFilter('teachers')} label={`Teachers (${stats.teachers})`} />
        <FilterButton active={filter === 'students'} onClick={() => setFilter('students')} label={`Students (${stats.students})`} />
        <FilterButton active={filter === 'disabled'} onClick={() => setFilter('disabled')} label={`Disabled (${stats.disabled})`} />
      </div>

      {/* User List */}
      <div className="space-y-3">
        {loading ? (
          <p className="text-white/40 text-center py-8">Loading users...</p>
        ) : filteredUsers.length === 0 ? (
          <p className="text-white/40 text-center py-8">No users found</p>
        ) : (
          filteredUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`glass-card p-4 flex items-center justify-between ${
                user.disabled ? 'opacity-50' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  {user.role === 'teacher' ? '🎓' : '📚'}
                </div>
                <div>
                  <p className="text-white font-medium">{user.email}</p>
                  <div className="flex gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      user.role === 'teacher' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {user.role}
                    </span>
                    {user.disabled && (
                      <span className="text-xs px-2 py-0.5 rounded bg-red-500/20 text-red-400">
                        Disabled
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Role Change */}
                <select
                  value={user.role}
                  onChange={(e) => handleRoleChange(user.id, e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                </select>

                {/* Disable/Enable Button */}
                <button
                  onClick={() => handleToggleDisable(user.id, user.disabled)}
                  className={`px-3 py-1.5 rounded-lg text-sm ${
                    user.disabled
                      ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                      : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                  }`}
                >
                  {user.disabled ? 'Enable' : 'Disable'}
                </button>
              </div>
            </motion.div>
          ))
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
