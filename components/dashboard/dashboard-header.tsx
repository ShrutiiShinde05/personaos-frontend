'use client'

import { useState } from 'react'
import { Sparkles, RefreshCw, Calendar, Download, Flame, Award } from 'lucide-react'

interface DashboardHeaderProps {
  user: {
    name: string
    avatar: string
    role: string
    aiStatus: string
    streakDays: number
    readinessScore: number
    currentGoal: string
  }
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [actionNotice, setActionNotice] = useState<string | null>(null)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setActionNotice('Refreshing AI Agent Memory & Recalibrating Velocity...')
    setTimeout(() => {
      setIsRefreshing(false)
      setActionNotice('AI Agent Recalibrated successfully! Readiness Score updated.')
      setTimeout(() => setActionNotice(null), 3000)
    }, 1200)
  }

  const handleGeneratePlan = () => {
    setActionNotice('Weekly Plan Re-sequenced! Added 3 high-impact Pandas modules to schedule.')
    setTimeout(() => setActionNotice(null), 3500)
  }

  const handleExport = () => {
    setActionNotice('Roadmap JSON exported to memory.')
    setTimeout(() => setActionNotice(null), 3000)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
      {actionNotice && (
        <div
          style={{
            border: '1px solid var(--accent)',
            background: 'rgba(89,128,166,0.08)',
            padding: '10px 16px',
            fontFamily: "'Barlow', sans-serif",
            fontSize: 12,
            color: 'var(--ink)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Sparkles size={14} style={{ color: 'var(--accent)' }} />
          <span>{actionNotice}</span>
        </div>
      )}

      <div
        className="bp-frame"
        style={{
          padding: '20px 24px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 20,
          background: 'transparent',
        }}
      >
        <span className="bp-marks" aria-hidden="true" />

        {/* User Identity & Goal */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Avatar */}
          <div
            style={{
              width: 52,
              height: 52,
              border: '1px solid var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 22,
              fontWeight: 600,
              color: '#fff',
              background: 'var(--accent)',
            }}
          >
            {user.avatar}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2 }}>
              <h2
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 26,
                  fontWeight: 600,
                  color: 'var(--ink)',
                  margin: 0,
                  lineHeight: 1,
                }}
              >
                Hello {user.name}
              </h2>
              <span
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 10,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  padding: '2px 8px',
                  border: '1px solid var(--hairline)',
                  color: 'var(--accent)',
                }}
              >
                {user.role}
              </span>
            </div>

            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'rgba(29,31,32,0.55)', margin: 0 }}>
              Current Goal: <strong style={{ color: 'var(--ink)' }}>{user.currentGoal}</strong>
            </p>
          </div>
        </div>

        {/* AI Stats Pill Group */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
          {/* Status */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase' }}>
              AI STATUS
            </span>
            <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>
              ● {user.aiStatus}
            </span>
          </div>

          <div style={{ width: 1, height: 28, background: 'var(--hairline)' }} />

          {/* Streak */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase' }}>
              STREAK
            </span>
            <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, color: 'var(--ink)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Flame size={14} style={{ color: 'var(--accent)' }} /> {user.streakDays} Days
            </span>
          </div>

          <div style={{ width: 1, height: 28, background: 'var(--hairline)' }} />

          {/* Readiness */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase' }}>
              AI READINESS
            </span>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, color: 'var(--accent)', fontWeight: 600 }}>
              {user.readinessScore}%
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            onClick={handleRefresh}
            title="Refresh AI Memory"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 14px',
              border: '1px solid var(--hairline)',
              background: 'transparent',
              fontFamily: "'Barlow', sans-serif",
              fontSize: 12,
              fontWeight: 500,
              color: 'var(--ink)',
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
            <span>Refresh AI</span>
          </button>

          <button
            onClick={handleGeneratePlan}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 14px',
              border: '1px solid var(--hairline)',
              background: 'transparent',
              fontFamily: "'Barlow', sans-serif",
              fontSize: 12,
              fontWeight: 500,
              color: 'var(--ink)',
              cursor: 'pointer',
            }}
          >
            <Calendar size={12} />
            <span>Weekly Plan</span>
          </button>

          <button
            onClick={handleExport}
            className="btn-accent"
            style={{
              padding: '8px 16px',
              fontSize: 12,
            }}
          >
            <Download size={12} />
            <span>Export Roadmap</span>
          </button>
        </div>
      </div>
    </div>
  )
}
