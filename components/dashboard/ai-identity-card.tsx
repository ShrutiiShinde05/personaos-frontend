'use client'

import { motion } from 'framer-motion'
import { Sparkles, User, Target, Calendar, Clock, Award } from 'lucide-react'

interface AIIdentityCardProps {
  user: {
    name: string
    avatar: string
    role: string
    currentGoal: string
    currentIdentity: string
    futureIdentity: string
    currentLevel: string
    targetLevel: string
    learningStyle: string
    studyHours: string
    targetDate: string
    confidenceScore: number
  }
}

export function AIIdentityCard({ user }: AIIdentityCardProps) {
  const evolutionPercent = 42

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

      {/* Title */}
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
          SECTION 01 — AI IDENTITY & EVOLUTION MATRIX
        </p>
        <span className="label-muted">FIG. 01 — IDENTITY TRANSFORMATION</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'center' }}>
        {/* Left: Identity evolution from current to future */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                border: '1px solid var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 20,
                color: '#fff',
                background: 'var(--accent)',
              }}
            >
              {user.avatar}
            </div>

            <div>
              <span style={{ fontSize: 10, fontFamily: "'Barlow', sans-serif", color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase' }}>
                CURRENT DREAM GOAL
              </span>
              <h3
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 22,
                  fontWeight: 600,
                  color: 'var(--ink)',
                  margin: 0,
                  lineHeight: 1.1,
                }}
              >
                {user.currentGoal}
              </h3>
            </div>
          </div>

          {/* Current Identity vs Future Identity */}
          <div style={{ border: '1px solid var(--hairline)', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', display: 'block' }}>CURRENT IDENTITY</span>
                <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)' }}>{user.currentIdentity}</strong>
              </div>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--accent)' }}>→</span>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase', display: 'block' }}>FUTURE IDENTITY</span>
                <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--accent)' }}>{user.futureIdentity}</strong>
              </div>
            </div>

            {/* Evolution Bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
                <span style={{ color: 'rgba(29,31,32,0.5)' }}>Identity Evolution Progress</span>
                <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{evolutionPercent}% Transformed</span>
              </div>
              <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${evolutionPercent}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  style={{ height: '100%', background: 'var(--accent)' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Middle: Key Level & Preferences Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ border: '1px solid var(--hairline)', padding: '12px 14px' }}>
            <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', display: 'block' }}>CURRENT LEVEL</span>
            <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--ink)' }}>{user.currentLevel}</strong>
          </div>

          <div style={{ border: '1px solid var(--hairline)', padding: '12px 14px' }}>
            <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', display: 'block' }}>TARGET LEVEL</span>
            <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--accent)' }}>{user.targetLevel}</strong>
          </div>

          <div style={{ border: '1px solid var(--hairline)', padding: '12px 14px' }}>
            <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', display: 'block' }}>DAILY STUDY TIME</span>
            <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--ink)' }}>{user.studyHours}</strong>
          </div>

          <div style={{ border: '1px solid var(--hairline)', padding: '12px 14px' }}>
            <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', display: 'block' }}>TARGET DATE</span>
            <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--ink)' }}>{user.targetDate}</strong>
          </div>
        </div>

        {/* Right: Circular Confidence Meter / Gauge */}
        <div style={{ border: '1px solid var(--hairline)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', marginBottom: 12 }}>
            AI CONFIDENCE METER
          </span>

          <div style={{ position: 'relative', width: 90, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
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
                strokeDasharray={`${user.confidenceScore}, 100`}
                strokeLinecap="square"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                initial={{ strokeDasharray: '0, 100' }}
                animate={{ strokeDasharray: `${user.confidenceScore}, 100` }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </svg>
            <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, fontWeight: 600, color: 'var(--ink)', lineHeight: 1 }}>
                {user.confidenceScore}%
              </span>
            </div>
          </div>

          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'rgba(29,31,32,0.6)', margin: 0 }}>
            Estimated 84% mastery probability based on daily momentum.
          </p>
        </div>
      </div>
    </div>
  )
}
