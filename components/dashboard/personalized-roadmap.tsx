'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, CheckCircle2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react'

interface Milestone {
  month: number
  title: string
  hours: string
  difficulty: string
  completion: number
  topics: string[]
  projects: string[]
  aiNotes: string
}

interface PersonalizedRoadmapProps {
  timeline: Milestone[]
}

export function PersonalizedRoadmap({ timeline }: PersonalizedRoadmapProps) {
  const [activeMonth, setActiveMonth] = useState<number>(3) // Month 3 active by default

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
          SECTION 04 — PERSONALIZED ROADMAP & MILESTONE TIMELINE
        </p>
        <span className="label-muted">FIG. 04 — HORIZONTAL TIMELINE</span>
      </div>

      {/* Horizontal Month Selector Bar */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: 8,
          marginBottom: 20,
          overflowX: 'auto',
        }}
      >
        {timeline.map((m) => {
          const isActive = activeMonth === m.month
          const isDone = m.completion === 100

          return (
            <button
              key={m.month}
              onClick={() => setActiveMonth(m.month)}
              style={{
                border: isActive ? '1px solid var(--accent)' : '1px solid var(--hairline)',
                background: isActive ? 'rgba(89,128,166,0.1)' : 'transparent',
                padding: '12px 10px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, fontWeight: 600, color: isActive ? 'var(--accent)' : 'rgba(29,31,32,0.5)' }}>
                  MONTH 0{m.month}
                </span>
                {isDone && <CheckCircle2 size={12} style={{ color: 'var(--accent)' }} />}
              </div>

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
                {m.title}
              </p>

              <div style={{ marginTop: 6, height: 3, background: 'rgba(29,31,32,0.1)' }}>
                <div style={{ height: '100%', width: `${m.completion}%`, background: 'var(--accent)' }} />
              </div>
            </button>
          )
        })}
      </div>

      {/* Expanded Milestone Details Card */}
      <AnimatePresence mode="wait">
        {timeline
          .filter((m) => m.month === activeMonth)
          .map((m) => (
            <motion.div
              key={m.month}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              style={{
                border: '1px solid var(--hairline)',
                padding: '20px',
                background: 'transparent',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
                <div>
                  <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', letterSpacing: '0.14em' }}>
                    ACTIVE MILESTONE — MONTH {m.month}
                  </span>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, fontWeight: 600, color: 'var(--ink)', margin: 0 }}>
                    {m.title}
                  </h3>
                </div>

                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>ESTIMATED HOURS</span>
                    <strong style={{ fontSize: 14, fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>{m.hours}</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>DIFFICULTY</span>
                    <strong style={{ fontSize: 14, fontFamily: "'Barlow', sans-serif", color: 'var(--accent)' }}>{m.difficulty}</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>PROGRESS</span>
                    <strong style={{ fontSize: 14, fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>{m.completion}%</strong>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
                {/* Topics List */}
                <div>
                  <p style={{ fontSize: 11, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, marginBottom: 8 }}>
                    LEARNING TOPICS
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {m.topics.map((t, idx) => (
                      <li key={idx} style={{ fontSize: 13, fontFamily: "'Barlow', sans-serif", color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 10, color: 'var(--accent)' }}>0{idx + 1}.</span> {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Projects List */}
                <div>
                  <p style={{ fontSize: 11, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, marginBottom: 8 }}>
                    CAPSTONE PROJECTS
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {m.projects.map((p, idx) => (
                      <li key={idx} style={{ fontSize: 13, fontFamily: "'Barlow', sans-serif", color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 10, color: 'var(--accent)' }}>⚡</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* AI Notes */}
                <div style={{ border: '1px solid var(--hairline)', padding: '14px', background: 'rgba(89,128,166,0.04)' }}>
                  <p style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', fontWeight: 600, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Sparkles size={12} /> AI AGENT REASONING
                  </p>
                  <p style={{ fontSize: 12, fontFamily: "'Barlow', sans-serif", color: 'rgba(29,31,32,0.7)', lineHeight: 1.5, margin: 0 }}>
                    {m.aiNotes}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  )
}
