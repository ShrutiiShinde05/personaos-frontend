'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, RotateCcw, Map, LayoutDashboard, Sparkles, UserCheck } from 'lucide-react'
import { QuestionFlow } from './question-flow'
import { AnalysisLoader } from './analysis-loader'
import { Roadmap } from './roadmap'
import { AIDashboard } from './ai-dashboard'
import { GrowthDashboard } from '@/components/dashboard/growth-dashboard'
import { FutureSelfView } from '@/components/future-self/future-self-view'
import { saveAgentMemory } from '@/lib/agent-memory'

type Phase = 'interview' | 'analysis' | 'roadmap'
type ViewMode = 'roadmap' | 'dashboard' | 'growth' | 'futureself'

interface AIChatProps {
  isOpen: boolean
  onClose: () => void
  initialGoal?: string
}

export function AIChat({ isOpen, onClose, initialGoal }: AIChatProps) {
  const [phase, setPhase] = useState<Phase>('interview')
  const [viewMode, setViewMode] = useState<ViewMode>('roadmap')
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({})
  const [key, setKey] = useState(0)

  const handleInterviewComplete = useCallback((ans: Record<number, string | string[]>) => {
    setAnswers(ans)

    const goal = (ans[1] as string) || 'Machine Learning Engineer'
    const level = (ans[2] as string) || 'Beginner'
    const hours = (ans[3] as string) || '2 hours'
    const timeframe = (ans[4] as string) || '9 Months'
    const style = (ans[6] as string) || 'Videos'
    const skills = Array.isArray(ans[7]) ? ans[7] : ['Python', 'Problem Solving']

    saveAgentMemory({
      goal,
      level,
      hours,
      timeframe,
      style,
      skills,
      lastAdapted: new Date().toLocaleDateString(),
      adaptationMessage: `Persona AI has created your personalized roadmap for ${goal} tailored to ${level} level and ${hours}/day schedule.`,
    })

    setPhase('analysis')
  }, [])

  const handleAnalysisComplete = useCallback(() => {
    setPhase('roadmap')
  }, [])

  const handleReset = () => {
    setPhase('interview')
    setViewMode('roadmap')
    setAnswers({})
    setKey((k) => k + 1)
  }

  const goal = (answers[1] as string) || 'Machine Learning Engineer'

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(29, 31, 32, 0.3)',
              zIndex: 200,
            }}
          />

          {/* Slide-over panel / Expanded Growth Workspace */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: (viewMode === 'growth' || viewMode === 'futureself') ? '92vw' : 580,
              maxWidth: '100vw',
              background: 'var(--ground)',
              borderLeft: '1px solid var(--hairline)',
              zIndex: 201,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              transition: 'width 0.3s ease',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 24px',
                height: 54,
                borderBottom: '1px solid var(--hairline)',
                background: 'var(--ground)',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 600,
                    fontSize: 18,
                    color: 'var(--ink)',
                  }}
                >
                  Persona
                </span>
                <span
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 10,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.16em',
                    color: 'var(--accent)',
                  }}
                >
                  AI GROWTH COACH
                </span>
              </div>

              {/* View Switcher Tabs: Roadmap | AI Dashboard | Growth Dashboard | Future Self */}
              {phase === 'roadmap' && (
                <div style={{ display: 'flex', gap: 4, border: '1px solid var(--hairline)', padding: 2 }}>
                  <button
                    onClick={() => setViewMode('roadmap')}
                    style={{
                      padding: '4px 8px',
                      background: viewMode === 'roadmap' ? 'var(--accent)' : 'transparent',
                      color: viewMode === 'roadmap' ? '#fff' : 'var(--ink)',
                      border: 'none',
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: 11,
                      fontWeight: 500,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <Map size={12} /> Roadmap
                  </button>

                  <button
                    onClick={() => setViewMode('dashboard')}
                    style={{
                      padding: '4px 8px',
                      background: viewMode === 'dashboard' ? 'var(--accent)' : 'transparent',
                      color: viewMode === 'dashboard' ? '#fff' : 'var(--ink)',
                      border: 'none',
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: 11,
                      fontWeight: 500,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <LayoutDashboard size={12} /> AI Dashboard
                  </button>

                  <button
                    onClick={() => setViewMode('growth')}
                    style={{
                      padding: '4px 8px',
                      background: viewMode === 'growth' ? 'var(--accent)' : 'transparent',
                      color: viewMode === 'growth' ? '#fff' : 'var(--ink)',
                      border: 'none',
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <Sparkles size={12} /> Growth Dashboard
                  </button>

                  <button
                    onClick={() => setViewMode('futureself')}
                    style={{
                      padding: '4px 8px',
                      background: viewMode === 'futureself' ? 'var(--accent)' : 'transparent',
                      color: viewMode === 'futureself' ? '#fff' : 'var(--ink)',
                      border: 'none',
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <UserCheck size={12} /> Future Self
                  </button>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {phase === 'roadmap' && (
                  <button
                    onClick={handleReset}
                    aria-label="Start over"
                    title="Retake Interview"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 32,
                      height: 32,
                      border: '1px solid var(--hairline)',
                      background: 'transparent',
                      cursor: 'pointer',
                      color: 'var(--ink)',
                    }}
                  >
                    <RotateCcw size={14} strokeWidth={1.5} />
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close panel"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 32,
                    height: 32,
                    border: '1px solid var(--hairline)',
                    background: 'transparent',
                    cursor: 'pointer',
                    color: 'var(--ink)',
                  }}
                >
                  <X size={14} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Content area */}
            <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {phase === 'interview' && (
                <QuestionFlow
                  key={key}
                  onComplete={handleInterviewComplete}
                  initialGoal={initialGoal}
                />
              )}

              {phase === 'analysis' && (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AnalysisLoader onComplete={handleAnalysisComplete} />
                </div>
              )}

              {phase === 'roadmap' && (
                viewMode === 'roadmap' ? (
                  <Roadmap goal={goal} answers={answers} />
                ) : viewMode === 'dashboard' ? (
                  <AIDashboard goal={goal} answers={answers} onSwitchToTimeline={() => setViewMode('roadmap')} />
                ) : viewMode === 'growth' ? (
                  <GrowthDashboard />
                ) : (
                  <FutureSelfView goalKey={goal} />
                )
              )}
            </div>

            {/* Phase indicator */}
            <div
              style={{
                padding: '12px 24px',
                borderTop: '1px solid var(--hairline)',
                display: 'flex',
                gap: 16,
                alignItems: 'center',
                flexShrink: 0,
              }}
            >
              {(['interview', 'analysis', 'roadmap'] as Phase[]).map((p, i) => (
                <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      background: phase === p ? 'var(--accent)' : 'var(--hairline)',
                      transition: 'background 0.3s',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: 10,
                      fontWeight: 500,
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      color: phase === p ? 'var(--ink)' : 'rgba(29,31,32,0.3)',
                      transition: 'color 0.3s',
                    }}
                  >
                    {['Interview', 'Analysis', 'Roadmap'][i]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
