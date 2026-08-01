'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  BrainCircuit,
  Zap,
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
  Flame,
  Award,
  BookOpen,
} from 'lucide-react'
import { getAgentMemory, toggleTopicCompletion, UserProfileMemory } from '@/lib/agent-memory'

interface AIDashboardProps {
  goal: string
  answers: Record<number, string | string[]>
  onSwitchToTimeline?: () => void
}

export function AIDashboard({ goal, answers, onSwitchToTimeline }: AIDashboardProps) {
  const [memory, setMemory] = useState<UserProfileMemory>(() => getAgentMemory())

  useEffect(() => {
    setMemory(getAgentMemory())
  }, [goal, answers])

  const handleToggleTopic = (topic: string) => {
    const updated = toggleTopicCompletion(topic)
    setMemory(updated)
  }

  const level = (answers[2] as string) || memory.level || 'Beginner'
  const hours = (answers[3] as string) || memory.hours || '2 hours'
  const timeframe = (answers[4] as string) || memory.timeframe || '9 Months'
  const style = (answers[6] as string) || memory.style || 'Videos'

  const skillBreakdown = [
    { name: 'Domain Fundamentals', level: 85, status: 'Strong' },
    { name: 'Practical Projects', level: 60, status: 'In Progress' },
    { name: 'Data & Math Foundations', level: 75, status: 'Good' },
    { name: 'System Architecture & Deployment', level: 40, status: 'Upcoming' },
  ]

  const todayTasks = [
    { title: 'Watch Module 1 Core Concepts (30m)', topic: 'Variables & Data Types', done: memory.completedTopics.includes('Variables & Data Types') },
    { title: 'Complete Hands-on CLI Task Practice', topic: 'Loops & Conditionals', done: memory.completedTopics.includes('Loops & Conditionals') },
    { title: 'Review 3 Key Concept Notes in Personal Brain', topic: 'Functions & Modules', done: memory.completedTopics.includes('Functions & Modules') },
  ]

  return (
    <div style={{ overflowY: 'auto', height: '100%', padding: '24px' }}>
      {/* 1. AGENT ADAPTATION BANNER (Section 9 Requirement) */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          border: '1px solid var(--accent)',
          background: 'rgba(89,128,166,0.08)',
          padding: '16px 20px',
          marginBottom: 24,
          display: 'flex',
          gap: 14,
          alignItems: 'flex-start',
        }}
      >
        <Sparkles size={20} strokeWidth={1.5} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 10,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: 'var(--accent)',
              }}
            >
              CONTINUOUS ADAPTATION ENGINE
            </span>
            <span
              style={{
                fontSize: 10,
                padding: '1px 6px',
                border: '1px solid var(--accent)',
                color: 'var(--accent)',
              }}
            >
              Active Pace: {(memory.paceMultiplier || 1.15).toFixed(2)}x
            </span>
          </div>
          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              color: 'var(--ink)',
              lineHeight: 1.4,
            }}
          >
            "{memory.adaptationMessage || 'Persona AI has updated your learning plan based on your recent progress.'}"
          </p>
        </div>
      </motion.div>

      {/* 2. USER PROFILE SUMMARY */}
      <div
        style={{
          border: '1px solid var(--hairline)',
          padding: '20px',
          marginBottom: 24,
        }}
      >
        <p
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 10,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: 'rgba(29,31,32,0.4)',
            marginBottom: 12,
          }}
        >
          AGENT USER PROFILE & CONTEXT
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 }}>
          <div>
            <span style={{ fontSize: 11, color: 'rgba(29,31,32,0.4)', display: 'block' }}>TARGET GOAL</span>
            <strong style={{ fontSize: 15, fontFamily: "'Barlow Condensed', sans-serif", color: 'var(--ink)' }}>{goal}</strong>
          </div>
          <div>
            <span style={{ fontSize: 11, color: 'rgba(29,31,32,0.4)', display: 'block' }}>CURRENT LEVEL</span>
            <strong style={{ fontSize: 15, fontFamily: "'Barlow Condensed', sans-serif", color: 'var(--ink)' }}>{level}</strong>
          </div>
          <div>
            <span style={{ fontSize: 11, color: 'rgba(29,31,32,0.4)', display: 'block' }}>DAILY COMMITMENT</span>
            <strong style={{ fontSize: 15, fontFamily: "'Barlow Condensed', sans-serif", color: 'var(--ink)' }}>{hours}/day</strong>
          </div>
          <div>
            <span style={{ fontSize: 11, color: 'rgba(29,31,32,0.4)', display: 'block' }}>TARGET TIMEFRAME</span>
            <strong style={{ fontSize: 15, fontFamily: "'Barlow Condensed', sans-serif", color: 'var(--ink)' }}>{timeframe}</strong>
          </div>
          <div>
            <span style={{ fontSize: 11, color: 'rgba(29,31,32,0.4)', display: 'block' }}>PREFERRED STYLE</span>
            <strong style={{ fontSize: 15, fontFamily: "'Barlow Condensed', sans-serif", color: 'var(--ink)' }}>{style}</strong>
          </div>
        </div>
      </div>

      {/* 3. AI READINESS SCORE & METRICS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        <div style={{ border: '1px solid var(--hairline)', padding: '20px', textAlign: 'center' }}>
          <p style={{ fontSize: 10, uppercase: true, letterSpacing: '0.14em', color: 'rgba(29,31,32,0.4)', marginBottom: 8 }}>
            AI READINESS SCORE
          </p>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 0.9,
              color: 'var(--accent)',
              marginBottom: 6,
            }}
          >
            {memory.readinessScore || 78}%
          </div>
          <p style={{ fontSize: 12, color: 'rgba(29,31,32,0.6)' }}>
            High probability of target completion on pace.
          </p>
        </div>

        <div style={{ border: '1px solid var(--hairline)', padding: '20px', textAlign: 'center' }}>
          <p style={{ fontSize: 10, uppercase: true, letterSpacing: '0.14em', color: 'rgba(29,31,32,0.4)', marginBottom: 8 }}>
            CONSISTENCY STREAK
          </p>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 0.9,
              color: 'var(--ink)',
              marginBottom: 6,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Flame size={36} style={{ color: 'var(--accent)' }} />
            {memory.streakDays || 7} Days
          </div>
          <p style={{ fontSize: 12, color: 'rgba(29,31,32,0.6)' }}>
            +18% velocity vs baseline milestone velocity.
          </p>
        </div>
      </div>

      {/* 4. SKILL RADAR / COMPETENCY BREAKDOWN */}
      <div style={{ border: '1px solid var(--hairline)', padding: '20px', marginBottom: 24 }}>
        <p
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 10,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: 'rgba(29,31,32,0.4)',
            marginBottom: 16,
          }}
        >
          SKILL COMPETENCY BREAKDOWN
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {skillBreakdown.map((s, idx) => (
            <div key={idx}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--ink)' }}>{s.name}</span>
                <span style={{ fontFamily: "'Barlow', sans-serif", color: 'var(--accent)', fontWeight: 600 }}>{s.level}%</span>
              </div>
              <div style={{ height: 6, background: 'rgba(29,31,32,0.08)', width: '100%' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${s.level}%`,
                    background: 'var(--accent)',
                    transition: 'width 0.6s ease',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. TODAY'S FOCUS & TOPIC COMPLETION */}
      <div style={{ border: '1px solid var(--hairline)', padding: '20px', marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 10,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.16em',
              color: 'var(--accent)',
            }}
          >
            TODAY'S AI PRIORITIZED TASKS
          </p>

          {onSwitchToTimeline && (
            <button
              onClick={onSwitchToTimeline}
              style={{
                background: 'transparent',
                border: 'none',
                fontFamily: "'Barlow', sans-serif",
                fontSize: 11,
                color: 'var(--accent)',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              View Full Timeline →
            </button>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {todayTasks.map((t, idx) => (
            <div
              key={idx}
              onClick={() => handleToggleTopic(t.topic)}
              style={{
                border: '1px solid var(--hairline)',
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                cursor: 'pointer',
                background: t.done ? 'rgba(89,128,166,0.05)' : 'transparent',
                transition: 'all 0.15s',
              }}
            >
              {t.done ? (
                <CheckCircle2 size={18} style={{ color: 'var(--accent)' }} />
              ) : (
                <Circle size={18} style={{ color: 'rgba(29,31,32,0.3)' }} />
              )}
              <span
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 13,
                  color: t.done ? 'rgba(29,31,32,0.4)' : 'var(--ink)',
                  textDecoration: t.done ? 'line-through' : 'none',
                  flex: 1,
                }}
              >
                {t.title}
              </span>
              <span style={{ fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase' }}>
                {t.done ? 'COMPLETED' : 'TOGGLE DONE'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
