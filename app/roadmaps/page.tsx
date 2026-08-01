'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Award, ShieldCheck, Sparkles, CheckCircle2, MapPin, Layers } from 'lucide-react'
import roadmapsData from '@/data/roadmaps-library.json'
import { AIChat } from '@/components/agent/ai-chat'

/* Blueprint Frame helper */
function BPFrame({
  children,
  className = '',
  style = {},
  as: Tag = 'div',
  ...rest
}: {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  as?: React.ElementType
  [key: string]: unknown
}) {
  return (
    <Tag className={`bp-frame ${className}`} style={{ ...style, position: 'relative' }} {...rest}>
      <span className="bp-marks" aria-hidden="true" />
      {children}
    </Tag>
  )
}

export default function RoadmapsPage() {
  const [chatOpen, setChatOpen] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState('Machine Learning Engineer')

  const handleOpenRoadmap = (title: string) => {
    setSelectedGoal(`Become a ${title} in 6 months`)
    setChatOpen(true)
  }

  return (
    <div className="grid-bg" style={{ minHeight: '100vh', background: 'var(--ground)' }}>
      {/* ════════════════════ NAV BAR ════════════════════ */}
      <nav
        className="hairline-b"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 48px',
          height: 52,
          position: 'sticky',
          top: 0,
          background: 'rgba(242,242,243,0.94)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          zIndex: 100,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <a
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontFamily: "'Barlow', sans-serif",
              color: 'var(--accent)',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={14} /> Back to Home
          </a>

          <span style={{ color: 'var(--hairline)' }}>|</span>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 600,
                fontSize: 18,
                color: 'var(--ink)',
              }}
            >
              PersonaOS
            </span>
            <span className="label-muted" style={{ fontSize: 10 }}>
              BUILD 3.4 — ROADMAPS LIBRARY
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <a href="/#capabilities" className="nav-link">How it works</a>
          <a href="/roadmaps" className="nav-link" style={{ color: 'var(--accent)', fontWeight: 600 }}>Roadmaps</a>
          <BPFrame
            as="button"
            className="btn-accent"
            onClick={() => { setSelectedGoal('Machine Learning Engineer'); setChatOpen(true); }}
            style={{
              padding: '8px 18px',
              fontSize: 11,
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 600,
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Generate Custom Plan
          </BPFrame>
        </div>
      </nav>

      {/* ════════════════════ PAGE HEADER ════════════════════ */}
      <section className="page-wrap" style={{ padding: '48px 48px 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <p className="label-muted" style={{ marginBottom: 12 }}>
              CAREER ARCHITECTURE LIBRARY&ensp;/&ensp;CURATED ROADMAPS
            </p>
            <h1
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 54,
                fontWeight: 600,
                lineHeight: 0.96,
                color: 'var(--ink)',
                margin: '0 0 14px',
                textTransform: 'uppercase',
              }}
            >
              CURATED CAREER ROADMAPS
            </h1>
            <p
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 15,
                lineHeight: 1.55,
                color: 'rgba(29,31,32,0.6)',
                maxWidth: 640,
                margin: 0,
              }}
            >
              Select any career path to inspect prerequisite milestones, estimated completion velocity,
              required skill stacks, and expected hiring outcome.
            </p>
          </div>

          {/* Stats Box */}
          <BPFrame style={{ padding: '16px 20px', minWidth: 240, textAlign: 'center' }}>
            <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', letterSpacing: '0.14em', fontWeight: 600, display: 'block', marginBottom: 4 }}>
              AVAILABLE BLUEPRINT TRACKS
            </span>
            <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 44, color: 'var(--ink)', lineHeight: 0.9 }}>
              10 CAREERS
            </strong>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'rgba(29,31,32,0.5)', margin: '4px 0 0' }}>
              Indexed against real industry hiring criteria
            </p>
          </BPFrame>
        </div>
      </section>

      {/* ════════════════════ ROADMAP CARDS GRID ════════════════════ */}
      <section className="page-wrap" style={{ padding: '0 48px 80px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
            gap: 24,
          }}
        >
          {roadmapsData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
            >
              <BPFrame style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* Header Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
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
                    {item.category}
                  </span>

                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 600, color: 'var(--accent)' }}>
                    {item.hiringReadiness}% Hiring Readiness
                  </span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 26,
                    fontWeight: 600,
                    color: 'var(--ink)',
                    lineHeight: 1.1,
                    margin: '0 0 12px',
                  }}
                >
                  {item.title}
                </h3>

                {/* Details Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, padding: '10px 0', borderTop: '1px solid var(--hairline)', borderBottom: '1px solid var(--hairline)', marginBottom: 14 }}>
                  <div>
                    <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>DURATION</span>
                    <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'var(--ink)' }}>{item.duration}</strong>
                  </div>

                  <div>
                    <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>DIFFICULTY</span>
                    <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'var(--ink)' }}>{item.difficulty}</strong>
                  </div>

                  <div>
                    <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>PROJECTS</span>
                    <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'var(--accent)' }}>{item.projectCount} Projects</strong>
                  </div>
                </div>

                {/* Outcome */}
                <div style={{ marginBottom: 14, flex: 1 }}>
                  <span style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                    CAREER OUTCOME
                  </span>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'rgba(29,31,32,0.7)', lineHeight: 1.4, margin: 0 }}>
                    "{item.outcome}"
                  </p>
                </div>

                {/* Skills Chips */}
                <div style={{ marginBottom: 16 }}>
                  <span style={{ fontSize: 9, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, display: 'block', marginBottom: 6 }}>
                    CORE SKILL STACK
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {item.skills.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontSize: 10,
                          fontFamily: "'Barlow', sans-serif",
                          padding: '2px 6px',
                          border: '1px solid var(--hairline)',
                          color: 'var(--ink)',
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <div style={{ paddingTop: 12, borderTop: '1px solid var(--hairline)', textAlign: 'right' }}>
                  <button
                    onClick={() => handleOpenRoadmap(item.title)}
                    className="btn-accent"
                    style={{
                      width: '100%',
                      padding: '10px',
                      fontSize: 11,
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                    }}
                  >
                    <Sparkles size={12} /> View Sample Roadmap
                  </button>
                </div>
              </BPFrame>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AIChat Modal for generating roadmap */}
      <AIChat
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        initialGoal={selectedGoal}
      />
    </div>
  )
}
