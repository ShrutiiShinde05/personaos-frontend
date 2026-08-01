'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, Activity, CheckCircle2, RefreshCw } from 'lucide-react'

export function LiveActivityTerminal() {
  const [logs, setLogs] = useState([
    { time: '09:42', text: 'Second Brain updated with new journal note', type: 'memory' },
    { time: '09:43', text: 'Daily Focus Score calculated: 94%', type: 'focus' },
    { time: '09:44', text: 'Smart Schedule auto-optimized for peak energy', type: 'schedule' },
    { time: '09:45', text: 'Personalized study resources updated', type: 'hub' },
    { time: '09:46', text: 'Roadmap updated with 2 new milestones', type: 'roadmap' },
  ])

  useEffect(() => {
    const stream = [
      { text: 'Goal velocity updated: +18% pace', type: 'identity' },
      { text: 'AI Coach added morning priority brief', type: 'coach' },
      { text: 'Smart Schedule rescheduled study block', type: 'schedule' },
      { text: 'Career Growth milestone unlocked', type: 'career' },
      { text: 'Habit tracker recorded 14-day streak', type: 'habit' },
    ]

    let counter = 0
    const interval = setInterval(() => {
      const item = stream[counter % stream.length]
      const now = new Date()
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`

      setLogs((prev) => [...prev.slice(1), { time: timeStr, text: item.text, type: item.type }])
      counter++
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="rounded-3xl p-6 bg-slate-950/80 backdrop-blur-2xl border border-white/15 shadow-[0_0_50px_rgba(124,58,237,0.25)] font-mono text-xs text-slate-300">
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-[11px] font-bold text-slate-200 ml-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-purple-400" />
            <span>PersonaOS Kernel Output</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
          <Activity className="w-3 h-3 animate-pulse" />
          <span>LIVE STREAM</span>
        </div>
      </div>

      {/* Log Feed */}
      <div className="space-y-2.5">
        <AnimatePresence>
          {logs.map((log, idx) => (
            <motion.div
              key={`${log.time}-${idx}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-start gap-3 p-2 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all"
            >
              <span className="text-purple-400 font-semibold">{log.time}</span>
              <span className="text-slate-200 flex-1 leading-relaxed">{log.text}</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
