'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Database, Compass, Search, Target, Bell, BookOpen, Sparkles, MessageSquare, Terminal } from 'lucide-react'

export function DigitalBrain() {
  const [activeLogIndex, setActiveLogIndex] = useState(0)

  const agentLogs = [
    { sender: 'Memory Agent', text: 'Updated user interests & skill graph.', color: 'text-cyan-400' },
    { sender: 'Planner Agent', text: 'Recalculating 12-week AI Architecture roadmap.', color: 'text-indigo-400' },
    { sender: 'Recommendation Agent', text: 'Ranking top 3 RAG papers & GitHub repos.', color: 'text-emerald-400' },
    { sender: 'Notification Agent', text: "Mission generated: 'Master Vector Indexes'.", color: 'text-rose-400' },
    { sender: 'RAG Agent', text: 'Embedded 14 new research fragments into Vector DB.', color: 'text-blue-400' },
    { sender: 'Identity Agent', text: 'Re-benchmarked growth velocity: +18% pace.', color: 'text-purple-400' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLogIndex((prev) => (prev + 1) % agentLogs.length)
    }, 3200)
    return () => clearInterval(interval)
  }, [agentLogs.length])

  const agents = [
    { name: 'Identity', icon: <Brain className="w-4 h-4 text-purple-400" />, angle: 0 },
    { name: 'Memory', icon: <Database className="w-4 h-4 text-cyan-400" />, angle: 45 },
    { name: 'Planner', icon: <Compass className="w-4 h-4 text-indigo-400" />, angle: 90 },
    { name: 'RAG', icon: <Search className="w-4 h-4 text-blue-400" />, angle: 135 },
    { name: 'Recommend', icon: <Target className="w-4 h-4 text-emerald-400" />, angle: 180 },
    { name: 'Notification', icon: <Bell className="w-4 h-4 text-rose-400" />, angle: 225 },
    { name: 'Reflection', icon: <BookOpen className="w-4 h-4 text-amber-400" />, angle: 270 },
    { name: 'Opportunity', icon: <Sparkles className="w-4 h-4 text-violet-400" />, angle: 315 },
  ]

  return (
    <div className="relative rounded-3xl p-8 bg-slate-950/80 backdrop-blur-2xl border border-white/15 shadow-[0_0_60px_rgba(124,58,237,0.25)] overflow-hidden">
      {/* Background Radial Light Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[24rem] h-[24rem] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none animate-pulse" />

      {/* Header Badge */}
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-widest">
          <Brain className="w-3.5 h-3.5 text-cyan-400" />
          <span>Neural Core & Agent Mesh</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>8 AGENTS SYNCHRONIZED</span>
        </div>
      </div>

      {/* Neural Core Graph visualization */}
      <div className="relative h-[260px] flex items-center justify-center mb-8">
        {/* Center Pulsing Sphere */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            boxShadow: [
              '0 0 30px rgba(124,58,237,0.4)',
              '0 0 60px rgba(6,182,212,0.6)',
              '0 0 30px rgba(124,58,237,0.4)',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#7C3AED] via-[#6366F1] to-[#06B6D4] flex items-center justify-center relative z-20"
        >
          <Sparkles className="w-9 h-9 text-white animate-spin" style={{ animationDuration: '10s' }} />
        </motion.div>

        {/* Orbiting Agent Nodes */}
        {agents.map((agent, idx) => {
          const radius = 105 // radius in px
          const rad = (agent.angle * Math.PI) / 180
          const x = Math.cos(rad) * radius
          const y = Math.sin(rad) * radius

          return (
            <React.Fragment key={idx}>
              {/* Connecting Energy Ray Beam */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <line
                  x1="50%"
                  y1="50%"
                  x2={`calc(50% + ${x}px)`}
                  y2={`calc(50% + ${y}px)`}
                  stroke="rgba(124, 58, 237, 0.3)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Agent Node */}
              <motion.div
                animate={{
                  y: [0, -3, 0],
                }}
                transition={{ duration: 3, repeat: Infinity, delay: idx * 0.2 }}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
                className="absolute z-20 flex flex-col items-center group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-2xl bg-slate-900/90 border border-white/15 flex items-center justify-center group-hover:scale-115 group-hover:border-purple-500/60 shadow-lg transition-all">
                  {agent.icon}
                </div>
                <span className="text-[9px] font-bold text-slate-300 group-hover:text-purple-300 mt-1 font-mono">
                  {agent.name}
                </span>
              </motion.div>
            </React.Fragment>
          )
        })}
      </div>

      {/* Floating System Conversation Log Ticker */}
      <div className="relative z-10 p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Terminal className="w-4 h-4 text-purple-400 flex-shrink-0" />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLogIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-xs font-mono"
            >
              <span className={`font-bold mr-2 ${agentLogs[activeLogIndex].color}`}>
                [{agentLogs[activeLogIndex].sender}]:
              </span>
              <span className="text-slate-200">"{agentLogs[activeLogIndex].text}"</span>
            </motion.div>
          </AnimatePresence>
        </div>
        <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20 whitespace-nowrap">
          INTER-AGENT SYNC
        </span>
      </div>
    </div>
  )
}
