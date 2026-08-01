'use client'

import React, { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: ReactNode
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  className = '',
}: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`relative overflow-hidden rounded-3xl p-6 bg-white/[0.03] backdrop-blur-2xl border border-white/10 hover:border-purple-500/40 hover:bg-white/[0.06] hover:shadow-[0_0_25px_rgba(124,58,237,0.25)] transition-all duration-300 group ${className}`}
    >
      {/* Specular Light Sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.06] via-transparent to-transparent pointer-events-none" />

      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            {title}
          </p>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{value}</h3>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-2 font-normal">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
            {icon}
          </div>
        )}
      </div>

      {trend && (
        <div className="flex items-center gap-1.5 text-xs pt-2 border-t border-white/10">
          {trend.isPositive ? (
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+{trend.value}%</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 font-semibold">
              <TrendingDown className="w-3.5 h-3.5" />
              <span>{trend.value}%</span>
            </div>
          )}
          <span className="text-slate-400 text-[11px] font-medium">vs last week</span>
        </div>
      )}
    </motion.div>
  )
}
