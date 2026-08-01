'use client'

import { motion } from 'framer-motion'
import { Briefcase, Award, CheckCircle2, ShieldCheck } from 'lucide-react'

interface RecruiterMetric {
  name: string
  score: number
}

interface RecruiterReadinessProps {
  data: {
    overallHiringReadiness: number
    metrics: RecruiterMetric[]
  }
}

export function RecruiterReadiness({ data }: RecruiterReadinessProps) {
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
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Briefcase size={14} /> SECTION 09 — RECRUITER & HIRING READINESS MATRIX
        </p>
        <span className="label-muted">FIG. 09 — HIRING BENCHMARK</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'center' }}>
        {/* Overall Readiness Pill */}
        <div style={{ border: '1px solid var(--accent)', background: 'rgba(89,128,166,0.06)', padding: '24px', textAlign: 'center' }}>
          <ShieldCheck size={28} style={{ color: 'var(--accent)', margin: '0 auto 8px' }} />
          <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', letterSpacing: '0.14em', fontWeight: 600, display: 'block', marginBottom: 6 }}>
            OVERALL HIRING READINESS INDEX
          </span>
          <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 60, color: 'var(--ink)', lineHeight: 0.9, display: 'block', marginBottom: 8 }}>
            {data.overallHiringReadiness}%
          </strong>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'rgba(29,31,32,0.6)', margin: 0 }}>
            Simulated shortlist probability for Tier-1 AI / ML Engineering roles.
          </p>
        </div>

        {/* Recruiter Metrics Bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {data.metrics.map((m, idx) => (
            <div key={m.name} style={{ border: '1px solid var(--hairline)', padding: '12px 14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>{m.name}</span>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: 'var(--accent)' }}>
                  {m.score}%
                </span>
              </div>

              <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${m.score}%` }}
                  transition={{ duration: 0.8, delay: idx * 0.08 }}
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
