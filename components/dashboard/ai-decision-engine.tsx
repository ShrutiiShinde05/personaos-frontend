'use client'

import { motion } from 'framer-motion'
import { Sparkles, CheckCircle2, ShieldCheck, Target, Clock, TrendingUp } from 'lucide-react'

export interface DecisionItem {
  id: string
  resourceTitle: string
  creator: string
  type: string
  reasons: string[]
  confidence: number
  priority: string
  impact: string
  estimatedROI: string
  timeRequired: string
  expectedOutcome: string
  scores: {
    decisionScore: number
    prerequisiteMatch: number
    goalAlignment: number
  }
}

interface AIDecisionEngineProps {
  decisions: DecisionItem[]
}

export function AIDecisionEngine({ decisions }: AIDecisionEngineProps) {
  if (!decisions || decisions.length === 0) return null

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
          SECTION 05.B — AI DECISION ENGINE (EXPLANABILITY MATRIX)
        </p>
        <span className="label-muted">FIG. 05.B — ALGORITHMIC JUSTIFICATION</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {decisions.map((dec, idx) => (
          <motion.div
            key={dec.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.3 }}
            style={{
              border: '1px solid var(--hairline)',
              padding: '20px',
              background: 'transparent',
            }}
          >
            {/* Recommendation Title & Header */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: 10,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.14em',
                      color: 'var(--accent)',
                    }}
                  >
                    [{dec.type}]
                  </span>
                  <span
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: 10,
                      padding: '1px 6px',
                      border: '1px solid var(--accent)',
                      color: 'var(--accent)',
                    }}
                  >
                    PRIORITY: {dec.priority}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 22,
                    fontWeight: 600,
                    color: 'var(--ink)',
                    lineHeight: 1.1,
                    margin: 0,
                  }}
                >
                  {dec.resourceTitle}
                </h3>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'rgba(29,31,32,0.5)', margin: '2px 0 0' }}>
                  Curator / Provider: <strong style={{ color: 'var(--ink)' }}>{dec.creator}</strong>
                </p>
              </div>

              {/* Confidence Badge */}
              <div
                style={{
                  border: '1px solid var(--hairline)',
                  padding: '8px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  background: 'rgba(89,128,166,0.04)',
                }}
              >
                <ShieldCheck size={18} style={{ color: 'var(--accent)' }} />
                <div>
                  <span style={{ fontSize: 9, fontFamily: "'Barlow', sans-serif", color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>
                    AI CONFIDENCE
                  </span>
                  <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--accent)', lineHeight: 1 }}>
                    {dec.confidence}%
                  </strong>
                </div>
              </div>
            </div>

            {/* Split Details & Scores Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, borderTop: '1px solid var(--hairline)', paddingTop: 14 }}>
              {/* WHY THIS? Explanations List */}
              <div>
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 10,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.14em',
                    color: 'var(--accent)',
                    marginBottom: 8,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <Sparkles size={12} /> WHY THIS? (STRUCTURED REASONING)
                </p>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {dec.reasons.map((reason, rIdx) => (
                    <li
                      key={rIdx}
                      style={{
                        fontFamily: "'Barlow', sans-serif",
                        fontSize: 12,
                        color: 'rgba(29,31,32,0.8)',
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: 8,
                        lineHeight: 1.4,
                      }}
                    >
                      <CheckCircle2 size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Compact Visualization Bars & Metadata Metrics */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 10,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.14em',
                    color: 'rgba(29,31,32,0.4)',
                    marginBottom: 2,
                  }}
                >
                  DECISION METRICS & SCORE VISUALIZATION
                </p>

                {/* Scores Bars */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {/* Decision Score */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                      <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>Decision Score</span>
                      <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: 'var(--accent)' }}>
                        {dec.scores.decisionScore}%
                      </span>
                    </div>
                    <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${dec.scores.decisionScore}%` }}
                        transition={{ duration: 0.8, delay: idx * 0.05 }}
                        style={{ height: '100%', background: 'var(--accent)' }}
                      />
                    </div>
                  </div>

                  {/* Prerequisite Match */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                      <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>Prerequisite Match</span>
                      <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: 'var(--accent)' }}>
                        {dec.scores.prerequisiteMatch}%
                      </span>
                    </div>
                    <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${dec.scores.prerequisiteMatch}%` }}
                        transition={{ duration: 0.8, delay: idx * 0.05 + 0.1 }}
                        style={{ height: '100%', background: 'var(--accent)' }}
                      />
                    </div>
                  </div>

                  {/* Goal Alignment */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                      <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>Goal Alignment</span>
                      <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: 'var(--accent)' }}>
                        {dec.scores.goalAlignment}%
                      </span>
                    </div>
                    <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${dec.scores.goalAlignment}%` }}
                        transition={{ duration: 0.8, delay: idx * 0.05 + 0.2 }}
                        style={{ height: '100%', background: 'var(--accent)' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Metadata Pills */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, paddingTop: 4 }}>
                  <div style={{ border: '1px solid var(--hairline)', padding: '6px 8px', textAlign: 'center' }}>
                    <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', display: 'block', uppercase: true }}>LEARNING IMPACT</span>
                    <strong style={{ fontSize: 11, fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>{dec.impact}</strong>
                  </div>

                  <div style={{ border: '1px solid var(--hairline)', padding: '6px 8px', textAlign: 'center' }}>
                    <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', display: 'block', uppercase: true }}>ESTIMATED ROI</span>
                    <strong style={{ fontSize: 11, fontFamily: "'Barlow', sans-serif", color: 'var(--accent)' }}>{dec.estimatedROI}</strong>
                  </div>

                  <div style={{ border: '1px solid var(--hairline)', padding: '6px 8px', textAlign: 'center' }}>
                    <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', display: 'block', uppercase: true }}>TIME REQUIRED</span>
                    <strong style={{ fontSize: 11, fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>{dec.timeRequired}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Expected Outcome Footer */}
            <div style={{ borderTop: '1px solid var(--hairline)', marginTop: 12, paddingTop: 8 }}>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'rgba(29,31,32,0.6)', margin: 0 }}>
                <strong style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>Expected Outcome:</strong> {dec.expectedOutcome}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
