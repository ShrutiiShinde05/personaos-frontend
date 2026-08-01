'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'

const steps = [
  'Analyzing your profile...',
  'Understanding current level...',
  'Finding skill gaps...',
  'Preparing personalized roadmap...',
]

interface AnalysisLoaderProps {
  onComplete: () => void
}

export function AnalysisLoader({ onComplete }: AnalysisLoaderProps) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const timers: NodeJS.Timeout[] = []

    steps.forEach((_, i) => {
      // Mark each step as complete after staggered delay
      timers.push(
        setTimeout(() => {
          setCompletedSteps((prev) => [...prev, i])
          setActiveStep(i + 1)
        }, (i + 1) * 1000)
      )
    })

    // Fire onComplete after all steps done + short pause
    timers.push(
      setTimeout(() => {
        onComplete()
      }, steps.length * 1000 + 600)
    )

    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <div
      style={{
        padding: '48px 32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 300,
      }}
    >
      <p
        style={{
          fontFamily: "'Barlow', sans-serif",
          fontSize: 10,
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.16em',
          color: 'var(--accent)',
          marginBottom: 40,
        }}
      >
        BUILDING YOUR PLAN
      </p>

      <div style={{ width: '100%', maxWidth: 320 }}>
        <AnimatePresence>
          {steps.map((step, i) => {
            const isCompleted = completedSteps.includes(i)
            const isActive = activeStep === i && !isCompleted

            return (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.3 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '12px 0',
                  borderBottom: '1px solid var(--hairline)',
                }}
              >
                {/* Status icon */}
                <div
                  style={{
                    width: 22,
                    height: 22,
                    minWidth: 22,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: isCompleted
                      ? '1px solid var(--accent)'
                      : '1px solid var(--hairline)',
                    background: isCompleted ? 'var(--accent)' : 'transparent',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {isCompleted ? (
                    <Check size={12} strokeWidth={2} style={{ color: '#fff' }} />
                  ) : isActive ? (
                    <Loader2
                      size={12}
                      strokeWidth={2}
                      style={{
                        color: 'var(--accent)',
                        animation: 'spin 1s linear infinite',
                      }}
                    />
                  ) : null}
                </div>

                {/* Step text */}
                <span
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 14,
                    color: isCompleted
                      ? 'var(--ink)'
                      : isActive
                      ? 'var(--ink)'
                      : 'rgba(29,31,32,0.3)',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {step}
                </span>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Spinner keyframes */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
