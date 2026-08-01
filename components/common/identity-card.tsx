'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Brain, Target, Zap, Activity, Flame, ShieldCheck } from 'lucide-react'

interface IdentityCardProps {
  label?: string
  identity?: string
  description?: string
  progress?: number
  currentSelf?: string
  futureSelf?: string
  confidence?: number
  focus?: number
  velocity?: string
  habitScore?: number
  color?: 'primary' | 'accent' | 'secondary'
  className?: string
}

export function IdentityCard({
  label = 'Digital Twin Profile',
  identity = 'AI Engineer & Tech Founder',
  description = 'Continuous autonomous identity benchmark modeling your growth journey.',
  progress = 74,
  currentSelf = 'Full-Stack Developer',
  futureSelf = 'Lead AI Architect & Founder',
  confidence = 94,
  focus = 91,
  velocity = '2.4x Speed',
  habitScore = 98,
  color = 'primary',
  className = '',
}: IdentityCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden rounded-3xl p-8 bg-slate-950/80 backdrop-blur-2xl border border-white/15 shadow-[0_0_60px_rgba(124,58,237,0.35)] ${className}`}
    >
      {/* Scanning Holographic Mesh Line Sweep */}
      <motion.div
        animate={{ y: ['-100%', '200%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-x-0 h-16 bg-gradient-to-b from-purple-500/15 via-cyan-500/10 to-transparent pointer-events-none opacity-50"
      />

      {/* Specular Light Sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.12] via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10">
        {/* Top Header Pill */}
        <div className="flex items-center justify-between mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>{label}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>HOLOGRAPHIC TWIN ACTIVE</span>
          </div>
        </div>

        {/* Main Target Persona Headline */}
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-2 text-white tracking-tight bg-gradient-to-r from-white via-slate-100 to-purple-200 bg-clip-text text-transparent">
          {identity}
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mb-8 max-w-xl leading-relaxed">
          {description}
        </p>

        {/* Current Self -> Future Self Horizon Mapping */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 p-5 rounded-2xl bg-white/[0.03] border border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Current Baseline</p>
              <p className="text-sm font-bold text-white mt-0.5">{currentSelf}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Future Self Target</p>
              <p className="text-sm font-bold text-cyan-300 mt-0.5">{futureSelf}</p>
            </div>
          </div>
        </div>

        {/* Holographic 4-Grid Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-[10px] text-slate-400 font-medium uppercase">Confidence</p>
              <p className="text-base font-extrabold text-white">{confidence}%</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-3">
            <Zap className="w-5 h-5 text-purple-400" />
            <div>
              <p className="text-[10px] text-slate-400 font-medium uppercase">Focus Score</p>
              <p className="text-base font-extrabold text-white">{focus}%</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-3">
            <Activity className="w-5 h-5 text-cyan-400" />
            <div>
              <p className="text-[10px] text-slate-400 font-medium uppercase">Velocity</p>
              <p className="text-base font-extrabold text-white">{velocity}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-3">
            <Flame className="w-5 h-5 text-amber-400" />
            <div>
              <p className="text-[10px] text-slate-400 font-medium uppercase">Habit Streak</p>
              <p className="text-base font-extrabold text-white">{habitScore}%</p>
            </div>
          </div>
        </div>

        {/* Overall Growth Progression Bar */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-slate-300">Identity Evolution Progression</span>
            <span className="text-xs font-extrabold text-purple-300">{Math.round(progress)}% Realized</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden p-0.5 backdrop-blur-md">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] rounded-full shadow-[0_0_15px_rgba(124,58,237,0.8)]"
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
