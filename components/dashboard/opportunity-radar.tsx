'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Radar, Sparkles, Calendar, Clock, Award, ExternalLink, Filter, CheckCircle2 } from 'lucide-react'

export interface OpportunityItem {
  id: string
  title: string
  category: string
  eligibility: string
  whyRecommended: string
  applicationWindow: string
  estimatedReadiness: number
  skillsRequired: string[]
  priority: string
  deadline: string
  prepTime: string
  expectedSkillGain: string
  careerImpact: string
  matchScores: {
    matchScore: number
    goalAlignment: number
    skillReadiness: number
    portfolioImpact: number
  }
}

interface OpportunityRadarProps {
  opportunities: OpportunityItem[]
}

const FILTER_CATEGORIES = [
  'All',
  'Hackathons',
  'Courses',
  'Internships',
  'Open Source',
  'Research',
  'Certificates',
]

export function OpportunityRadar({ opportunities }: OpportunityRadarProps) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedOppId, setSelectedOppId] = useState<string | null>(null)
  const [actionNotice, setActionNotice] = useState<string | null>(null)

  if (!opportunities || opportunities.length === 0) return null

  const filteredOpportunities = opportunities.filter((item) => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'Hackathons') return item.category.toLowerCase().includes('hackathon')
    if (activeFilter === 'Courses') return item.category.toLowerCase().includes('course')
    if (activeFilter === 'Internships') return item.category.toLowerCase().includes('intern')
    if (activeFilter === 'Open Source') return item.category.toLowerCase().includes('open source')
    if (activeFilter === 'Research') return item.category.toLowerCase().includes('research')
    if (activeFilter === 'Certificates') return item.category.toLowerCase().includes('certif')
    return true
  })

  const handleAction = (title: string) => {
    setActionNotice(`Added "${title}" to your active roadmap milestone target list.`)
    setTimeout(() => setActionNotice(null), 3500)
  }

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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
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
          <Radar size={14} /> SECTION 05.C — OPPORTUNITY RADAR (CAREER ENGINE)
        </p>
        <span className="label-muted">FIG. 05.C — TARGET CAREER RADAR</span>
      </div>

      {/* Interactive Category Filter Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20, borderBottom: '1px solid var(--hairline)', pb: '12px' }}>
        {FILTER_CATEGORIES.map((filter) => {
          const isActive = activeFilter === filter
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              style={{
                padding: '6px 14px',
                border: isActive ? '1px solid var(--accent)' : '1px solid var(--hairline)',
                background: isActive ? 'var(--accent)' : 'transparent',
                color: isActive ? '#fff' : 'var(--ink)',
                fontFamily: "'Barlow', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {filter}
            </button>
          )
        })}
      </div>

      {actionNotice && (
        <div style={{ border: '1px solid var(--accent)', background: 'rgba(89,128,166,0.08)', padding: '10px 14px', marginBottom: 16, fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sparkles size={14} style={{ color: 'var(--accent)' }} />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Opportunities List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {filteredOpportunities.map((opp, idx) => (
          <motion.div
            key={opp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06, duration: 0.3 }}
            style={{
              border: '1px solid var(--hairline)',
              padding: '20px',
              background: 'transparent',
            }}
          >
            {/* Top row: Category, Priority, Readiness */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 10,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    padding: '2px 8px',
                    border: '1px solid var(--accent)',
                    color: 'var(--accent)',
                  }}
                >
                  {opp.category}
                </span>

                <span style={{ fontSize: 10, fontFamily: "'Barlow', sans-serif", color: 'rgba(29,31,32,0.5)' }}>
                  Eligibility: <strong style={{ color: 'var(--ink)' }}>{opp.eligibility}</strong>
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 10, fontFamily: "'Barlow', sans-serif", color: 'rgba(29,31,32,0.5)' }}>
                  Application Window: <strong style={{ color: 'var(--ink)' }}>{opp.applicationWindow}</strong>
                </span>

                <span style={{ fontSize: 11, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: 'var(--accent)' }}>
                  {opp.estimatedReadiness}% Readiness
                </span>
              </div>
            </div>

            {/* Title & Recommendation Reason */}
            <div style={{ marginBottom: 14 }}>
              <h3
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 24,
                  fontWeight: 600,
                  color: 'var(--ink)',
                  lineHeight: 1.1,
                  margin: '0 0 6px',
                }}
              >
                {opp.title}
              </h3>

              <div
                style={{
                  borderLeft: '2px solid var(--accent)',
                  paddingLeft: 12,
                  margin: '6px 0 12px',
                }}
              >
                <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', fontWeight: 600, display: 'block', marginBottom: 2 }}>
                  WHY PERSONA AI RECOMMENDS THIS:
                </span>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)', lineHeight: 1.4, margin: 0, fontStyle: 'italic' }}>
                  "{opp.whyRecommended}"
                </p>
              </div>
            </div>

            {/* Main content grid: Details on Left, AI Match Visual on Right */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, borderTop: '1px solid var(--hairline)', paddingTop: 14 }}>
              {/* Left Column: Required Skills & Impact Breakdown */}
              <div>
                {/* Skills Chips */}
                <div style={{ marginBottom: 12 }}>
                  <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block', marginBottom: 6 }}>
                    REQUIRED SKILLS & STACK
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {opp.skillsRequired.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          fontFamily: "'Barlow', sans-serif",
                          fontSize: 10,
                          padding: '2px 8px',
                          border: '1px solid var(--hairline)',
                          color: 'var(--ink)',
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Additional Metadata */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 11 }}>
                  <div>
                    <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>DEADLINE</span>
                    <strong style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>{opp.deadline}</strong>
                  </div>

                  <div>
                    <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>PREP TIME</span>
                    <strong style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>{opp.prepTime}</strong>
                  </div>

                  <div>
                    <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>EXPECTED SKILL GAIN</span>
                    <span style={{ fontFamily: "'Barlow', sans-serif", color: 'rgba(29,31,32,0.8)' }}>{opp.expectedSkillGain}</span>
                  </div>

                  <div>
                    <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>CAREER IMPACT</span>
                    <strong style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--accent)' }}>{opp.careerImpact}</strong>
                  </div>
                </div>
              </div>

              {/* Right Column: AI Match Visualization Progress Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block', marginBottom: 2 }}>
                  AI MATCH VISUALIZATION ENGINE
                </span>

                {/* Match Score */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                    <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>Match Score</span>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: 'var(--accent)' }}>
                      {opp.matchScores.matchScore}%
                    </span>
                  </div>
                  <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${opp.matchScores.matchScore}%` }}
                      transition={{ duration: 0.8 }}
                      style={{ height: '100%', background: 'var(--accent)' }}
                    />
                  </div>
                </div>

                {/* Goal Alignment */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                    <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>Goal Alignment</span>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: 'var(--accent)' }}>
                      {opp.matchScores.goalAlignment}%
                    </span>
                  </div>
                  <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${opp.matchScores.goalAlignment}%` }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      style={{ height: '100%', background: 'var(--accent)' }}
                    />
                  </div>
                </div>

                {/* Skill Readiness */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                    <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>Skill Readiness</span>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: 'var(--accent)' }}>
                      {opp.matchScores.skillReadiness}%
                    </span>
                  </div>
                  <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${opp.matchScores.skillReadiness}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      style={{ height: '100%', background: 'var(--accent)' }}
                    />
                  </div>
                </div>

                {/* Portfolio Impact */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
                    <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>Portfolio Impact</span>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: 'var(--accent)' }}>
                      {opp.matchScores.portfolioImpact}%
                    </span>
                  </div>
                  <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${opp.matchScores.portfolioImpact}%` }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      style={{ height: '100%', background: 'var(--accent)' }}
                    />
                  </div>
                </div>

                {/* Action Button */}
                <div style={{ marginTop: 10, textAlign: 'right' }}>
                  <button
                    onClick={() => handleAction(opp.title)}
                    className="btn-accent"
                    style={{
                      padding: '8px 16px',
                      fontSize: 11,
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 600,
                      textTransform: 'uppercase',
                    }}
                  >
                    View Details & Add Target
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
