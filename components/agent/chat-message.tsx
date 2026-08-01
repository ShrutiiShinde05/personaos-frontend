'use client'

interface ChatMessageProps {
  type: 'ai' | 'user'
  content: string
}

export function ChatMessage({ type, content }: ChatMessageProps) {
  const isAI = type === 'ai'

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isAI ? 'flex-start' : 'flex-end',
        marginBottom: 16,
      }}
    >
      <div style={{ maxWidth: '85%' }}>
        {/* Sender label */}
        <p
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 10,
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: isAI ? 'var(--accent)' : 'rgba(29,31,32,0.4)',
            marginBottom: 6,
            textAlign: isAI ? 'left' : 'right',
          }}
        >
          {isAI ? 'PERSONA' : 'YOU'}
        </p>

        {/* Message body */}
        <div
          style={{
            padding: '14px 18px',
            border: isAI ? '1px solid var(--hairline)' : '1px solid var(--accent)',
            background: isAI ? 'transparent' : 'var(--accent)',
            color: isAI ? 'var(--ink)' : '#fff',
            fontFamily: "'Barlow', sans-serif",
            fontSize: 14,
            lineHeight: 1.6,
            whiteSpace: 'pre-line',
          }}
        >
          {content}
        </div>
      </div>
    </div>
  )
}
