'use client'

import { ArrowRight, Menu } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { AIChat } from '@/components/agent/ai-chat'
import { FloatingAssistant } from '@/components/agent/floating-assistant'
import { InteractiveCapabilities } from '@/components/landing/interactive-capabilities'
import { LiveAgentExecution } from '@/components/landing/live-agent-execution'

/* ═══════════════════════════════════════════════
   Blueprint Frame — 4 registration marks at corners
   ═══════════════════════════════════════════════ */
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
    <Tag className={`bp-frame ${className}`} style={style} {...rest}>
      <span className="bp-marks" aria-hidden="true" />
      {children}
    </Tag>
  )
}

/* ═══════════════════════════════════════════════
   Section Header (title flush-left, fig label right)
   ═══════════════════════════════════════════════ */
function SectionHead({
  title,
  fig,
}: {
  title: string
  fig: string
}) {
  return (
    <div
      className="section-head"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 32,
      }}
    >
      <h2
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 600,
          fontSize: 36,
          lineHeight: 1,
          color: 'var(--ink)',
        }}
      >
        {title}
      </h2>
      <span className="label-muted">{fig}</span>
    </div>
  )
}

/* ═══════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════ */
export default function LandingPage() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [goalInput, setGoalInput] = useState('')

  return (
    <div className="grid-bg" style={{ minHeight: '100vh' }}>

      {/* ════════════════════ NAV ════════════════════ */}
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
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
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
            BUILD 3.4
          </span>
        </div>

        {/* Desktop links */}
        <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <a href="#capabilities" className="nav-link">How it works</a>
          <a href="/roadmaps" className="nav-link">Roadmaps</a>
          <a href="#product" className="nav-link">Team</a>
          <BPFrame
            as="a"
            href="#hero-goal-input"
            className="btn-accent"
            style={{
              marginLeft: 8,
              padding: '10px 22px',
              fontSize: 12,
              textDecoration: 'none',
            }}
          >
            Open the Demo
          </BPFrame>
        </div>

        {/* Mobile toggle */}
        <button
          className="nav-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          style={{
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--ink)',
          }}
        >
          <Menu size={20} strokeWidth={1.5} />
        </button>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            style={{
              position: 'absolute',
              top: 52,
              left: 0,
              right: 0,
              background: 'var(--ground)',
              borderBottom: '1px solid var(--hairline)',
              padding: '20px 48px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              zIndex: 99,
            }}
          >
            <a href="#capabilities" className="nav-link" onClick={() => setMobileOpen(false)}>How it works</a>
            <a href="/roadmaps" className="nav-link" onClick={() => setMobileOpen(false)}>Roadmaps</a>
            <a href="#product" className="nav-link" onClick={() => setMobileOpen(false)}>Team</a>
          </div>
        )}
      </nav>

      {/* ════════════════════ HERO ════════════════════ */}
      <section
        className="hero-grid page-wrap"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1px 1fr',
          padding: '72px 48px 80px',
          gap: 0,
          alignItems: 'start',
        }}
      >
        {/* ── Left Column ── */}
        <div className="hero-left hero-animate" style={{ paddingRight: 48 }}>
          <p className="label-muted" style={{ marginBottom: 28 }}>
            PERSONAL OPERATING SYSTEM&ensp;/&ensp;WORKING DEMO
          </p>

          <h1
            style={{
              fontSize: 78,
              lineHeight: 0.96,
              color: 'var(--ink)',
              marginBottom: 28,
              maxWidth: 520,
            }}
          >
            Tell it what you want to become.{' '}
            <span style={{ display: 'block', marginTop: 4 }}>It plans the rest.</span>
          </h1>

          <p
            className="hero-animate-delay"
            style={{
              fontSize: 15,
              lineHeight: 1.6,
              color: 'rgba(29,31,32,0.6)',
              maxWidth: 420,
              marginBottom: 32,
            }}
          >
            PersonaOS turns one sentence into a dated roadmap, drops the work onto your real
            calendar, and re-sequences the plan the week you fall behind.
          </p>

          {/* Input + Button as ONE blueprint frame */}
          <BPFrame
            className="hero-animate-delay-2"
            style={{
              display: 'flex',
              maxWidth: 480,
              alignItems: 'stretch',
            }}
          >
            <input
              type="text"
              className="input-inline"
              id="hero-goal-input"
              placeholder="I want to become an ML engineer in 9 months"
              aria-label="Enter your goal"
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') setChatOpen(true) }}
            />
            <button
              className="btn-accent"
              type="button"
              style={{ borderLeft: '1px solid var(--hairline)' }}
              onClick={() => setChatOpen(true)}
            >
              Build the Roadmap
            </button>
          </BPFrame>

          <p
            className="hero-animate-delay-2"
            style={{
              fontSize: 12,
              color: 'rgba(29,31,32,0.38)',
              marginTop: 12,
              fontStyle: 'italic',
            }}
          >
            Try it with any goal — the demo generates a live plan, no account.
          </p>
        </div>

        {/* ── Vertical Divider ── */}
        <div
          className="hero-divider"
          style={{ background: 'var(--hairline)', width: 1, alignSelf: 'stretch' }}
        />

        {/* ── Right Column: Spec Sheet ── */}
        <div className="hero-right hero-animate-delay" style={{ paddingLeft: 48 }}>
          <p className="label" style={{ marginBottom: 24 }}>
            SPECIFICATION
          </p>

          <table className="spec-table">
            <tbody>
              <tr>
                <td>INPUT</td>
                <td>One sentence, plain language</td>
              </tr>
              <tr>
                <td>OUTPUT</td>
                <td>Dated milestones, ordered by prerequisite</td>
              </tr>
              <tr>
                <td>REPLANS</td>
                <td>Nightly, and on every missed block</td>
              </tr>
              <tr>
                <td>READS</td>
                <td>Calendar, saved notes, completion log</td>
              </tr>
            </tbody>
          </table>

          {/* Oversized numeral */}
          <div style={{ marginTop: 48 }}>
            <span className="big-numeral">9</span>
            <p
              style={{
                fontSize: 14,
                color: 'rgba(29,31,32,0.5)',
                marginTop: 8,
                maxWidth: 300,
                lineHeight: 1.5,
              }}
            >
              months of work, sequenced in about four seconds
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════════ CAPABILITIES & AGENT ARCHITECTURE ════════════════════ */}
      <section
        id="capabilities"
        className="hairline-t page-wrap"
        style={{ padding: '56px 48px 64px' }}
      >
        <SectionHead title="Four things it actually does" fig="FIG. 01–04" />

        {/* Interactive Capabilities Cards & HOW PERSONA AI THINKS */}
        <InteractiveCapabilities />

        {/* LIVE AGENT EXECUTION Terminal Log */}
        <LiveAgentExecution />
      </section>

      {/* ════════════════════ PRODUCT SCREENSHOT ════════════════════ */}
      <section
        id="product"
        className="hairline-t page-wrap"
        style={{ padding: '56px 48px 96px' }}
      >
        <SectionHead title="Today, as the system sees it" fig="FIG. 05 — DAILY PLATE" />

        <p
          style={{
            fontSize: 15,
            lineHeight: 1.6,
            color: 'rgba(29,31,32,0.6)',
            maxWidth: 520,
            marginBottom: 32,
          }}
        >
          Four priorities, the blocks they occupy, and what moved since last night. Nothing on this
          screen is aspirational — it is the plan the scheduler committed to.
        </p>

        <BPFrame style={{ padding: 3, maxWidth: 900 }}>
          <Image
            src="/product-screenshot.png"
            alt="PersonaOS planner — weekly calendar view with goal-derived tasks scheduled across real time blocks"
            width={1920}
            height={1080}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            priority
          />
        </BPFrame>
        <p className="fig-caption">
          Fig. 05 — PersonaOS planner interface, daily plate view
        </p>
      </section>

      {/* AI Chat Panel */}
      <AIChat
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        initialGoal={goalInput}
      />

      {/* Floating AI Assistant */}
      <FloatingAssistant />
    </div>
  )
}
