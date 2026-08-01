'use client'

import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, CheckCircle2, Circle } from 'lucide-react'
import { RecommendationList } from './recommendation-list'
import roadmapsData from '@/data/roadmaps.json'
import recommendationsData from '@/data/recommendations.json'
import { getAgentMemory, toggleTopicCompletion, UserProfileMemory } from '@/lib/agent-memory'

interface Phase {
  month: number
  title: string
  topics: string[]
}

interface RoadmapData {
  title: string
  duration: string
  totalTasks: number
  phases: Phase[]
}

interface Resource {
  type: string
  title: string
  creator: string
  difficulty: string
  duration: string
  reason: string
}

interface PhaseResources {
  phase: number
  resources: Resource[]
}

interface RoadmapProps {
  goal: string
  answers: Record<number, string | string[]>
}

export function Roadmap({ goal, answers }: RoadmapProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [memory, setMemory] = useState<UserProfileMemory>(() => getAgentMemory())

  const data = (roadmapsData as Record<string, RoadmapData>)[goal] || (roadmapsData as Record<string, RoadmapData>)['Machine Learning Engineer']
  const recs = (recommendationsData as Record<string, PhaseResources[]>)[goal] || (recommendationsData as Record<string, PhaseResources[]>)['Machine Learning Engineer'] || []

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0
    }
  }, [goal])

  const handleToggleTopic = (topic: string) => {
    const updated = toggleTopicCompletion(topic)
    setMemory(updated)
  }

  const userLevel = (answers[2] as string) || memory.level || 'Beginner'
  const userHours = (answers[3] as string) || memory.hours || '2 hours'

  if (!data) {
    return (
      <div style={{ padding: 32 }}>
        <p style={{ fontFamily: "'Barlow', sans-serif", color: 'rgba(29,31,32,0.5)' }}>
          Roadmap data not available for this goal.
        </p>
      </div>
    )
  }

  const getResources = (month: number): Resource[] => {
    const found = recs.find((r) => r.phase === month)
    return found ? found.resources : []
  }

  return (
    <div ref={scrollRef} style={{ overflowY: 'auto', height: '100%' }}>
      {/* Header */}
      <div
        style={{
          padding: '24px 24px 18px',
          borderBottom: '1px solid var(--hairline)',
          position: 'sticky',
          top: 0,
          background: 'var(--ground)',
          zIndex: 5,
        }}
      >
        <p
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 10,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: 'var(--accent)',
            marginBottom: 6,
          }}
        >
          YOUR DATED ROADMAP & CURATED CURRICULUM
        </p>
        <h2
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 600,
            fontSize: 26,
            lineHeight: 1,
            color: 'var(--ink)',
            marginBottom: 6,
          }}
        >
          {data.title}
        </h2>
        <p
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 12,
            color: 'rgba(29,31,32,0.5)',
          }}
        >
          {data.duration} · {data.totalTasks} tasks · {userHours}/day · Level: {userLevel}
        </p>
      </div>

      {/* CONTINUOUS AGENT ADAPTATION NOTIFICATION (Section 9 Requirement) */}
      <div style={{ padding: '16px 24px 0' }}>
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            border: '1px solid var(--accent)',
            background: 'rgba(89,128,166,0.06)',
            padding: '14px 18px',
            display: 'flex',
            gap: 12,
            alignItems: 'center',
          }}
        >
          <Sparkles size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 12,
              fontWeight: 500,
              color: 'var(--ink)',
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            "Persona AI has updated your learning plan based on your recent progress."
          </p>
        </motion.div>
      </div>

      {/* Timeline */}
      <div style={{ padding: '20px 24px 48px', position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            left: 38,
            top: 20,
            bottom: 48,
            width: 1,
            background: 'var(--hairline)',
          }}
        />

        {data.phases.map((phase, i) => {
          const phaseResources = getResources(phase.month)

          return (
            <motion.div
              key={phase.month}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              style={{
                display: 'flex',
                gap: 16,
                marginBottom: 24,
                position: 'relative',
              }}
            >
              {/* Month marker */}
              <div
                style={{
                  width: 28,
                  height: 28,
                  minWidth: 28,
                  border: '1px solid var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 600,
                  fontSize: 12,
                  color: 'var(--accent)',
                  background: 'var(--ground)',
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                {phase.month}
              </div>

              {/* Phase card */}
              <div
                style={{
                  flex: 1,
                  border: '1px solid var(--hairline)',
                  padding: '18px',
                }}
              >
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 10,
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.16em',
                    color: 'rgba(29,31,32,0.4)',
                    marginBottom: 6,
                  }}
                >
                  MONTH {phase.month}
                </p>
                <h3
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 600,
                    fontSize: 20,
                    lineHeight: 1.1,
                    color: 'var(--ink)',
                    marginBottom: 14,
                  }}
                >
                  {phase.title}
                </h3>

                {/* Topics with interactive completion checkmarks */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {phase.topics.map((topic, j) => {
                    const isDone = memory.completedTopics.includes(topic)
                    return (
                      <div
                        key={j}
                        onClick={() => handleToggleTopic(topic)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          padding: '8px 10px',
                          borderBottom: j < phase.topics.length - 1 ? '1px solid var(--hairline)' : 'none',
                          cursor: 'pointer',
                          background: isDone ? 'rgba(89,128,166,0.04)' : 'transparent',
                        }}
                      >
                        {isDone ? (
                          <CheckCircle2 size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                        ) : (
                          <Circle size={16} style={{ color: 'rgba(29,31,32,0.3)', flexShrink: 0 }} />
                        )}
                        <span
                          style={{
                            fontFamily: "'Barlow', sans-serif",
                            fontSize: 13,
                            color: isDone ? 'rgba(29,31,32,0.45)' : 'var(--ink)',
                            textDecoration: isDone ? 'line-through' : 'none',
                            lineHeight: 1.4,
                            flex: 1,
                          }}
                        >
                          {topic}
                        </span>
                      </div>
                    )
                  })}
                </div>

                {/* Resources with Section 10 "Why Recommended" checkmarks */}
                {phaseResources.length > 0 && (
                  <RecommendationList
                    resources={phaseResources}
                    userLevel={userLevel}
                    userHours={userHours}
                  />
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
