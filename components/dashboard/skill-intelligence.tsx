'use client'

import { motion } from 'framer-motion'
import { Brain, CheckCircle2, AlertCircle } from 'lucide-react'

interface SkillItem {
  name: string
  progress: number
  category: string
}

interface SkillIntelligenceProps {
  skills: SkillItem[]
}

export function SkillIntelligence({ skills }: SkillIntelligenceProps) {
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
          SECTION 03 — SKILL INTELLIGENCE & GAP ANALYSIS
        </p>
        <span className="label-muted">FIG. 03 — COMPETENCY MATRIX</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
        {/* Left Column: Skill Progress Bars & Gap Analysis */}
        <div>
          <h4
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: 'var(--ink)',
              marginBottom: 16,
            }}
          >
            Core Competency Breakdown
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {skills.map((skill, idx) => {
              const target = 90
              const gap = target - skill.progress

              return (
                <div key={skill.name} style={{ border: '1px solid var(--hairline)', padding: '12px 16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <div>
                      <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)' }}>
                        {skill.name}
                      </strong>
                      <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', marginLeft: 8 }}>
                        [{skill.category}]
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 600, color: 'var(--accent)' }}>
                        {skill.progress}%
                      </span>
                      <span style={{ fontSize: 10, color: gap > 30 ? 'rgba(29,31,32,0.4)' : 'var(--accent)' }}>
                        Gap: -{gap}%
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.progress}%` }}
                      transition={{ duration: 1, delay: idx * 0.08 }}
                      style={{ height: '100%', background: 'var(--accent)' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right Column: Skill Heatmap & Gap Analysis Insights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h4
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: 'var(--ink)',
              marginBottom: 4,
            }}
          >
            Skill Heatmap & AI Priority Matrix
          </h4>

          {/* Heatmap Grid */}
          <div style={{ border: '1px solid var(--hairline)', padding: '16px' }}>
            <p style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', marginBottom: 12 }}>
              COMPETENCY HEATMAP (TARGET = 90%)
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {skills.map((s) => {
                const isHigh = s.progress >= 70
                const isMed = s.progress >= 50 && s.progress < 70
                return (
                  <div
                    key={s.name}
                    style={{
                      border: '1px solid var(--hairline)',
                      padding: '10px 8px',
                      textAlign: 'center',
                      background: isHigh
                        ? 'rgba(89,128,166,0.18)'
                        : isMed
                        ? 'rgba(89,128,166,0.08)'
                        : 'transparent',
                    }}
                  >
                    <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.6)', display: 'block', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                      {s.name}
                    </span>
                    <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--ink)' }}>
                      {s.progress}%
                    </strong>
                  </div>
                )
              })}
            </div>
          </div>

          {/* AI Gap Recommendation Box */}
          <div style={{ border: '1px solid var(--accent)', background: 'rgba(89,128,166,0.06)', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Brain size={16} style={{ color: 'var(--accent)' }} />
              <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'var(--accent)', uppercase: true }}>
                AI GAP DIAGNOSTIC
              </strong>
            </div>

            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)', lineHeight: 1.5, margin: 0 }}>
              Primary gap detected in <strong style={{ color: 'var(--accent)' }}>Deep Learning (20%)</strong> and <strong style={{ color: 'var(--accent)' }}>Machine Learning (45%)</strong>. Your high Python (72%) and SQL (80%) foundations mean you can safely skip introductory syntax and move straight to Scikit-Learn pipelines.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
