'use client'

import { motion } from 'framer-motion'
import { Sparkles, Quote } from 'lucide-react'

export function FutureFooter() {
  return (
    <div
      className="bp-frame"
      style={{
        padding: '32px 24px',
        background: 'transparent',
      }}
    >
      <span className="bp-marks" aria-hidden="true" />

      {/* Quote Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          border: '1px solid var(--accent)',
          background: 'rgba(89,128,166,0.06)',
          padding: '28px 24px',
          textAlign: 'center',
          maxWidth: 800,
          margin: '0 auto 24px',
        }}
      >
        <Quote size={24} style={{ color: 'var(--accent)', margin: '0 auto 10px', display: 'block' }} />
        <h3
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 26,
            fontWeight: 600,
            color: 'var(--ink)',
            lineHeight: 1.3,
            margin: '0 0 8px',
          }}
        >
          "The person you become is created by the actions you repeat today."
        </h3>
        <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--accent)', fontWeight: 600, margin: 0, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          — PERSONA AI OPERATING SYSTEM
        </p>
      </motion.div>

      {/* System Footer Bar */}
      <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'rgba(29,31,32,0.4)' }}>
          PersonaOS Build 3.4 — Agentic AI Future Simulation Report
        </span>
        <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'var(--accent)', fontWeight: 600 }}>
          "We do not simply recommend resources. We simulate who you can become."
        </span>
      </div>
    </div>
  )
}
