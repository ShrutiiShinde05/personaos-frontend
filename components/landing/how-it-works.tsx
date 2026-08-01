'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { TodaysFocus } from '@/components/landing/todays-focus'
import { YourProgress } from '@/components/landing/your-progress'

export function HowItWorks() {
  return (
    <section className="py-24 px-6 relative z-10 overflow-hidden space-y-20">
      {/* Section Header */}
      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-widest mb-4">
          <span>Intelligent Life Operating System</span>
        </div>
        <h2 className="text-4xl sm:text-6xl font-extrabold text-white mb-6 bg-gradient-to-r from-white via-slate-100 to-purple-200 bg-clip-text text-transparent tracking-tight">
          Your Focus & Your Progress, Synchronized.
        </h2>
        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
          PersonaOS organizes your priorities in real-time, monitors your habits, and empowers you to achieve your highest potential every single day.
        </p>
      </div>

      {/* SECTION 2 — TODAY DASHBOARD */}
      <div className="max-w-6xl mx-auto">
        <TodaysFocus />
      </div>

      {/* SECTION 3 — INSIGHTS */}
      <div className="max-w-6xl mx-auto">
        <YourProgress />
      </div>
    </section>
  )
}
