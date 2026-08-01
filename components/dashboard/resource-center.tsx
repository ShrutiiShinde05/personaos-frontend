'use client'

import { useState } from 'react'
import { Play, BookOpen, GraduationCap, Bookmark, CheckCircle2, Star, Eye } from 'lucide-react'

interface ResourceCenterProps {
  resources: {
    youtube: Array<{
      id: string
      title: string
      creator: string
      duration: string
      views: string
      difficulty: string
      badge: string
      reason: string
      thumbnail: string
    }>
    books: Array<{
      id: string
      title: string
      author: string
      rating: number
      difficulty: string
      summary: string
    }>
    courses: Array<{
      id: string
      title: string
      provider: string
      duration: string
      certificate: string
      difficulty: string
      recommendation: string
    }>
  }
}

export function ResourceCenter({ resources }: ResourceCenterProps) {
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [watchLaterIds, setWatchLaterIds] = useState<string[]>([])

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  const toggleWatchLater = (id: string) => {
    setWatchLaterIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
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
          SECTION 05 — AI CURATED RESOURCE CENTER
        </p>
        <span className="label-muted">FIG. 05 — YOUTUBE, BOOKS & COURSES</span>
      </div>

      {/* 1. YOUTUBE VIDEO CAROUSEL / GRID */}
      <div style={{ marginBottom: 32 }}>
        <h4
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 20,
            fontWeight: 600,
            color: 'var(--ink)',
            marginBottom: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Play size={18} style={{ color: 'var(--accent)' }} /> YouTube Video Recommendations
        </h4>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {resources.youtube.map((v) => {
            const isSaved = savedIds.includes(v.id)
            const isWatchLater = watchLaterIds.includes(v.id)

            return (
              <div key={v.id} style={{ border: '1px solid var(--hairline)', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 10, uppercase: true, padding: '2px 6px', border: '1px solid var(--accent)', color: 'var(--accent)', fontWeight: 600 }}>
                      {v.badge}
                    </span>
                    <span style={{ fontSize: 10, color: 'rgba(29,31,32,0.5)' }}>{v.difficulty}</span>
                  </div>

                  <h5 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 600, color: 'var(--ink)', marginBottom: 6, lineHeight: 1.2 }}>
                    {v.title}
                  </h5>

                  <p style={{ fontSize: 12, color: 'rgba(29,31,32,0.5)', marginBottom: 10 }}>
                    {v.creator} · {v.duration} · {v.views}
                  </p>

                  <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: 8, marginBottom: 12 }}>
                    <span style={{ fontSize: 10, color: 'var(--accent)', uppercase: true, fontWeight: 600, display: 'block', marginBottom: 4 }}>
                      AI Explanation:
                    </span>
                    <p style={{ fontSize: 11, color: 'rgba(29,31,32,0.7)', lineHeight: 1.4, margin: 0 }}>
                      {v.reason}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, borderTop: '1px solid var(--hairline)', paddingTop: 10 }}>
                  <button
                    onClick={() => toggleSave(v.id)}
                    style={{
                      flex: 1,
                      padding: '6px',
                      fontSize: 11,
                      fontFamily: "'Barlow', sans-serif",
                      border: '1px solid var(--hairline)',
                      background: isSaved ? 'var(--accent)' : 'transparent',
                      color: isSaved ? '#fff' : 'var(--ink)',
                      cursor: 'pointer',
                    }}
                  >
                    {isSaved ? '✔ Saved' : 'Save'}
                  </button>
                  <button
                    onClick={() => toggleWatchLater(v.id)}
                    style={{
                      flex: 1,
                      padding: '6px',
                      fontSize: 11,
                      fontFamily: "'Barlow', sans-serif",
                      border: '1px solid var(--hairline)',
                      background: isWatchLater ? 'rgba(89,128,166,0.15)' : 'transparent',
                      color: 'var(--ink)',
                      cursor: 'pointer',
                    }}
                  >
                    {isWatchLater ? '✔ Watch Later' : 'Watch Later'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 2. BOOKS & COURSES TWO COLUMN LAYOUT */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
        {/* Books Column */}
        <div>
          <h4
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: 'var(--ink)',
              marginBottom: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <BookOpen size={18} style={{ color: 'var(--accent)' }} /> Essential Books
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {resources.books.map((b) => (
              <div key={b.id} style={{ border: '1px solid var(--hairline)', padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <h5 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 600, color: 'var(--ink)', margin: 0 }}>
                    {b.title}
                  </h5>
                  <span style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Star size={12} fill="var(--accent)" /> {b.rating}
                  </span>
                </div>

                <p style={{ fontSize: 12, color: 'rgba(29,31,32,0.5)', marginBottom: 8 }}>
                  Author: {b.author} · Difficulty: {b.difficulty}
                </p>

                <p style={{ fontSize: 12, color: 'rgba(29,31,32,0.7)', lineHeight: 1.4, margin: 0 }}>
                  {b.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Courses Column */}
        <div>
          <h4
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: 'var(--ink)',
              marginBottom: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <GraduationCap size={18} style={{ color: 'var(--accent)' }} /> Industry Courses
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {resources.courses.map((c) => (
              <div key={c.id} style={{ border: '1px solid var(--hairline)', padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <h5 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 600, color: 'var(--ink)', margin: 0 }}>
                    {c.title}
                  </h5>
                  <span style={{ fontSize: 10, color: 'var(--accent)', border: '1px solid var(--hairline)', padding: '2px 6px' }}>
                    {c.difficulty}
                  </span>
                </div>

                <p style={{ fontSize: 12, color: 'rgba(29,31,32,0.5)', marginBottom: 8 }}>
                  {c.provider} · Duration: {c.duration} · {c.certificate}
                </p>

                <p style={{ fontSize: 12, color: 'rgba(29,31,32,0.7)', lineHeight: 1.4, margin: 0 }}>
                  AI Recommendation: {c.recommendation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
