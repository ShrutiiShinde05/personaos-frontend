'use client'

import { motion } from 'framer-motion'
import { Target, TrendingUp, ShieldCheck } from 'lucide-react'

interface ProbabilityData {
  overall: number
  factors: Array<{ label: string; val: number }>
}

interface AchievementProbabilityProps {
  data: ProbabilityData
}

export function AchievementProbability({ data }: AchievementProbabilityProps) {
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
          SECTION 06 — TARGET ACHIEVEMENT PROBABILITY ENGINE
        </p>
        <span className="label-muted">FIG. 06 — PREDICTIVE PROBABILITY GAUGE</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'center' }}>
        {/* Circular Gauge */}
        <div style={{ border: '1px solid var(--hairline)', padding: '24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', letterSpacing: '0.14em', marginBottom: 16 }}>
            PREDICTED SUCCESS PROBABILITY
          </span>

          <div style={{ position: 'relative', width: 140, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
            <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 36 36">
              <path
                stroke="rgba(29,31,32,0.1)"
                strokeWidth="3.5"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <motion.path
                stroke="var(--accent)"
                strokeWidth="3.5"
                strokeDasharray={`${data.overall}, 100`}
                strokeLinecap="square"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                initial={{ strokeDasharray: '0, 100' }}
                animate={{ strokeDasharray: `${data.overall}, 100` }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </svg>

            <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 44, fontWeight: 600, color: 'var(--ink)', lineHeight: 0.9 }}>
                {data.overall}%
              </span>
              <span style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 600, uppercase: true, marginTop: 4 }}>
                HIGH CERTAINTY
              </span>
            </div>
          </div>

          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'rgba(29,31,32,0.6)', margin: 0 }}>
            Simulated using real-time study habits and milestone completion rates.
          </p>
        </div>

        {/* Contributing Factors */}
        <div>
          <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 600, color: 'var(--ink)', marginBottom: 14 }}>
            Contributing Predictive Factors
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {data.factors.map((f, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                  <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>{f.label}</span>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: 'var(--accent)' }}>
                    {f.val}%
                  </span>
                </div>

                <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${f.val}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.08 }}
                    style={{ height: '100%', background: 'var(--accent)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
