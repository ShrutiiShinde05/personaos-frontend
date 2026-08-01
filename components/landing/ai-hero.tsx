'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Play, Brain, Target, RefreshCw, Compass } from 'lucide-react'
import { AIBootSequence } from '@/components/common/ai-boot-sequence'
import { FutureSimulationModal } from '@/components/common/future-simulation-modal'

interface GrowthPlan {
  title: string
  currentLevel: string
  estimatedTime: string
  confidence: number
  steps: Array<{
    title: string
    time: string
  }>
}

export function AIHero() {
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [growthPlan, setGrowthPlan] = useState<GrowthPlan | null>(null)

  const examples = [
    'Become an AI Engineer',
    'Start my AI startup',
    'Learn Cybersecurity',
    'Become a Lead UI Designer',
    'Master Next.js & React',
    'Land a Role at Google',
  ]

  const handleExampleClick = (example: string) => {
    setInput(example)
  }

  const handleGenerate = async () => {
    if (!input.trim()) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2200))

    const mockPlan: GrowthPlan = {
      title: input.split('\n')[0],
      currentLevel: 'Intermediate',
      estimatedTime: '8 Months',
      confidence: 94,
      steps: [
        { title: 'Refresh Core Computer Science & Python', time: 'Today' },
        { title: 'Git, Modern Workflows & API Design', time: 'Week 1' },
        { title: 'System Architecture & Data Pipelines', time: 'Week 2' },
        { title: 'Cloud Infrastructure & Docker', time: 'Week 4' },
        { title: 'Machine Learning & Neural Networks', time: 'Month 2' },
        { title: 'Deep Learning & Transformer Models', time: 'Month 3' },
        { title: 'Advanced System Architecture & Mastery', time: 'Month 5' },
        { title: 'Autonomous AI Agents & Memory Engines', time: 'Month 6' },
        { title: 'Build Full-Stack AI Portfolio Project', time: 'Month 8' },
      ],
    }

    setGrowthPlan(mockPlan)
    setShowPreview(true)
    setIsLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleGenerate()
    }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  }

  const itemVariant = {
    hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center py-20 px-6 overflow-hidden">
      {/* 1. Cinematic AI Initialization Overlay Boot Sequence */}
      <AIBootSequence />

      {/* Subtle Ambient Glow Lights */}
      <div className="absolute top-1/4 left-1/4 w-[38rem] h-[38rem] bg-[#7C3AED]/15 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-[#06B6D4]/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 w-full text-center">
        {!showPreview ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center"
          >
            {/* Top Pill Badge */}
            <motion.div variants={itemVariant} className="mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/10 text-xs font-semibold text-purple-300 shadow-[0_0_20px_rgba(124,58,237,0.2)]">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span>Next-Gen Agentic AI Operating System</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariant}
              className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-6 leading-[1.08] bg-gradient-to-r from-white via-slate-100 to-purple-200 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(124,58,237,0.35)]"
            >
              Become the Person <br className="hidden sm:inline" />
              You Imagine.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariant}
              className="text-base sm:text-xl text-slate-300/90 mb-12 max-w-3xl mx-auto leading-relaxed font-normal tracking-wide"
            >
              PersonaOS continuously understands your goals, remembers your progress, curates personalized knowledge, plans your learning journey, and evolves with you every day.
            </motion.p>

            {/* Prompt Input Glass Frame */}
            <motion.div variants={itemVariant} className="w-full max-w-2xl mb-8">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] rounded-3xl blur-md opacity-40 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />

                <div className="relative bg-slate-950/70 backdrop-blur-2xl border border-white/15 rounded-3xl p-4 sm:p-5 shadow-[0_0_50px_rgba(124,58,237,0.25)] hover:border-purple-500/50 transition-all duration-300">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="What do you want to become? e.g., 'Become an AI Engineer'"
                    className="w-full bg-transparent text-slate-100 placeholder:text-slate-500/70 resize-none focus:outline-none text-base sm:text-lg leading-relaxed font-normal min-h-[90px]"
                  />

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5 font-mono">
                      <Brain className="w-3.5 h-3.5 text-purple-400" />
                      <span>Press Enter to analyze</span>
                    </span>

                    <button
                      onClick={handleGenerate}
                      disabled={isLoading || !input.trim()}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] text-white font-semibold text-xs sm:text-sm hover:shadow-[0_0_25px_rgba(124,58,237,0.5)] transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group/btn"
                    >
                      {isLoading ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Analyzing...</span>
                        </>
                      ) : (
                        <>
                          <span>Start Building My Future</span>
                          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons Row with FutureSimulationModal */}
            <motion.div variants={itemVariant} className="flex flex-wrap items-center justify-center gap-4 mb-10">
              <button
                onClick={handleGenerate}
                disabled={isLoading || !input.trim()}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_35px_rgba(124,58,237,0.4)] hover:shadow-[0_0_45px_rgba(124,58,237,0.6)] hover:scale-105 transition-all duration-300 flex items-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Start Building My Future</span>
              </button>

              <FutureSimulationModal />

              <button
                onClick={() => handleExampleClick('Become an AI Engineer')}
                className="px-7 py-4 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 text-slate-200 hover:text-white hover:bg-white/[0.08] hover:border-purple-500/40 font-semibold text-sm transition-all duration-300 flex items-center gap-2.5"
              >
                <Play className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                <span>Watch Demo</span>
              </button>
            </motion.div>

            {/* Example Chips */}
            {!isLoading && (
              <motion.div variants={itemVariant} className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto">
                {examples.map((example, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleExampleClick(example)}
                    className="px-4 py-2 rounded-full bg-white/[0.03] backdrop-blur-xl border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:border-purple-500/40 hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(124,58,237,0.25)] transition-all duration-300 flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    <span>{example}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </motion.div>
        ) : (
          /* Growth Plan Preview Modal / Screen */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-left w-full bg-slate-950/80 backdrop-blur-2xl border border-white/15 rounded-3xl p-8 sm:p-12 shadow-[0_0_60px_rgba(124,58,237,0.3)]"
          >
            {/* Preview Header */}
            <div className="mb-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-widest mb-4">
                <Target className="w-3.5 h-3.5 text-cyan-400" />
                <span>Generated Digital Twin Growth Plan</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 bg-gradient-to-r from-white via-slate-100 to-purple-300 bg-clip-text text-transparent">
                {growthPlan?.title}
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
                PersonaOS has analyzed your goal, benchmarked your skills, and mapped your personalized life roadmap.
              </p>
            </div>

            {/* Key Metrics Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {[
                { label: 'Current Benchmark Level', value: growthPlan?.currentLevel, icon: '📊' },
                { label: 'Estimated Journey Duration', value: growthPlan?.estimatedTime, icon: '⏱️' },
                { label: 'AI Agent Confidence', value: `${growthPlan?.confidence}%`, icon: '🎯' },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-purple-500/40 transition-all duration-300 flex items-center gap-4"
                >
                  <span className="text-2xl">{stat.icon}</span>
                  <div>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">{stat.label}</p>
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Animated Step Roadmap */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Compass className="w-5 h-5 text-cyan-400" />
                <span>Your Roadmap Steps</span>
              </h3>

              <div className="space-y-3">
                {growthPlan?.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] hover:border-purple-500/30 transition-all duration-300 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-semibold text-xs group-hover:scale-110 transition-transform">
                        {idx + 1}
                      </div>
                      <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                        {step.title}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-400 bg-white/[0.05] px-3 py-1 rounded-full border border-white/10 font-mono">
                      {step.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Back Button */}
            <div className="text-center pt-4">
              <button
                onClick={() => {
                  setShowPreview(false)
                  setInput('')
                  setGrowthPlan(null)
                }}
                className="px-6 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold text-slate-300 hover:text-white hover:border-purple-500/40 transition-all"
              >
                ← Return to Hero Prompt
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
