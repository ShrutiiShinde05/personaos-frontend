'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Sun,
  CheckCircle2,
  Circle,
  Clock,
  Zap,
  Target,
  Sparkles,
  TrendingUp,
  Flame,
  ChevronRight,
  BrainCircuit,
  BarChart2,
} from 'lucide-react'

export function TodaysFocus() {
  const [priorities, setPriorities] = useState([
    { id: 1, title: 'Deep Work: Master Next.js Server Actions', tag: 'High Priority', completed: true, time: '09:00 - 11:30 AM' },
    { id: 2, title: 'Review Q3 Skill Matrix & Career Roadmap', tag: 'Career', completed: false, time: '01:30 - 02:30 PM' },
    { id: 3, title: '30-Min High-Intensity Workout & Recovery', tag: 'Wellness', completed: true, time: '05:00 - 05:30 PM' },
    { id: 4, title: 'Evening Reflection & Second Brain Journal', tag: 'Habit', completed: false, time: '09:00 - 09:15 PM' },
  ])

  const togglePriority = (id: number) => {
    setPriorities((prev) =>
      prev.map((p) => (p.id === id ? { ...p, completed: !p.completed } : p))
    )
  }

  const timelineEvents = [
    { time: '08:00 AM', title: 'Morning Alignment Briefing', status: 'Completed', color: 'bg-emerald-400' },
    { time: '09:30 AM', title: 'Deep Focus Block: Architecture Design', status: 'Active Now', color: 'bg-cyan-400 font-bold text-cyan-300' },
    { time: '01:00 PM', title: 'Curated Skill Study & Paper Reading', status: 'Scheduled', color: 'bg-purple-400' },
    { time: '04:30 PM', title: 'AI Coach Check-in & Habit Review', status: 'Scheduled', color: 'bg-amber-400' },
  ]

  const suggestions = [
    { text: 'Peak cognitive energy window starts at 10:00 AM. Schedule complex problem solving now.', icon: Zap, color: 'text-amber-400' },
    { text: 'Take a 10-minute movement break to maintain your 94% focus rating.', icon: Sparkles, color: 'text-cyan-400' },
  ]

  return (
    <div className="relative rounded-[24px] p-6 sm:p-8 bg-slate-950/80 backdrop-blur-2xl border border-white/15 shadow-[0_0_60px_rgba(124,58,237,0.25)] overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-cyan-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-widest mb-2">
            <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '12s' }} />
            <span>Today's Life Dashboard</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white bg-gradient-to-r from-white via-slate-100 to-purple-200 bg-clip-text text-transparent">
            Today's Focus
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-white">14 Day Streak</span>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>LIVE OPERATING OS</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        {/* Left Column (8 cols): Morning Brief, Top Priorities, AI Suggestions */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Morning Brief Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-[20px] bg-gradient-to-r from-purple-950/40 via-slate-900/60 to-slate-950/60 border border-purple-500/30 shadow-lg relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                  <BrainCircuit className="w-4 h-4 text-purple-300" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">AI Morning Brief</h4>
              </div>
              <span className="text-[10px] font-mono text-purple-300 bg-purple-500/20 px-2.5 py-1 rounded-full">
                SYNTHESIZED AT 07:30 AM
              </span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              "Good morning, Alex. You are currently operating at <span className="text-cyan-300 font-semibold">94% peak focus capacity</span>. You have 2 critical milestones scheduled today. Your energy reserves will peak between 10:00 AM and 01:30 PM."
            </p>
          </motion.div>

          {/* 2. Top Priorities Checklist */}
          <div className="p-6 rounded-[20px] bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" />
                <span>Top Priorities</span>
              </h4>
              <span className="text-xs font-mono text-slate-400">
                {priorities.filter((p) => p.completed).length} of {priorities.length} Completed
              </span>
            </div>

            <div className="space-y-3">
              {priorities.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ x: 3 }}
                  onClick={() => togglePriority(item.id)}
                  className={`p-3.5 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    item.completed
                      ? 'bg-white/[0.02] border-white/5 opacity-60 line-through'
                      : 'bg-white/[0.05] border-white/10 hover:border-purple-500/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500 flex-shrink-0" />
                    )}
                    <span className={`text-xs sm:text-sm font-medium ${item.completed ? 'text-slate-400' : 'text-slate-100'}`}>
                      {item.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="hidden sm:inline-block text-[10px] font-mono text-slate-400 bg-white/[0.05] px-2.5 py-1 rounded-lg">
                      {item.time}
                    </span>
                    <span className="text-[10px] font-bold text-purple-300 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
                      {item.tag}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3. AI Suggestions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {suggestions.map((sug, idx) => {
              const IconComp = sug.icon
              return (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-3 hover:bg-white/[0.06] transition-all"
                >
                  <div className="p-2 rounded-xl bg-white/[0.05] border border-white/10">
                    <IconComp className={`w-4 h-4 ${sug.color}`} />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white mb-1">AI Suggestion</h5>
                    <p className="text-[11px] text-slate-300 leading-normal">{sug.text}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right Column (4 cols): Focus Score, Energy Level, Daily Goals, Timeline */}
        <div className="lg:col-span-4 space-y-6">
          {/* 4. Focus Score & Energy Level Gauge Cards */}
          <div className="grid grid-cols-2 gap-4">
            {/* Focus Score */}
            <div className="p-5 rounded-[20px] bg-gradient-to-br from-purple-900/30 to-slate-950 border border-purple-500/30 text-center flex flex-col items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-purple-500/10 border-2 border-purple-400 flex items-center justify-center mb-2 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                <span className="text-lg font-black text-purple-300">94%</span>
              </div>
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Focus Score</span>
              <span className="text-[10px] text-emerald-400 font-semibold mt-0.5">↑ +6% vs avg</span>
            </div>

            {/* Energy Level */}
            <div className="p-5 rounded-[20px] bg-gradient-to-br from-cyan-900/30 to-slate-950 border border-cyan-500/30 text-center flex flex-col items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-cyan-500/10 border-2 border-cyan-400 flex items-center justify-center mb-2 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                <Zap className="w-6 h-6 text-cyan-300 fill-cyan-400/20" />
              </div>
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Energy Level</span>
              <span className="text-[10px] text-cyan-300 font-semibold mt-0.5">88% Peak State</span>
            </div>
          </div>

          {/* 5. Daily Goals Meter */}
          <div className="p-5 rounded-[20px] bg-white/[0.03] border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-200">Daily Target Completion</span>
              <span className="text-xs font-mono text-cyan-300 font-bold">75%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden mb-3 border border-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '75%' }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.6)]"
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>3 / 4 Milestones Finished</span>
              <span>1 Remaining</span>
            </div>
          </div>

          {/* 6. Calendar Timeline */}
          <div className="p-5 rounded-[20px] bg-white/[0.03] border border-white/10">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-purple-400" />
              <span>Calendar Timeline</span>
            </h4>

            <div className="space-y-3 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
              {timelineEvents.map((evt, idx) => (
                <div key={idx} className="relative pl-6 text-xs">
                  <span className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-slate-950 ${evt.color}`} />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-slate-400 text-[10px]">{evt.time}</span>
                    <span className="text-[9px] font-semibold text-slate-400 uppercase">{evt.status}</span>
                  </div>
                  <p className="font-medium text-slate-200 mt-0.5">{evt.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
