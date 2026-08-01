'use client'

import { motion } from 'framer-motion'
import { Sparkles, Heart, Award, CheckCircle2 } from 'lucide-react'

interface AILetterProps {
  letterLines: string[]
}

export function AILetter({ letterLines }: AILetterProps) {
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
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Sparkles size={14} /> SECTION 04 — AI LETTER FROM YOUR FUTURE SELF
        </p>
        <span className="label-muted">EMOTIONAL HIGHLIGHT — 180-DAY HORIZON</span>
      </div>

      {/* Paper Blueprint Card */}
      <div
        style={{
          border: '1px solid var(--accent)',
          background: 'rgba(89,128,166,0.04)',
          padding: '32px 28px',
          maxWidth: 820,
          margin: '0 auto',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, borderBottom: '1px solid var(--hairline)', pb: '12px' }}>
          <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.16em' }}>
            CLASSIFIED AGENT TRANSMISSION
          </span>
          <span style={{ fontSize: 10, fontFamily: "'Barlow', sans-serif", color: 'rgba(29,31,32,0.4)' }}>
            STAMP: VERIFIED INTENTIONAL GROWTH
          </span>
        </div>

        {/* Animated Lines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {letterLines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.4 }}
              style={{
                fontFamily: idx === 0 || idx === letterLines.length - 1 ? "'Barlow Condensed', sans-serif" : "'Barlow', sans-serif",
                fontSize: idx === 0 ? 24 : idx === letterLines.length - 1 ? 20 : 15,
                fontWeight: idx === 0 || idx === letterLines.length - 1 ? 600 : 400,
                color: idx === letterLines.length - 1 ? 'var(--accent)' : 'var(--ink)',
                lineHeight: 1.6,
                margin: 0,
                fontStyle: idx === 0 || idx === letterLines.length - 1 ? 'normal' : 'italic',
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </div>
  )
}
