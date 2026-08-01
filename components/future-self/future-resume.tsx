'use client'

import { motion } from 'framer-motion'
import { FileText, GitBranch, Globe, Star, Award, CheckCircle2 } from 'lucide-react'

interface ResumeData {
  name: string
  title: string
  email: string
  location: string
  summary: string
  skills: string[]
  projects: Array<{ name: string; desc: string }>
  achievements: string[]
  github: string
  portfolio: string
  resumeScore: number
  interviewReadiness: number
}

interface FutureResumeProps {
  resume: ResumeData
}

export function FutureResume({ resume }: FutureResumeProps) {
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
          SECTION 03 — FUTURE RESUME PREVIEW & SNAPSHOT
        </p>
        <span className="label-muted">FIG. 03 — SIMULATED RECRUITER RESUME</span>
      </div>

      {/* Resume Container */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          border: '1px solid var(--hairline)',
          padding: '24px',
          background: 'var(--ground)',
        }}
      >
        {/* Top Header of Resume */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--hairline)', pb: '16px', marginBottom: 16 }}>
          <div>
            <h2
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 28,
                fontWeight: 600,
                color: 'var(--ink)',
                margin: 0,
                lineHeight: 1,
              }}
            >
              {resume.name}
            </h2>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--accent)', fontWeight: 600, margin: '4px 0 0' }}>
              {resume.title}
            </p>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, color: 'rgba(29,31,32,0.5)', margin: '2px 0 0' }}>
              {resume.email} · {resume.location}
            </p>
          </div>

          {/* Scores */}
          <div style={{ display: 'flex', gap: 16 }}>
            <div style={{ border: '1px solid var(--hairline)', padding: '8px 12px', textAlign: 'center' }}>
              <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>RESUME SCORE</span>
              <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, color: 'var(--accent)' }}>
                {resume.resumeScore}/100
              </strong>
            </div>

            <div style={{ border: '1px solid var(--hairline)', padding: '8px 12px', textAlign: 'center' }}>
              <span style={{ fontSize: 9, color: 'rgba(29,31,32,0.4)', uppercase: true, display: 'block' }}>INTERVIEW READINESS</span>
              <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, color: 'var(--ink)' }}>
                {resume.interviewReadiness}%
              </strong>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, marginBottom: 4 }}>
            EXECUTIVE SUMMARY
          </p>
          <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)', lineHeight: 1.5, margin: 0 }}>
            {resume.summary}
          </p>
        </div>

        {/* Skills & Links Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 16 }}>
          {/* Skills */}
          <div>
            <p style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, marginBottom: 6 }}>
              TECHNICAL SKILLS
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {resume.skills.map((s) => (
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

          {/* Links */}
          <div>
            <p style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, marginBottom: 6 }}>
              VERIFIED PORTFOLIO LINKS
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, fontFamily: "'Barlow', sans-serif" }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--accent)' }}>
                <GitBranch size={12} /> {resume.github}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--accent)' }}>
                <Globe size={12} /> {resume.portfolio}
              </span>
            </div>
          </div>
        </div>

        {/* Projects */}
        <div style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, marginBottom: 8 }}>
            HIGHLIGHTED CAPSTONE PROJECTS
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {resume.projects.map((p, idx) => (
              <div key={idx} style={{ border: '1px solid var(--hairline)', padding: '10px 12px' }}>
                <strong style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, color: 'var(--ink)', display: 'block' }}>
                  ⚡ {p.name}
                </strong>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 12, color: 'rgba(29,31,32,0.7)', margin: '2px 0 0' }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <p style={{ fontSize: 10, uppercase: true, color: 'rgba(29,31,32,0.4)', fontWeight: 600, marginBottom: 6 }}>
            HONORS & RECOGNITION
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {resume.achievements.map((ach, idx) => (
              <li key={idx} style={{ fontSize: 12, fontFamily: "'Barlow', sans-serif", color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Award size={12} style={{ color: 'var(--accent)' }} /> {ach}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  )
}
