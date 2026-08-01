'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Terminal, Cpu, Database, CheckCircle2 } from 'lucide-react'

export function AIBootSequence() {
  const [booting, setBooting] = useState(true)
  const [stepIndex, setStepIndex] = useState(0)

  const bootSteps = [
    'PersonaOS Initializing...',
    'Loading Personal Growth Engine...',
    'Connecting Life Knowledge Hub...',
    'Loading Digital Twin...',
    'Syncing Today\'s Priorities...',
    'Optimizing Focus & Energy...',
    'Personal AI Operating System Ready',
  ]

  useEffect(() => {
    // Only run boot sequence once per session to avoid annoying users on simple navigation
    const hasBooted = sessionStorage.getItem('persona_os_booted')
    if (hasBooted) {
      setBooting(false)
      return
    }

    const interval = setInterval(() => {
      setStepIndex((prev) => {
        if (prev < bootSteps.length - 1) {
          return prev + 1
        }
        clearInterval(interval)
        setTimeout(() => {
          setBooting(false)
          sessionStorage.setItem('persona_os_booted', 'true')
        }, 600)
        return prev
      })
    }, 280)

    return () => clearInterval(interval)
  }, [bootSteps.length])

  if (!booting) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, filter: 'blur(10px)' }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-6 text-slate-100 font-mono select-none"
      >
        {/* Specular Ambient Glow */}
        <div className="absolute top-1/3 left-1/3 w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-[140px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/3 right-1/3 w-[30rem] h-[30rem] bg-cyan-600/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-lg bg-slate-950/80 backdrop-blur-2xl border border-white/15 rounded-3xl p-8 shadow-[0_0_80px_rgba(124,58,237,0.4)]">
          {/* Logo Brand Header */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7C3AED] via-[#6366F1] to-[#06B6D4] p-[1px]">
                <div className="w-full h-full bg-slate-950 rounded-[15px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-400 animate-spin" style={{ animationDuration: '4s' }} />
                </div>
              </div>
              <div>
                <h1 className="text-lg font-bold text-white tracking-tight">PersonaOS</h1>
                <p className="text-[10px] text-purple-300 uppercase tracking-widest font-mono">Kernel v4.2 Agentic OS</p>
              </div>
            </div>
            <span className="text-xs text-cyan-400 font-bold bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
              BOOT SEQUENCE
            </span>
          </div>

          {/* Boot Steps Console Lines */}
          <div className="space-y-3 min-h-[180px]">
            {bootSteps.slice(0, stepIndex + 1).map((step, idx) => {
              const isLatest = idx === stepIndex
              const isDone = idx < stepIndex

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Cpu className="w-4 h-4 text-purple-400 animate-spin" />
                    )}
                    <span className={isLatest ? 'text-white font-bold' : 'text-slate-400'}>
                      {step}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">
                    [{((idx + 1) * 11).toString().padStart(3, '0')}ms]
                  </span>
                </motion.div>
              )
            })}
          </div>

          {/* Progress Bar */}
          <div className="mt-8">
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((stepIndex + 1) / bootSteps.length) * 100}%` }}
                transition={{ duration: 0.2 }}
                className="h-full bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] rounded-full shadow-[0_0_15px_rgba(124,58,237,0.8)]"
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2 font-mono">
              <span>INITIALIZING SYSTEM CORE</span>
              <span>{Math.round(((stepIndex + 1) / bootSteps.length) * 100)}%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
