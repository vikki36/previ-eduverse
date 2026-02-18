/**
 * Landing screen - "Enter EduVerse" transition to 3D Dashboard
 */
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

export default function Landing() {
  const navigate = useNavigate()
  const { userProfile } = useAuth()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-dark-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-transparent to-neon-purple/10" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center relative z-10"
      >
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple bg-clip-text text-transparent mb-4">
          EduVerse
        </h1>
        <p className="text-white/70 text-lg mb-2">
          Welcome, {userProfile?.firstName ? `${userProfile.firstName} ${userProfile.lastName || ''}`.trim() : userProfile?.email?.split('@')[0] || 'Explorer'}
        </p>
        <p className="text-white/50 text-sm mb-12">
          Your futuristic digital learning universe awaits
        </p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/dashboard')}
          className="px-12 py-4 rounded-2xl bg-gradient-to-r from-neon-blue to-neon-purple font-bold text-lg shadow-glow-blue hover:shadow-glow-purple transition-shadow"
        >
          Enter EduVerse
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 text-white/40 text-sm"
      >
        Knowledge exists as floating interactive portals
      </motion.div>
    </div>
  )
}
