'use client'

import React, { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface ProgressCardProps {
  title: string
  subtitle?: string
  progress: number
  icon?: ReactNode
  color?: 'primary' | 'accent' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function ProgressCard({
  title,
  subtitle,
  progress,
  icon,
  color = 'primary',
  size = 'md',
  className = '',
}: ProgressCardProps) {
  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  const circleSizes = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  }

  const strokeWidths = {
    sm: 3,
    md: 4,
    lg: 5,
  }

  const radius = parseInt(circleSizes[size].split(' ')[0]) / 2
  const circumference = 2 * Math.PI * radius * 0.7
  const offset = circumference - (progress / 100) * circumference

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`relative overflow-hidden rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 hover:border-purple-500/40 hover:bg-white/[0.06] hover:shadow-[0_0_25px_rgba(124,58,237,0.25)] transition-all duration-300 flex flex-col items-center justify-center ${sizeClasses[size]} ${className}`}
    >
      {/* Specular Light Sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.06] via-transparent to-transparent pointer-events-none" />

      <div className="relative mb-4">
        <svg
          className={`${circleSizes[size]} transform -rotate-90`}
          viewBox={`0 0 ${radius * 2} ${radius * 2}`}
        >
          <circle
            cx={radius}
            cy={radius}
            r={radius * 0.7}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={strokeWidths[size]}
          />
          <motion.circle
            cx={radius}
            cy={radius}
            r={radius * 0.7}
            fill="none"
            stroke="url(#progress-gradient)"
            strokeWidth={strokeWidths[size]}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            {icon && <div className="mb-1.5 flex justify-center text-purple-400">{icon}</div>}
            <span className={`font-extrabold ${size === 'sm' ? 'text-lg' : size === 'md' ? 'text-2xl' : 'text-4xl'} text-white`}>
              {Math.round(progress)}%
            </span>
          </div>
        </div>
      </div>

      <h3 className="font-bold text-white text-center text-sm sm:text-base">{title}</h3>
      {subtitle && (
        <p className="text-xs text-slate-400 text-center mt-1 font-normal">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
