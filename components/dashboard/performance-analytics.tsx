'use client'

import { motion } from 'framer-motion'
import { TrendingUp, ArrowUpRight } from 'lucide-react'

interface AnalyticItem {
  id: string
  label: string
  value: number
  unit: string
  change: string
  trend: string
}

interface PerformanceAnalyticsProps {
  analytics: AnalyticItem[]
}

export function PerformanceAnalytics({ analytics }: PerformanceAnalyticsProps) {
  const miniBarHeights = [
    [40, 60, 55, 80, 75, 90, 88],
    [50, 70, 65, 85, 92, 94, 96],
    [30, 45, 60, 70, 85, 80, 88],
    [60, 65, 75, 80, 85, 90, 91],
    [40, 50, 55, 65, 70, 72, 75],
    [55, 60, 72, 80, 84, 86, 89],
  ]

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
          SECTION 02 — AI PERFORMANCE ANALYTICS
        </p>
        <span className="label-muted">FIG. 02 — METRIC VELOCITIES</span>
      </div>

      {/* 6 Analytics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
        {analytics.map((item, idx) => {
          const bars = miniBarHeights[idx % miniBarHeights.length]

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.3 }}
              style={{
                border: '1px solid var(--hairline)',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 10, color: 'rgba(29,31,32,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    {item.label}
                  </span>
                  <span style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <ArrowUpRight size={12} /> {item.change}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 12 }}>
                  <span
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: 48,
                      fontWeight: 600,
                      lineHeight: 0.9,
                      color: 'var(--ink)',
                    }}
                  >
                    {item.value}
                  </span>
                  <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: 14, color: 'var(--accent)', fontWeight: 600 }}>
                    {item.unit}
                  </span>
                </div>
              </div>

              {/* Small Bar Graph Visual */}
              <div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 28, borderBottom: '1px solid var(--hairline)', paddingBottom: 2 }}>
                  {bars.map((h, bIdx) => (
                    <motion.div
                      key={bIdx}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: idx * 0.05 + bIdx * 0.04, duration: 0.5 }}
                      style={{
                        flex: 1,
                        background: bIdx === bars.length - 1 ? 'var(--accent)' : 'rgba(29,31,32,0.18)',
                      }}
                    />
                  ))}
                </div>

                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 10, color: 'rgba(29,31,32,0.4)', marginTop: 6, margin: 0 }}>
                  7-Day Trend Line
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
