'use client'

import { Play, CheckCircle2 } from 'lucide-react'

interface YouTubeCardProps {
  title: string
  creator: string
  difficulty: string
  duration: string
  reason: string
  userLevel?: string
  userHours?: string
}

export function YouTubeCard({
  title,
  creator,
  difficulty,
  duration,
  reason,
  userLevel = 'Beginner',
  userHours = '2 hours',
}: YouTubeCardProps) {
  const bulletReasons = [
    `Matches your ${difficulty.toLowerCase()} level (${userLevel} profile)`,
    `Fits your ${userHours} daily study schedule`,
    `Covers prerequisites for your next milestone`,
    reason,
  ]

  return (
    <div
      style={{
        border: '1px solid var(--hairline)',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        marginBottom: 16,
        background: 'transparent',
      }}
    >
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        {/* Thumbnail icon */}
        <div
          style={{
            width: 64,
            height: 64,
            minWidth: 64,
            border: '1px solid var(--hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(89,128,166,0.06)',
          }}
        >
          <Play size={20} strokeWidth={1.5} style={{ color: 'var(--accent)' }} />
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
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
              YOUTUBE VIDEO
            </p>
            <span
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 10,
                padding: '2px 8px',
                border: '1px solid var(--hairline)',
                color: 'rgba(29,31,32,0.6)',
              }}
            >
              {difficulty}
            </span>
          </div>

          <h4
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 600,
              fontSize: 17,
              lineHeight: 1.2,
              color: 'var(--ink)',
              marginBottom: 4,
            }}
          >
            {title}
          </h4>

          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 12,
              color: 'rgba(29,31,32,0.5)',
            }}
          >
            {creator} · {duration}
          </p>
        </div>
      </div>

      {/* WHY THIS RESOURCE - AI Explanation Section */}
      <div
        style={{
          borderTop: '1px solid var(--hairline)',
          paddingTop: 10,
          marginTop: 2,
        }}
      >
        <p
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 10,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.14em',
            color: 'var(--accent)',
            marginBottom: 6,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          AI Recommendation Reason:
        </p>

        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {bulletReasons.map((item, idx) => (
            <li
              key={idx}
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 12,
                color: 'rgba(29,31,32,0.7)',
                display: 'flex',
                alignItems: 'baseline',
                gap: 6,
                lineHeight: 1.4,
              }}
            >
              <CheckCircle2 size={12} strokeWidth={2} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
