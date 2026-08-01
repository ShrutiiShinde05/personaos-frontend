'use client'

import { motion } from 'framer-motion'
import { FolderGit2, TrendingUp, Layers, CheckCircle2 } from 'lucide-react'

interface PortfolioItem {
  item: string
  type: string
  date: string
  strength: number
}

interface PortfolioGrowthProps {
  growth: PortfolioItem[]
}

export function PortfolioGrowth({ growth }: PortfolioGrowthProps) {
  const overallStrength = growth.length > 0 ? growth[growth.length - 1].strength : 92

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
          SECTION 08 — PORTFOLIO GROWTH & PROJECT COMPOUNDING
        </p>
        <span className="label-muted">FIG. 08 — PORTFOLIO VELOCITY</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
        {/* Left: Overall Strength Box */}
        <div style={{ border: '1px solid var(--hairline)', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <span style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', letterSpacing: '0.14em', marginBottom: 6 }}>
            PORTFOLIO STRENGTH INDEX
          </span>
          <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 56, color: 'var(--accent)', lineHeight: 0.9, marginBottom: 8 }}>
            {overallStrength}/100
          </strong>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'rgba(29,31,32,0.6)', margin: 0 }}>
            Top 5% candidate portfolio strength calculated across 6 milestone artifacts.
          </p>
        </div>

        {/* Right: Compounding Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {growth.map((g, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08 }}
              style={{
                border: '1px solid var(--hairline)',
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 10, uppercase: true, padding: '1px 6px', border: '1px solid var(--accent)', color: 'var(--accent)', fontWeight: 600 }}>
                    {g.type}
                  </span>
                  <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)' }}>{g.date}</span>
                </div>
                <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)', display: 'block', marginTop: 4 }}>
                  {g.item}
                </strong>
              </div>

              <div style={{ textAlign: 'right', minWidth: 80 }}>
                <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', display: 'block' }}>Strength</span>
                <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--accent)' }}>
                  {g.strength}%
                </strong>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
