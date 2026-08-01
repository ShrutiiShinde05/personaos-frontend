'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Cpu, Brain, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react'

/* Blueprint Frame helper */
function BPFrame({
  children,
  className = '',
  style = {},
  onClick,
}: {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={`bp-frame ${className}`}
      style={{
        ...style,
        position: 'relative',
      }}
    >
      <span className="bp-marks" aria-hidden="true" />
      {children}
    </div>
  )
}

/* Data for the 4 Capabilities */
const CAPABILITIES_DATA = [
  {
    num: '01',
    tag: 'ROADMAP',
    title: 'One sentence becomes twelve dated weeks',
    body: 'Milestones in prerequisite order, each with an hours-per-week estimate you can argue with.',
    input: 'Single natural language aspiration sentence (e.g. "Become an ML engineer in 9 months")',
    reasoning: 'Deconstructs high-level career goals into dependency DAGs, ordering foundational math before neural networks.',
    processing: 'Synthesizes prerequisite constraints, estimates topic complexity scores, and allocates target weekly hours.',
    output: 'Chronologically ordered 12-month milestone timeline with topic level breakdowns.',
  },
  {
    num: '02',
    tag: 'SCHEDULE',
    title: 'The plan lands on your real calendar',
    body: 'It reads the blocks you already have free and places study where it fits, not where a template says.',
    input: 'Real calendar availability slots, daily commitment hours, and preferred study blocks.',
    reasoning: 'Evaluates cognitive energy curves and places deep work during peak focus hours without double-booking.',
    processing: 'Runs non-linear constraint optimization matching study tasks to unallocated calendar gaps.',
    output: 'Direct calendar event integration with automated reminders and Pomodoro focus blocks.',
  },
  {
    num: '03',
    tag: 'RECALL',
    title: 'Notes stay attached to the milestone',
    body: 'Saved articles, code and reflections index against the week they belong to, so revision starts from your own words.',
    input: 'User notes, saved video timestamps, repository links, and flashcard reflections.',
    reasoning: 'Associates user-generated notes with milestone concepts to reinforce spaced repetition retrieval.',
    processing: 'Indexes text embeddings into local vector store attached to specific learning modules.',
    output: 'Searchable digital brain indexed by milestone topic for instant revision context.',
  },
  {
    num: '04',
    tag: 'DRIFT',
    title: 'Miss a week and the plan rewrites itself',
    body: 'No red streak. PersonaOS re-sequences what\'s left and tells you the new finish date.',
    input: 'Missed daily focus blocks, delayed milestones, and completion velocity changes.',
    reasoning: 'Removes guilt-inducing streak penalties by treating delay as a parameter to recalibrate, not fail.',
    processing: 'Re-runs greedy schedule optimizer, shifting uncompleted dependencies into future open blocks.',
    output: 'Updated finish date prediction card and re-sequenced calendar agenda.',
  },
]

/* Data for Multi-Agent Pipeline Nodes */
const AGENTS_PIPELINE = [
  {
    id: 'goal',
    name: 'Goal Input',
    role: 'Aspiration Parser',
    desc: 'Extracts target career role, timeframe, and intent from plain text user input.',
    input: 'Raw text sentence',
    output: 'Structured goal entity',
  },
  {
    id: 'interview',
    name: 'Interview Agent',
    role: 'Diagnostic Interviewer',
    desc: 'Conducts sequential 7-question interview to evaluate current skill level and availability.',
    input: 'User answers',
    output: 'Skill baseline matrix',
  },
  {
    id: 'memory',
    name: 'Memory Agent',
    role: 'Context & Persistence Engine',
    desc: 'Stores profile data in localStorage, tracking completed topics, pace multipliers, and streaks.',
    input: 'Progress state',
    output: 'Local state profile',
  },
  {
    id: 'planning',
    name: 'Planning Agent',
    role: 'Roadmap & Calendar Sequencer',
    desc: 'Generates dated milestones ordered by dependency DAG and places blocks on user calendar.',
    input: 'Baseline + Goal',
    output: 'Dated roadmap',
  },
  {
    id: 'decision',
    name: 'Decision Engine',
    role: 'Curriculum & Explainability AI',
    desc: 'Selects YouTube, book, course, and project resources with structured WHY THIS explanations.',
    input: 'Milestone topics',
    output: 'Curated resource deck',
  },
  {
    id: 'opportunity',
    name: 'Opportunity Radar',
    role: 'Career Matching Intelligence',
    desc: 'Scans upcoming hackathons, internships, competitions, and open-source sprints matched to readiness.',
    input: 'User timeline',
    output: 'Career opportunity deck',
  },
  {
    id: 'future',
    name: 'Future Self Engine',
    role: 'Identity Simulator',
    desc: 'Simulates 180-day identity evolution, future resume snapshot, letter from future self, and readiness gauge.',
    input: 'Consistency vector',
    output: 'Simulated future report',
  },
  {
    id: 'adaptation',
    name: 'Continuous Adaptation',
    role: 'Re-sequencing Controller',
    desc: 'Monitors daily task completion and automatically re-sequences schedule when user falls behind.',
    input: 'Daily completion logs',
    output: 'Recalibrated roadmap',
  },
]

export function InteractiveCapabilities() {
  const [selectedCardIdx, setSelectedCardIdx] = useState<number | null>(null)
  const [selectedAgentId, setSelectedAgentId] = useState<string>('planning')

  const toggleCard = (idx: number) => {
    setSelectedCardIdx((prev) => (prev === idx ? null : idx))
  }

  const selectedAgent = AGENTS_PIPELINE.find((a) => a.id === selectedAgentId) || AGENTS_PIPELINE[3]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
      {/* 1. FOUR CAPABILITY CARDS WITH INTERACTIVE EXPANSION */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--accent)' }}>
            INTERACTIVE SYSTEM CAPABILITIES — CLICK ANY CARD TO INSPECT AI LOGIC
          </p>
          <span className="label-muted">FIG. 01–04</span>
        </div>

        <div className="capabilities-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {CAPABILITIES_DATA.map((card, idx) => {
            const isSelected = selectedCardIdx === idx

            return (
              <div key={card.num} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <BPFrame
                  onClick={() => toggleCard(idx)}
                  style={{
                    padding: '28px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    border: isSelected ? '1px solid var(--accent)' : '1px solid var(--hairline)',
                    background: isSelected ? 'rgba(89,128,166,0.06)' : 'transparent',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <p className="label" style={{ margin: 0 }}>
                      {card.num} — {card.tag}
                    </p>
                    <span style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600 }}>
                      {isSelected ? '▲ HIDE AI PANEL' : '▼ INSPECT AI'}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 600,
                      fontSize: 24,
                      lineHeight: 1.05,
                      color: 'var(--ink)',
                      marginBottom: 12,
                    }}
                  >
                    {card.title}
                  </h3>

                  <p
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: 13.5,
                      lineHeight: 1.55,
                      color: 'rgba(29,31,32,0.6)',
                    }}
                  >
                    {card.body}
                  </p>
                </BPFrame>

                {/* Expanded AI Blueprint Panel for Card */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        style={{
                          border: '1px solid var(--accent)',
                          background: 'rgba(89,128,166,0.04)',
                          padding: '16px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 8,
                          fontSize: 12,
                        }}
                      >
                        <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--accent)', margin: 0 }}>
                          AI BLUEPRINT EXPLANATION PANEL
                        </p>

                        <div>
                          <strong style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>• Input:</strong>{' '}
                          <span style={{ color: 'var(--ink)' }}>{card.input}</span>
                        </div>

                        <div>
                          <strong style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>• AI Reasoning:</strong>{' '}
                          <span style={{ color: 'var(--ink)' }}>{card.reasoning}</span>
                        </div>

                        <div>
                          <strong style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>• Processing:</strong>{' '}
                          <span style={{ color: 'var(--ink)' }}>{card.processing}</span>
                        </div>

                        <div>
                          <strong style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>• Output:</strong>{' '}
                          <span style={{ color: 'var(--ink)' }}>{card.output}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>

      {/* 2. HOW PERSONA AI THINKS — MULTI-AGENT PIPELINE */}
      <div className="hairline-t" style={{ paddingTop: 40 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
          <div>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--accent)', margin: '0 0 4px' }}>
              AGENTIC PIPELINE ARCHITECTURE
            </p>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 32, lineHeight: 1, color: 'var(--ink)', margin: 0 }}>
              HOW PERSONA AI THINKS
            </h2>
          </div>
          <span className="label-muted">FIG. 04.B — MULTI-AGENT ARCHITECTURE</span>
        </div>

        {/* Pipeline Nodes Flow (Horizontal/Grid Flow) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: 10,
            marginBottom: 20,
          }}
        >
          {AGENTS_PIPELINE.map((agent, idx) => {
            const isSelected = selectedAgentId === agent.id

            return (
              <button
                key={agent.id}
                onClick={() => setSelectedAgentId(agent.id)}
                style={{
                  border: isSelected ? '1px solid var(--accent)' : '1px solid var(--hairline)',
                  background: isSelected ? 'rgba(89,128,166,0.12)' : 'transparent',
                  padding: '14px 10px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <span style={{ fontSize: 10, fontFamily: "'Barlow Condensed', sans-serif", color: 'var(--accent)', fontWeight: 600 }}>
                  STEP 0{idx + 1}
                </span>

                <strong
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 15,
                    fontWeight: 600,
                    color: 'var(--ink)',
                    lineHeight: 1.1,
                  }}
                >
                  {agent.name}
                </strong>

                <span style={{ fontSize: 9, fontFamily: "'Barlow', sans-serif", color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase' }}>
                  {agent.role}
                </span>
              </button>
            )
          })}
        </div>

        {/* Expanded Selected Agent Blueprint Panel */}
        {selectedAgent && (
          <motion.div
            key={selectedAgent.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <BPFrame style={{ padding: '24px', background: 'transparent' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Cpu size={20} style={{ color: 'var(--accent)' }} />
                  <div>
                    <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', letterSpacing: '0.14em', fontWeight: 600 }}>
                      ACTIVE AGENT NODE SPECIFICATION
                    </span>
                    <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, fontWeight: 600, color: 'var(--ink)', margin: 0, lineHeight: 1 }}>
                      {selectedAgent.name} [{selectedAgent.role}]
                    </h3>
                  </div>
                </div>

                <span style={{ fontSize: 10, uppercase: true, padding: '2px 8px', border: '1px solid var(--accent)', color: 'var(--accent)' }}>
                  AGENT NODE ACTIVE
                </span>
              </div>

              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 14, color: 'rgba(29,31,32,0.7)', lineHeight: 1.5, marginBottom: 16 }}>
                {selectedAgent.desc}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, borderTop: '1px solid var(--hairline)', paddingTop: 14 }}>
                <div>
                  <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                    AGENT INPUT CONSTRAINTS
                  </span>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)', margin: 0 }}>
                    {selectedAgent.input}
                  </p>
                </div>

                <div>
                  <span style={{ fontSize: 10, uppercase: true, color: 'var(--accent)', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                    GENERATED AGENT ARTIFACT
                  </span>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)', margin: 0 }}>
                    {selectedAgent.output}
                  </p>
                </div>
              </div>
            </BPFrame>
          </motion.div>
        )}
      </div>
    </div>
  )
}
