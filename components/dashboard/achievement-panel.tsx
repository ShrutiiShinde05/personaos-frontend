'use client'

import { motion } from 'framer-motion'
import { Award, Flame, Zap, Trophy, Rocket, CheckCircle2 } from 'lucide-react'

interface Achievement {
  id: string
  title: string
  description: string
  unlocked: boolean
  badge: string
}

interface AchievementPanelProps {
  achievements: Achievement[]
}

export function AchievementPanel({ achievements }: AchievementPanelProps) {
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
          SECTION 10 — UNLOCKED AGENT BADGES & ACHIEVEMENTS
        </p>
        <span className="label-muted">FIG. 10 — TROPHY SUITE</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {achievements.map((ach, idx) => (
          <motion.div
            key={ach.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.08, duration: 0.3 }}
            whileHover={{ y: -2 }}
            style={{
              border: '1px solid var(--hairline)',
              padding: '18px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              background: ach.unlocked ? 'rgba(89,128,166,0.06)' : 'transparent',
            }}
          >
            {/* Badge Icon */}
            <div
              style={{
                width: 48,
                height: 48,
                border: '1px solid var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                marginBottom: 12,
                background: 'var(--ground)',
              }}
            >
              {ach.badge}
            </div>

            <h5
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 18,
                fontWeight: 600,
                color: 'var(--ink)',
                marginBottom: 4,
              }}
            >
              {ach.title}
            </h5>

            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'rgba(29,31,32,0.6)', lineHeight: 1.4, margin: '0 0 10px' }}>
              {ach.description}
            </p>

            <span
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 10,
                fontWeight: 600,
                textTransform: 'uppercase',
                padding: '2px 8px',
                border: '1px solid var(--accent)',
                color: 'var(--accent)',
              }}
            >
              ✔ UNLOCKED
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
