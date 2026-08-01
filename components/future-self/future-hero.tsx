'use client'

import { motion } from 'framer-motion'
import { Sparkles, Calendar, Clock, ShieldCheck, Flame } from 'lucide-react'

interface FutureHeroProps {
  userName: string
  days: number
  heroSummary: string
  subheading: string
}

export function FutureHero({ userName, days, heroSummary, subheading }: FutureHeroProps) {
  return (
    <div
      className="bp-frame"
      style={{
        padding: '32px 24px',
        marginBottom: 24,
        background: 'transparent',
      }}
    >
      <span className="bp-marks" aria-hidden="true" />

      {/* Header Badge */}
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
          <Sparkles size={14} /> SECTION 01 — PERSONA AI FUTURE SELF SIMULATION
        </p>
        <span className="label-muted">BUILD 3.4 — FINAL REPORT ENGINE</span>
      </div>

      {/* Large Title */}
      <div style={{ textAlign: 'center', padding: '16px 0 24px' }}>
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 'calc(36px + 2vw)',
            fontWeight: 600,
            color: 'var(--ink)',
            lineHeight: 0.96,
            margin: '0 0 12px',
            textTransform: 'uppercase',
          }}
        >
          YOU AFTER {days} DAYS
        </motion.h1>

        <p
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 13,
            color: 'rgba(29,31,32,0.5)',
            maxWidth: 720,
            margin: '0 auto',
            lineHeight: 1.5,
          }}
        >
          {subheading}
        </p>
      </div>

      {/* Hero Simulation Box */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        style={{
          border: '1px solid var(--accent)',
          background: 'rgba(89,128,166,0.06)',
          padding: '24px',
          maxWidth: 900,
          margin: '0 auto',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <ShieldCheck size={18} style={{ color: 'var(--accent)' }} />
          <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.14em' }}>
            SIMULATED FUTURE AGENT IDENTITY
          </span>
        </div>

        <h3
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 24,
            fontWeight: 600,
            color: 'var(--ink)',
            lineHeight: 1.2,
            margin: '0 0 10px',
          }}
        >
          "{heroSummary}"
        </h3>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, borderTop: '1px solid var(--hairline)', paddingTop: 12, marginTop: 12 }}>
          <span style={{ fontSize: 11, color: 'rgba(29,31,32,0.6)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Calendar size={12} style={{ color: 'var(--accent)' }} /> Horizon: 180-Day Milestone Execution
          </span>
          <span style={{ fontSize: 11, color: 'rgba(29,31,32,0.6)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Flame size={12} style={{ color: 'var(--accent)' }} /> Projected Completion Probability: 91%
          </span>
        </div>
      </motion.div>
    </div>
  )
}
