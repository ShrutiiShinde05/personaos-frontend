'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  Award,
  Calendar,
  Clock,
  CheckCircle,
  Flame,
  Zap,
  Target,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Trophy,
} from 'lucide-react'

export function YourProgress() {
  const weeklyData = [
    { day: 'Mon', hours: 3.5, score: 88 },
    { day: 'Tue', hours: 4.2, score: 92 },
    { day: 'Wed', hours: 5.0, score: 96 },
    { day: 'Thu', hours: 3.8, score: 85 },
    { day: 'Fri', hours: 4.5, score: 90 },
    { day: 'Sat', hours: 2.5, score: 78 },
    { day: 'Sun', hours: 1.0, score: 82 },
  ]

  const maxHours = 5.5

  const achievements = [
    { title: 'Deep Focus Master', desc: 'Completed 10 hours of uninterrupted deep work.', icon: '🎯', badge: 'Unlocked' },
    { title: '14-Day Consistency', desc: 'Maintained a daily learning streak for 14 straight days.', icon: '🔥', badge: 'Unlocked' },
    { title: 'Curriculum Pioneer', desc: 'Completed 100% of Next.js Architecture module.', icon: '🏆', badge: 'Unlocked' },
    { title: 'Second Brain Scholar', desc: 'Saved and organized 50 personal knowledge notes.', icon: '🧠', badge: 'Unlocked' },
  ]

  const upcomingDeadlines = [
    { title: 'Next.js 14 System Design Review', due: 'In 2 Days', priority: 'High', color: 'text-rose-400 border-rose-500/30 bg-rose-500/10' },
    { title: 'Q3 Career Resume Refresh & Portfolio', due: 'In 5 Days', priority: 'Medium', color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' },
    { title: 'AI Startup Pitch Deck Draft', due: 'In 8 Days', priority: 'Strategic', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
  ]

  const recentWins = [
    { time: '2 hours ago', text: 'Achieved 96% Goal Completion in Next.js Server Components module.' },
    { time: 'Yesterday', text: 'Logged 4.5 hours of Deep Work and completed 5 planned milestones.' },
    { time: '3 days ago', text: 'Reached 14-day Habit Consistency streak with 95% completion rate.' },
  ]

  return (
    <div className="relative rounded-[24px] p-6 sm:p-8 bg-slate-950/80 backdrop-blur-2xl border border-white/15 shadow-[0_0_60px_rgba(124,58,237,0.25)] overflow-hidden">
      {/* Background Soft Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-2">
            <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
            <span>Growth & Analytics Insights</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent">
            Your Progress
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-2 text-xs font-bold text-slate-200">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span>24.5 Learning Hours This Week</span>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
            ↑ +18% Velocity
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        {/* Left Column (7 cols): Weekly Progress Chart, Goal Completion Ring & Habit Consistency */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Weekly Progress Bar Chart */}
          <div className="p-6 rounded-[20px] bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <BarChartIcon className="w-4 h-4 text-purple-400" />
                  <span>Weekly Progress & Learning Hours</span>
                </h4>
                <p className="text-xs text-slate-400 mt-1">Daily focused hours logged over the past 7 days</p>
              </div>
              <span className="text-xs font-mono text-purple-300 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20 font-bold">
                24.5 Hrs Total
              </span>
            </div>

            {/* Bars Visual */}
            <div className="h-44 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-white/10">
              {weeklyData.map((item, idx) => {
                const heightPercent = (item.hours / maxHours) * 100
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                    <div className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.hours}h
                    </div>
                    <div className="w-full bg-slate-900/80 rounded-t-xl h-36 flex items-end p-1 relative overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${heightPercent}%` }}
                        transition={{ duration: 0.8, delay: idx * 0.08, ease: 'easeOut' }}
                        className="w-full bg-gradient-to-t from-purple-600 via-indigo-500 to-cyan-400 rounded-t-lg shadow-[0_0_15px_rgba(124,58,237,0.4)] group-hover:brightness-125 transition-all"
                      />
                    </div>
                    <span className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors">
                      {item.day}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-4">
              <span>Avg: 3.5 hrs/day</span>
              <span className="text-cyan-300 font-bold">Target: 20.0 hrs/week (Exceeded ✨)</span>
            </div>
          </div>

          {/* 2. Goal Completion Ring + Habit Consistency Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Goal Completion SVG Progress Ring */}
            <div className="p-6 rounded-[20px] bg-white/[0.03] border border-white/10 flex items-center gap-5">
              <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-800"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <motion.path
                    className="text-cyan-400"
                    strokeDasharray="86, 100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    initial={{ strokeDasharray: '0, 100' }}
                    whileInView={{ strokeDasharray: '86, 100' }}
                    transition={{ duration: 1.2, ease: 'easeInOut' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-base font-black text-white">86%</span>
                </div>
              </div>

              <div>
                <h5 className="text-sm font-bold text-white mb-1">Goal Completion</h5>
                <p className="text-xs text-slate-400 leading-normal">
                  18 of 21 planned monthly roadmap goals achieved.
                </p>
              </div>
            </div>

            {/* Habit Consistency */}
            <div className="p-6 rounded-[20px] bg-white/[0.03] border border-white/10 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-2xl flex-shrink-0">
                🔥
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h5 className="text-sm font-bold text-white">Habit Consistency</h5>
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                    95%
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  14 consecutive days of completed daily reflections & habits.
                </p>
              </div>
            </div>
          </div>

          {/* 3. Achievements Badge Showcase */}
          <div className="p-6 rounded-[20px] bg-white/[0.03] border border-white/10">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Unlocked Milestones & Achievements</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {achievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.05] transition-all flex items-start gap-3"
                >
                  <span className="text-2xl p-1 bg-white/[0.05] rounded-xl">{ach.icon}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h5 className="text-xs font-bold text-slate-100">{ach.title}</h5>
                      <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        {ach.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal mt-0.5">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Upcoming Deadlines & Recent Wins */}
        <div className="lg:col-span-5 space-y-6">
          {/* 4. Upcoming Deadlines */}
          <div className="p-6 rounded-[20px] bg-white/[0.03] border border-white/10">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>Upcoming Target Deadlines</span>
            </h4>

            <div className="space-y-3">
              {upcomingDeadlines.map((dl, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] transition-all flex items-center justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-slate-200">{dl.title}</h5>
                    <span className="text-[10px] text-slate-400 font-mono mt-0.5 inline-block">Due: {dl.due}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${dl.color}`}>
                    {dl.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Recent Wins Highlights */}
          <div className="p-6 rounded-[20px] bg-gradient-to-b from-purple-950/30 to-slate-950 border border-purple-500/20">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Recent Milestone Wins</span>
            </h4>

            <div className="space-y-3">
              {recentWins.map((win, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-3"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-purple-300 font-bold">{win.time}</span>
                    <p className="text-xs text-slate-200 leading-normal mt-0.5">{win.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Executive Progress Summary Card */}
          <div className="p-6 rounded-[20px] bg-gradient-to-r from-cyan-950/40 to-slate-950 border border-cyan-500/30 text-center">
            <ShieldCheck className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-white">Lifetime Goal Velocity Index</h4>
            <p className="text-xs text-slate-300 mt-1 mb-3">
              Your overall digital twin pace is <span className="text-cyan-300 font-bold">1.4x faster</span> than standard milestone roadmaps.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-300 bg-purple-500/10 px-4 py-2 rounded-full border border-purple-500/20">
              <span>View Full Analytics Report</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function BarChartIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" x2="12" y1="20" y2="10" />
      <line x1="18" x2="18" y1="20" y2="4" />
      <line x1="6" x2="6" y1="20" y2="16" />
    </svg>
  )
}
