/**
 * Reusable glass morphism card with hover effects
 */
import { motion } from 'framer-motion'

export function GlassCard({
  children,
  className = '',
  hover = true,
  glow = 'blue',
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={hover ? { scale: 1.02, rotateY: 2 } : undefined}
      className={`
        glass-card p-6 rounded-2xl border border-white/10
        ${hover ? 'hover:border-neon-blue/50 hover:shadow-glow-blue cursor-pointer' : ''}
        ${glow === 'purple' ? 'hover:shadow-glow-purple' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  )
}
