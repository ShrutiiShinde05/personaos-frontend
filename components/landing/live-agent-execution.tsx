'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Terminal, CheckCircle2, Play, RefreshCw, Cpu } from 'lucide-react'

/* Blueprint Frame helper */
function BPFrame({
  children,
  className = '',
  style = {},
}: {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      className={`bp-frame ${className}`}
      style={{
        ...style,
        position: 'relative',
      }}
    >
      <span className="bp-marks" aria-hidden="true" />
      {children}
    </div>
  )
}

const EXECUTION_STEPS = [
  'Reading user goal & parsing natural language target',
  'Building user skill baseline & availability profile',
  'Calculating cognitive learning pace & daily study hours',
  'Selecting curated YouTube, book, and course recommendations',
  'Scanning Opportunity Radar for hackathons & internships',
  'Simulating 180-day future identity & recruiter readiness',
  'Generating adaptive roadmap & landing blocks on calendar',
]

export function LiveAgentExecution() {
  const [completedCount, setCompletedCount] = useState(0)
  const [isSimulating, setIsSimulating] = useState(true)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    if (isSimulating && completedCount < EXECUTION_STEPS.length) {
      interval = setInterval(() => {
        setCompletedCount((prev) => prev + 1)
      }, 450)
    } else if (completedCount >= EXECUTION_STEPS.length) {
      setIsSimulating(false)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isSimulating, completedCount])

  const handleReRun = () => {
    setCompletedCount(0)
    setIsSimulating(true)
  }

  const progressPercent = Math.round((completedCount / EXECUTION_STEPS.length) * 100)

  return (
    <div className="hairline-t" style={{ paddingTop: 48, paddingBottom: 32 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
        <div>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--accent)', margin: '0 0 4px' }}>
            OPERATING SYSTEM TERMINAL LOG
          </p>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 32, lineHeight: 1, color: 'var(--ink)', margin: 0 }}>
            LIVE AGENT EXECUTION
          </h2>
        </div>
        <span className="label-muted">FIG. 04.C — EXECUTION TERMINAL</span>
      </div>

      <BPFrame style={{ padding: '24px', background: 'transparent' }}>
        {/* Terminal Header Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, borderBottom: '1px solid var(--hairline)', pb: '12px', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Terminal size={18} style={{ color: 'var(--accent)' }} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 600, color: 'var(--ink)' }}>
              PersonaOS Kernel Execution Log
            </span>
            <span style={{ fontSize: 10, uppercase: true, padding: '1px 6px', border: '1px solid var(--accent)', color: 'var(--accent)' }}>
              {progressPercent === 100 ? '● EXECUTION COMPLETE' : '⏳ EXECUTING...'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 11, fontFamily: "'Barlow', sans-serif", color: 'rgba(29,31,32,0.5)' }}>
              Progress: <strong style={{ color: 'var(--accent)' }}>{progressPercent}%</strong>
            </span>

            <button
              onClick={handleReRun}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                border: '1px solid var(--hairline)',
                background: 'transparent',
                fontFamily: "'Barlow', sans-serif",
                fontSize: 11,
                fontWeight: 500,
                color: 'var(--ink)',
                cursor: 'pointer',
              }}
            >
              <RefreshCw size={12} className={isSimulating ? 'animate-spin' : ''} />
              <span>Re-run Simulation</span>
            </button>
          </div>
        </div>

        {/* Sequential Step Logs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minHeight: 220 }}>
          {EXECUTION_STEPS.map((stepText, idx) => {
            const isDone = idx < completedCount

            if (!isDone && !isSimulating) return null

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: isDone ? 1 : 0.4, x: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 13,
                  color: isDone ? 'var(--ink)' : 'rgba(29,31,32,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                {isDone ? (
                  <span style={{ color: 'var(--accent)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                    [✓]
                  </span>
                ) : (
                  <span style={{ color: 'rgba(29,31,32,0.3)' }}>
                    [ ]
                  </span>
                )}

                <span style={{ fontWeight: isDone ? 500 : 400 }}>
                  {stepText}
                </span>

                {isDone && (
                  <span style={{ fontSize: 10, color: 'var(--accent)', marginLeft: 'auto', fontFamily: "'Barlow', sans-serif" }}>
                    SUCCESS ({(idx * 14 + 18)}ms)
                  </span>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Progress Bar Footer */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: 14, marginTop: 14 }}>
          <div style={{ height: 4, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
              style={{ height: '100%', background: 'var(--accent)' }}
            />
          </div>
        </div>
      </BPFrame>
    </div>
  )
}
