'use client'

import { Sparkles, TrendingUp, Lightbulb, CheckCircle2 } from 'lucide-react'

interface AIInsightsProps {
  insights: string[]
}

export function AIInsights({ insights }: AIInsightsProps) {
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
          SECTION 08 — PROACTIVE AI AGENT INSIGHTS
        </p>
        <span className="label-muted">FIG. 08 — LEARNING BEHAVIOR DIAGNOSTICS</span>
      </div>

      <div style={{ border: '1px solid var(--hairline)', padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Sparkles size={20} style={{ color: 'var(--accent)' }} />
          <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 600, color: 'var(--ink)', margin: 0 }}>
            Automated Behavioral Insights & Recommendations
          </h4>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
          {insights.map((insight, idx) => (
            <div
              key={idx}
              style={{
                border: '1px solid var(--hairline)',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                background: 'rgba(89,128,166,0.03)',
              }}
            >
              <Lightbulb size={18} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', letterSpacing: '0.12em', fontWeight: 600 }}>
                  INSIGHT 0{idx + 1}
                </span>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)', lineHeight: 1.4, margin: '2px 0 0' }}>
                  {insight}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
