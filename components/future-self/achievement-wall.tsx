'use client'

import { motion } from 'framer-motion'
import { Award, Lock, Sparkles, CheckCircle2 } from 'lucide-react'

interface AchievementItem {
  id: string
  title: string
  status: string
  badge: string
  desc: string
}

interface AchievementWallProps {
  achievements: AchievementItem[]
}

export function AchievementWall({ achievements }: AchievementWallProps) {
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
          SECTION 05 — AGENT ACHIEVEMENT WALL (UNLOCKED / LOCKED / FUTURE)
        </p>
        <span className="label-muted">FIG. 05 — TROPHY HORIZON</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
        {achievements.map((ach, idx) => {
          const isUnlocked = ach.status === 'Unlocked'
          const isFuture = ach.status === 'Future'

          return (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.06 }}
              style={{
                border: isUnlocked ? '1px solid var(--accent)' : '1px solid var(--hairline)',
                padding: '18px 16px',
                textAlign: 'center',
                background: isUnlocked ? 'rgba(89,128,166,0.06)' : 'transparent',
                opacity: isFuture ? 0.75 : 1,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  border: '1px solid var(--hairline)',
                  margin: '0 auto 12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                  background: 'var(--ground)',
                }}
              >
                {isUnlocked ? ach.badge : isFuture ? '🚀' : <Lock size={16} style={{ color: 'rgba(29,31,32,0.4)' }} />}
              </div>

              <h5 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 600, color: 'var(--ink)', margin: '0 0 4px' }}>
                {ach.title}
              </h5>

              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'rgba(29,31,32,0.6)', margin: '0 0 10px', lineHeight: 1.4 }}>
                {ach.desc}
              </p>

              <span
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 10,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  padding: '2px 8px',
                  border: isUnlocked ? '1px solid var(--accent)' : '1px solid var(--hairline)',
                  color: isUnlocked ? 'var(--accent)' : 'rgba(29,31,32,0.4)',
                }}
              >
                {isUnlocked ? '✔ UNLOCKED' : isFuture ? 'TARGET HORIZON' : 'LOCKED'}
              </span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
