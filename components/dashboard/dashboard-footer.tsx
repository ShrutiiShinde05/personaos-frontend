'use client'

import { Sparkles, Calendar, Clock, CheckCircle2, Eye, Award } from 'lucide-react'

export function DashboardFooter() {
  return (
    <div
      className="bp-frame"
      style={{
        padding: '24px',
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
          SECTION 12 — EXECUTIVE AI SUMMARY & PROJECTED COMPLETION
        </p>
        <span className="label-muted">FIG. 12 — AGENT SYSTEM RECAP</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 20 }}>
        <div style={{ border: '1px solid var(--hairline)', padding: '14px' }}>
          <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', display: 'block' }}>PROGRESS THIS WEEK</span>
          <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, color: 'var(--accent)' }}>+12%</strong>
        </div>

        <div style={{ border: '1px solid var(--hairline)', padding: '14px' }}>
          <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', display: 'block' }}>HOURS STUDIED</span>
          <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, color: 'var(--ink)' }}>18.5 hrs</strong>
        </div>

        <div style={{ border: '1px solid var(--hairline)', padding: '14px' }}>
          <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', display: 'block' }}>PROJECTS COMPLETED</span>
          <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, color: 'var(--ink)' }}>2 Projects</strong>
        </div>

        <div style={{ border: '1px solid var(--hairline)', padding: '14px' }}>
          <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', display: 'block' }}>RESOURCES WATCHED</span>
          <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, color: 'var(--ink)' }}>6 Videos</strong>
        </div>

        <div style={{ border: '1px solid var(--accent)', background: 'rgba(89,128,166,0.06)', padding: '14px' }}>
          <span style={{ fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase', display: 'block', fontWeight: 600 }}>ESTIMATED COMPLETION</span>
          <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, color: 'var(--ink)' }}>Sept 15, 2026</strong>
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'rgba(29,31,32,0.4)' }}>
          PersonaOS v3.4 — Agentic AI Growth Engine
        </span>
        <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'var(--accent)' }}>
          Status: Operational & Continuous Re-sequencing Active
        </span>
      </div>
    </div>
  )
}
