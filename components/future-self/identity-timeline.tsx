'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react'

interface MilestoneNode {
  timeframe: string
  title: string
  readiness: number
  confidence: number
  skills: string[]
  projects: string[]
  evolution: string
}

interface IdentityTimelineProps {
  timeline: MilestoneNode[]
}

export function IdentityTimeline({ timeline }: IdentityTimelineProps) {
  const [activeIdx, setActiveIdx] = useState<number>(3) // 180 Days active by default

  return (
    <div
      className="bp-frame"
      style={{
        padding: '24px',
        marginBottom: 24,
        background: 'transparent',
      }}
    >
      <span className="bp-marks" aria-hidden="true" />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <p
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: 'var(--accent)',
            margin: 0,
          }}
        >
          SECTION 02 — IDENTITY EVOLUTION TIMELINE (TODAY → 365 DAYS)
        </p>
        <span className="label-muted">FIG. 02 — CHRONOLOGICAL TRANSFORMATION</span>
      </div>

      {/* Timeline Buttons Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${timeline.length}, 1fr)`, gap: 8, marginBottom: 24, overflowX: 'auto' }}>
        {timeline.map((node, idx) => {
          const isActive = activeIdx === idx
          return (
            <button
              key={node.timeframe}
              onClick={() => setActiveIdx(idx)}
              style={{
                border: isActive ? '1px solid var(--accent)' : '1px solid var(--hairline)',
                background: isActive ? 'rgba(89,128,166,0.1)' : 'transparent',
                padding: '12px 10px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  color: isActive ? 'var(--accent)' : 'rgba(29,31,32,0.4)',
                  display: 'block',
                  marginBottom: 2,
                }}
              >
                {node.timeframe}
              </span>
              <p
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--ink)',
                  margin: 0,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {node.title}
              </p>
            </button>
          )
        })}
      </div>

      {/* Expanded Active Node */}
      {timeline[activeIdx] && (
        <motion.div
          key={timeline[activeIdx].timeframe}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            border: '1px solid var(--hairline)',
            padding: '20px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div>
              <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.14em' }}>
                MILESTONE — {timeline[activeIdx].timeframe}
              </span>
              <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, fontWeight: 600, color: 'var(--ink)', margin: 0 }}>
                {timeline[activeIdx].title}
              </h3>
            </div>

            <div style={{ display: 'flex', gap: 16 }}>
              <div>
                <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>ESTIMATED READINESS</span>
                <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, color: 'var(--accent)' }}>
                  {timeline[activeIdx].readiness}%
                </strong>
              </div>
              <div>
                <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>CONFIDENCE SCORE</span>
                <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, color: 'var(--ink)' }}>
                  {timeline[activeIdx].confidence}%
                </strong>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, borderTop: '1px solid var(--hairline)', paddingTop: 14 }}>
            {/* Skills Unlocked */}
            <div>
              <p style={{ fontSize: 11, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, marginBottom: 8 }}>
                UNLOCKED SKILLS
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {timeline[activeIdx].skills.map((s) => (
                  <span
                    key={s}
                    style={{
                      fontSize: 11,
                      fontFamily: "'Barlow', sans-serif",
                      padding: '3px 8px',
                      border: '1px solid var(--hairline)',
                      color: 'var(--ink)',
                    }}
                  >
                    ✔ {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Projects Completed */}
            <div>
              <p style={{ fontSize: 11, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, marginBottom: 8 }}>
                SHIPPED PROJECTS
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {timeline[activeIdx].projects.map((p) => (
                  <span
                    key={p}
                    style={{
                      fontSize: 11,
                      fontFamily: "'Barlow', sans-serif",
                      padding: '3px 8px',
                      border: '1px solid var(--accent)',
                      color: 'var(--accent)',
                    }}
                  >
                    ⚡ {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Evolution Summary */}
            <div style={{ border: '1px solid var(--accent)', background: 'rgba(89,128,166,0.04)', padding: '12px' }}>
              <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                IDENTITY EVOLUTION TRAJECTORY
              </span>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'var(--ink)', lineHeight: 1.4, margin: 0 }}>
                "{timeline[activeIdx].evolution}"
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
