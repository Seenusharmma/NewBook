'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
}

export function Card({ children, className = '', hover = false, onClick }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -4 } : undefined}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`
        bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50
        ${hover ? 'cursor-pointer hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/10 card-hover' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}

export function GlassCard({ children, className = '' }: CardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={`
        glass rounded-2xl border border-slate-700/30
        hover:border-indigo-500/20
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}

export function GradientCard({ children, className = '' }: CardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={`
        bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl 
        rounded-2xl border border-slate-700/50
        hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/10
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
