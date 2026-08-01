'use client'

import { useState, useEffect } from 'react'
import { CheckCircle2, Circle, Clock, Play, Pause, RotateCcw, BookOpen, Quote, Sparkles } from 'lucide-react'

interface TodayPlanProps {
  plan: {
    goal: string
    studyTime: string
    tasks: Array<{ id: number; title: string; completed: boolean; time: string }>
    nextMilestone: string
    recommendedVideo: string
    todayReading: string
    quote: string
    aiMotivation: string
  }
}

export function TodayPlan({ plan }: TodayPlanProps) {
  const [tasks, setTasks] = useState(plan.tasks)
  const [timerSeconds, setTimerSeconds] = useState(25 * 60)
  const [isTimerRunning, setIsTimerRunning] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1)
      }, 1000)
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isTimerRunning, timerSeconds])

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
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
          SECTION 07 — TODAY'S AI PLAN & FOCUS SUITE
        </p>
        <span className="label-muted">FIG. 07 — DAILY EXECUTION</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {/* Left: Goal & Tasks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ border: '1px solid var(--hairline)', padding: '16px' }}>
            <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', letterSpacing: '0.14em' }}>
              TODAY'S PRIMARY GOAL
            </span>
            <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 600, color: 'var(--ink)', margin: 0 }}>
              {plan.goal}
            </h4>
            <p style={{ fontSize: 12, color: 'rgba(29,31,32,0.5)', marginTop: 4, margin: 0 }}>
              {plan.studyTime} · Next Milestone: <strong style={{ color: 'var(--ink)' }}>{plan.nextMilestone}</strong>
            </p>
          </div>

          {/* Task List */}
          <div>
            <p style={{ fontSize: 11, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, marginBottom: 8 }}>
              TODAY'S ACTION ITEMS
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {tasks.map((t) => (
                <div
                  key={t.id}
                  onClick={() => toggleTask(t.id)}
                  style={{
                    border: '1px solid var(--hairline)',
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    cursor: 'pointer',
                    background: t.completed ? 'rgba(89,128,166,0.05)' : 'transparent',
                    transition: 'all 0.15s',
                  }}
                >
                  {t.completed ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--accent)' }} />
                  ) : (
                    <Circle size={16} style={{ color: 'rgba(29,31,32,0.3)' }} />
                  )}

                  <span
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: 13,
                      color: t.completed ? 'rgba(29,31,32,0.4)' : 'var(--ink)',
                      textDecoration: t.completed ? 'line-through' : 'none',
                      flex: 1,
                    }}
                  >
                    {t.title}
                  </span>

                  <span style={{ fontSize: 10, color: 'var(--accent)', fontFamily: "'Barlow', sans-serif" }}>
                    {t.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Middle: Pomodoro Timer Widget */}
        <div style={{ border: '1px solid var(--hairline)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', letterSpacing: '0.14em', marginBottom: 12 }}>
            AI FOCUS TIMER (POMODORO)
          </span>

          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 56,
              fontWeight: 600,
              lineHeight: 0.9,
              color: 'var(--ink)',
              marginBottom: 16,
            }}
          >
            {formatTimer(timerSeconds)}
          </div>

          <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="btn-accent"
              style={{ padding: '8px 16px', fontSize: 12 }}
            >
              {isTimerRunning ? <Pause size={12} /> : <Play size={12} />}
              <span>{isTimerRunning ? 'Pause' : 'Start Focus'}</span>
            </button>

            <button
              onClick={() => { setIsTimerRunning(false); setTimerSeconds(25 * 60); }}
              style={{ padding: '8px 12px', border: '1px solid var(--hairline)', background: 'transparent', cursor: 'pointer' }}
            >
              <RotateCcw size={12} />
            </button>
          </div>

          <p style={{ fontSize: 11, color: 'rgba(29,31,32,0.5)', margin: 0 }}>
            25 min deep focus block · 5 min short break
          </p>
        </div>

        {/* Right: Recommended Video, Reading & Motivation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ border: '1px solid var(--hairline)', padding: '14px' }}>
            <span style={{ fontSize: 10, color: 'var(--accent)', uppercase: true, display: 'block', marginBottom: 4 }}>
              RECOMMENDED TODAY VIDEO
            </span>
            <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)' }}>
              {plan.recommendedVideo}
            </strong>
          </div>

          <div style={{ border: '1px solid var(--hairline)', padding: '14px' }}>
            <span style={{ fontSize: 10, color: 'var(--accent)', uppercase: true, display: 'block', marginBottom: 4 }}>
              TODAY READING
            </span>
            <strong style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)' }}>
              {plan.todayReading}
            </strong>
          </div>

          <div style={{ border: '1px solid var(--accent)', background: 'rgba(89,128,166,0.06)', padding: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <Sparkles size={12} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: 10, color: 'var(--accent)', uppercase: true, fontWeight: 600 }}>
                AI MOTIVATION & QUOTE
              </span>
            </div>
            <p style={{ fontSize: 12, fontFamily: "'Barlow', sans-serif", fontStyle: 'italic', color: 'var(--ink)', margin: 0 }}>
              "{plan.quote}" — {plan.aiMotivation}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
