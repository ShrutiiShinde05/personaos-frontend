'use client'

import React, { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface JourneyCardProps {
  title: string
  description: string
  icon: ReactNode
  status: 'active' | 'completed' | 'upcoming'
  progress?: number
  metrics?: {
    label: string
    value: string | number
  }[]
  onClick?: () => void
  className?: string
}

export function JourneyCard({
  title,
  description,
  icon,
  status,
  progress,
  metrics,
  onClick,
  className = '',
}: JourneyCardProps) {
  const statusBadgeColors = {
    active: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
    completed: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    upcoming: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  }

  const statusLabels = {
    active: 'Active',
    completed: 'Completed',
    upcoming: 'Upcoming',
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`w-full text-left relative overflow-hidden rounded-3xl p-6 bg-white/[0.03] backdrop-blur-2xl border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.06] hover:shadow-[0_0_30px_rgba(124,58,237,0.25)] transition-all duration-300 group ${className}`}
    >
      {/* Specular Light Sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.08] via-transparent to-transparent pointer-events-none" />

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-purple-400 flex-shrink-0 group-hover:scale-110 transition-transform">
            {icon}
          </div>
          <div>
            <h3 className="font-bold text-white text-lg mb-1 group-hover:text-purple-300 transition-colors">
              {title}
            </h3>
            <p className="text-xs text-slate-400 font-normal leading-relaxed">{description}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase border whitespace-nowrap flex-shrink-0 ${statusBadgeColors[status]}`}>
          {statusLabels[status]}
        </span>
      </div>

      {progress !== undefined && (
        <div className="mb-4">
          <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden p-0.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] rounded-full shadow-[0_0_12px_rgba(124,58,237,0.8)]"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400 mt-2">
            <span>Progress</span>
            <span className="font-semibold text-purple-300">{progress}% Complete</span>
          </div>
        </div>
      )}

      {metrics && metrics.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-4 pt-4 border-t border-white/10">
          {metrics.map((metric, idx) => (
            <div key={idx}>
              <p className="text-[11px] text-slate-400 mb-0.5 font-medium">{metric.label}</p>
              <p className="font-bold text-white text-sm">{metric.value}</p>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 text-purple-400 font-semibold text-xs pt-2">
        <span>View Details</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.button>
  )
}
