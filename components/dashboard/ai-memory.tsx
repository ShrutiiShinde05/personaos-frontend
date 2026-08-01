'use client'

import { Brain, Clock, CheckCircle2, ArrowRight } from 'lucide-react'

interface AIMemoryProps {
  memory: {
    timeline: Array<{ period: string; status: string; item: string; type: string }>
    adaptiveNotes: string[]
  }
}

export function AIMemory({ memory }: AIMemoryProps) {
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
          SECTION 09 — LONG-TERM AGENT MEMORY & CONTINUOUS RE-SEQUENCING
        </p>
        <span className="label-muted">FIG. 09 — MEMORY RECALL</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {/* Memory Timeline: Yesterday, Today, Tomorrow */}
        <div>
          <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 600, color: 'var(--ink)', marginBottom: 14 }}>
            Temporal Memory Sequence (Yesterday → Today → Tomorrow)
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {memory.timeline.map((t, idx) => {
              const isPast = t.period === 'Yesterday'
              const isCurrent = t.period === 'Today'

              return (
                <div
                  key={t.period}
                  style={{
                    border: isCurrent ? '1px solid var(--accent)' : '1px solid var(--hairline)',
                    padding: '14px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: isCurrent ? 'rgba(89,128,166,0.06)' : 'transparent',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        padding: '4px 8px',
                        fontSize: 10,
                        fontFamily: "'Barlow', sans-serif",
                        fontWeight: 600,
                        uppercase: true,
                        border: '1px solid var(--hairline)',
                        color: isCurrent ? 'var(--accent)' : 'rgba(29,31,32,0.6)',
                      }}
                    >
                      {t.period}
                    </div>

                    <div>
                      <span style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', display: 'block' }}>
                        {t.status}
                      </span>
                      <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)' }}>
                        {t.item}
                      </strong>
                    </div>
                  </div>

                  <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)' }}>
                    [{t.type}]
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Adaptive Learning Notes */}
        <div>
          <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 600, color: 'var(--ink)', marginBottom: 14 }}>
            Adaptive Memory Notes & Cognitive Context
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {memory.adaptiveNotes.map((note, idx) => (
              <div key={idx} style={{ border: '1px solid var(--hairline)', padding: '14px', background: 'rgba(89,128,166,0.04)' }}>
                <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                  AGENT NOTE 0{idx + 1}
                </span>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'rgba(29,31,32,0.7)', lineHeight: 1.5, margin: 0 }}>
                  {note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
