'use client'

import { useState } from 'react'
import { Play, BookOpen, RefreshCw, Layers, HelpCircle, RotateCcw, Sparkles } from 'lucide-react'

interface DashboardActionsProps {
  onActionTriggered?: (actionName: string) => void
}

export function DashboardActions({ onActionTriggered }: DashboardActionsProps) {
  const [feedback, setFeedback] = useState<string | null>(null)

  const actions = [
    { label: 'Continue Learning', icon: Play, desc: 'Resume Month 3 Pandas Module' },
    { label: "Open Today's Lesson", icon: BookOpen, desc: "Corey Schafer Video + 5 Exercises" },
    { label: 'Generate New Plan', icon: RefreshCw, desc: 'Re-sequence downstream calendar' },
    { label: 'View Resources', icon: Layers, desc: 'Access 14 saved tutorials & books' },
    { label: 'Practice Quiz', icon: HelpCircle, desc: '10-question adaptive assessment' },
    { label: 'Revise Yesterday', icon: RotateCcw, desc: 'Review Python OOP flashcards' },
  ]

  const handleAction = (label: string) => {
    setFeedback(`Executed: ${label}. AI Agent updated workspace context.`)
    if (onActionTriggered) onActionTriggered(label)
    setTimeout(() => setFeedback(null), 3000)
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
          SECTION 11 — QUICK AGENT ACTIONS & TRIGGER SUITE
        </p>
        <span className="label-muted">FIG. 11 — ACTION PALETTE</span>
      </div>

      {feedback && (
        <div style={{ border: '1px solid var(--accent)', background: 'rgba(89,128,166,0.08)', padding: '10px 14px', marginBottom: 16, fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sparkles size={14} style={{ color: 'var(--accent)' }} />
          <span>{feedback}</span>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
        {actions.map((act) => {
          const Icon = act.icon
          return (
            <button
              key={act.label}
              onClick={() => handleAction(act.label)}
              style={{
                border: '1px solid var(--hairline)',
                padding: '14px 16px',
                textAlign: 'left',
                background: 'transparent',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Icon size={14} style={{ color: 'var(--accent)' }} />
                <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, color: 'var(--ink)' }}>
                  {act.label}
                </strong>
              </div>
              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'rgba(29,31,32,0.5)', margin: 0 }}>
                {act.desc}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
