'use client'

import { useState } from 'react'
import { Code, Play, CheckCircle2, Clock, Terminal } from 'lucide-react'

interface ProjectItem {
  id: string
  title: string
  difficulty: string
  skills: string[]
  estimatedTime: string
  description: string
}

interface ProjectLabProps {
  projects: ProjectItem[]
}

export function ProjectLab({ projects }: ProjectLabProps) {
  const [startedIds, setStartedIds] = useState<string[]>(['p1'])

  const handleStart = (id: string) => {
    setStartedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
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
          SECTION 06 — AI HANDS-ON PROJECT LAB
        </p>
        <span className="label-muted">FIG. 06 — CAPSTONE SUITE</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        {projects.map((p) => {
          const isStarted = startedIds.includes(p.id)

          return (
            <div
              key={p.id}
              style={{
                border: '1px solid var(--hairline)',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: isStarted ? 'rgba(89,128,166,0.04)' : 'transparent',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      border: '1px solid var(--hairline)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(89,128,166,0.08)',
                    }}
                  >
                    <Terminal size={18} style={{ color: 'var(--accent)' }} />
                  </div>

                  <span style={{ fontSize: 10, uppercase: true, padding: '2px 8px', border: '1px solid var(--hairline)', color: 'var(--accent)' }}>
                    {p.difficulty}
                  </span>
                </div>

                <h4
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 20,
                    fontWeight: 600,
                    color: 'var(--ink)',
                    marginBottom: 6,
                  }}
                >
                  {p.title}
                </h4>

                <p style={{ fontSize: 12, color: 'rgba(29,31,32,0.6)', lineHeight: 1.4, marginBottom: 12 }}>
                  {p.description}
                </p>

                {/* Skills Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 14 }}>
                  {p.skills.map((s) => (
                    <span
                      key={s}
                      style={{
                        fontSize: 10,
                        fontFamily: "'Barlow', sans-serif",
                        padding: '2px 6px',
                        border: '1px solid var(--hairline)',
                        color: 'rgba(29,31,32,0.6)',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--hairline)', paddingTop: 12 }}>
                <span style={{ fontSize: 11, color: 'rgba(29,31,32,0.5)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={12} /> {p.estimatedTime}
                </span>

                <button
                  onClick={() => handleStart(p.id)}
                  className={isStarted ? '' : 'btn-accent'}
                  style={{
                    padding: '6px 14px',
                    fontSize: 11,
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    border: isStarted ? '1px solid var(--hairline)' : 'none',
                    background: isStarted ? 'transparent' : 'var(--accent)',
                    color: isStarted ? 'var(--accent)' : '#fff',
                  }}
                >
                  {isStarted ? '✔ Active Project' : 'Start Project'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
