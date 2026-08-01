'use client'

import { motion } from 'framer-motion'
import { User, ArrowRight, ShieldCheck } from 'lucide-react'

interface IdentityRingProps {
  data: {
    current: string
    future: string
    growthScore: number
    consistencyScore: number
    disciplineScore: number
    confidenceScore: number
  }
}

export function IdentityRing({ data }: IdentityRingProps) {
  const scores = [
    { label: 'Growth Score', score: data.growthScore },
    { label: 'Consistency Score', score: data.consistencyScore },
    { label: 'Discipline Score', score: data.disciplineScore },
    { label: 'Confidence Score', score: data.confidenceScore },
  ]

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
          SECTION 07 — IDENTITY EVOLUTION RING & AGENT SCORES
        </p>
        <span className="label-muted">FIG. 07 — IDENTITY CONVERGENCE</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'center' }}>
        {/* Identity Transformation Banner */}
        <div style={{ border: '1px solid var(--hairline)', padding: '20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', letterSpacing: '0.14em' }}>
            IDENTITY CONVERGENCE VECTOR
          </span>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div style={{ border: '1px solid var(--hairline)', padding: '12px 14px', flex: 1 }}>
              <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>ORIGIN</span>
              <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--ink)' }}>{data.current}</strong>
            </div>

            <ArrowRight size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />

            <div style={{ border: '1px solid var(--accent)', padding: '12px 14px', flex: 1, background: 'rgba(89,128,166,0.06)' }}>
              <span style={{ fontSize: 9, color: 'var(--accent)', uppercase: true, display: 'block', fontWeight: 600 }}>DESTINATION</span>
              <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--accent)' }}>{data.future}</strong>
            </div>
          </div>
        </div>

        {/* 4 Score Gauges */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
          {scores.map((s, idx) => (
            <div key={s.label} style={{ border: '1px solid var(--hairline)', padding: '14px', textAlign: 'center' }}>
              <span style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', display: 'block', marginBottom: 4 }}>
                {s.label}
              </span>
              <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 32, color: 'var(--ink)', lineHeight: 1 }}>
                {s.score}%
              </strong>
              <div style={{ height: 4, background: 'rgba(29,31,32,0.08)', width: '100%', marginTop: 8 }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${s.score}%` }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  style={{ height: '100%', background: 'var(--accent)' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
