'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X, Target, Zap, Clock, Trophy, ArrowRight, TrendingUp } from 'lucide-react'

export function FutureSimulationModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [simulating, setSimulating] = useState(false)

  const handleSimulate = async () => {
    setSimulating(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSimulating(false)
  }

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => {
          setIsOpen(true)
          handleSimulate()
        }}
        className="px-6 py-3 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] text-white font-semibold text-xs sm:text-sm shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:shadow-[0_0_40px_rgba(124,58,237,0.6)] hover:scale-105 transition-all duration-300 flex items-center gap-2"
      >
        <Sparkles className="w-4 h-4 text-cyan-300 animate-spin" style={{ animationDuration: '6s' }} />
        <span>Simulate My Future</span>
      </button>

      {/* Modal Dialog */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-2xl bg-slate-950/90 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 sm:p-10 shadow-[0_0_80px_rgba(124,58,237,0.4)] overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/[0.05] border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-widest mb-3">
                  <Target className="w-3.5 h-3.5 text-cyan-400" />
                  <span>AI Predictive Growth Engine</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white bg-gradient-to-r from-white via-slate-100 to-purple-200 bg-clip-text text-transparent">
                  Future Persona Simulation
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Predicting learning trajectory, timeline acceleration, and dream career probability.
                </p>
              </div>

              {simulating ? (
                <div className="py-16 text-center space-y-4">
                  <Zap className="w-10 h-10 text-purple-400 mx-auto animate-bounce" />
                  <p className="text-sm font-bold text-white">Running Quantum Trajectory Simulation...</p>
                  <p className="text-xs text-slate-400 font-mono">Benchmarking 10,000 learning paths & velocity curves...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Pace Comparison Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Current Baseline Pace</p>
                      <p className="text-2xl font-extrabold text-slate-300">11 Months</p>
                      <p className="text-[11px] text-slate-500 mt-1">Standard learning velocity without personalized OS guidance.</p>
                    </div>

                    <div className="p-5 rounded-2xl bg-purple-500/10 border border-purple-500/30">
                      <p className="text-xs font-semibold text-purple-300 uppercase tracking-wider mb-1 flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                        <span>PersonaOS Accelerated Pace</span>
                      </p>
                      <p className="text-2xl font-extrabold text-white">7 Months <span className="text-xs font-bold text-emerald-400">(-4 Months Saved)</span></p>
                      <p className="text-[11px] text-slate-400 mt-1">Driven by AI Smart Scheduling & daily milestone tracking.</p>
                    </div>
                  </div>

                  {/* 6 & 12 Month Projections */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Milestone Projections</h3>

                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xs">
                          6M
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">6 Months Horizon</p>
                          <p className="text-[11px] text-slate-400">Full-Stack AI Engineer with 3 Production Projects</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                        88% Match
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-xs">
                          12M
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">12 Months Horizon</p>
                          <p className="text-[11px] text-slate-400">Lead AI Architect / Startup Founder</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-purple-300 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                        96% Probability
                      </span>
                    </div>
                  </div>

                  {/* CTA Action */}
                  <div className="pt-2">
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] text-white font-semibold text-xs text-center shadow-lg shadow-purple-600/30 hover:scale-[1.02] transition-all"
                    >
                      Apply Accelerated Pathway
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
