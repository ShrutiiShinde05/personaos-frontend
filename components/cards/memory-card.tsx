'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Trophy, Zap, BookMarked, MessageSquare } from 'lucide-react'

interface MemoryCardProps {
  date: string
  type: 'milestone' | 'learning' | 'interaction' | 'achievement'
  title: string
  description: string
  icon?: React.ReactNode
  metadata?: Record<string, string | undefined>
  onClick?: () => void
}

export function MemoryCard({
  date,
  type,
  title,
  description,
  icon,
  metadata,
  onClick,
}: MemoryCardProps) {
  const typeIcons = {
    milestone: <BookMarked className="w-5 h-5 text-purple-400" />,
    learning: <Zap className="w-5 h-5 text-cyan-400" />,
    interaction: <MessageSquare className="w-5 h-5 text-indigo-400" />,
    achievement: <Trophy className="w-5 h-5 text-emerald-400" />,
  }

  const typeColors = {
    milestone: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
    learning: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
    interaction: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
    achievement: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -5, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="w-full text-left relative overflow-hidden rounded-3xl p-6 bg-white/[0.03] backdrop-blur-2xl border border-white/10 hover:border-purple-500/40 hover:bg-white/[0.06] hover:shadow-[0_0_25px_rgba(124,58,237,0.2)] transition-all duration-300 group"
    >
      {/* Specular Light Sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.06] via-transparent to-transparent pointer-events-none" />

      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
          {icon || typeIcons[type]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors">
                {title}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">{date}</p>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border whitespace-nowrap flex-shrink-0 ${typeColors[type]}`}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </span>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed mb-4">{description}</p>

      {metadata && Object.entries(metadata).length > 0 && (
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
          {Object.entries(metadata).map(([key, value]) => (
            <div key={key}>
              <p className="text-[10px] font-medium text-slate-400 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </p>
              <p className="text-xs font-bold text-white mt-0.5">{value}</p>
            </div>
          ))}
        </div>
      )}
    </motion.button>
  )
}
