'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send } from 'lucide-react'
import { ChatMessage } from './chat-message'
import assistantData from '@/data/assistant-responses.json'

interface Message {
  id: string
  type: 'ai' | 'user'
  content: string
}

function findResponse(input: string): string {
  const lower = input.toLowerCase()
  for (const pattern of assistantData.patterns) {
    if (pattern.keywords.some((kw) => lower.includes(kw))) {
      return pattern.response
    }
  }
  return assistantData.fallback
}

export function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      type: 'ai',
      content:
        "Hello! I'm your PersonaOS assistant.\nAsk me anything — what to study today, resource suggestions, or help when you're stuck.",
    },
  ])
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSend = () => {
    const text = input.trim()
    if (!text) return

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: text,
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')

    // Simulate AI response with small delay
    setTimeout(() => {
      const response = findResponse(text)
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        type: 'ai',
        content: response,
      }
      setMessages((prev) => [...prev, aiMsg])
    }, 500)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? 'Close assistant' : 'Open AI assistant'}
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          width: 52,
          height: 52,
          background: 'var(--accent)',
          border: '1px solid var(--accent)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 150,
        }}
      >
        {isOpen ? (
          <X size={20} strokeWidth={1.5} />
        ) : (
          <MessageSquare size={20} strokeWidth={1.5} />
        )}
      </motion.button>

      {/* Chat drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              bottom: 88,
              right: 24,
              width: 380,
              maxWidth: 'calc(100vw - 48px)',
              height: 520,
              maxHeight: 'calc(100vh - 120px)',
              background: 'var(--ground)',
              border: '1px solid var(--hairline)',
              zIndex: 151,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '14px 18px',
                borderBottom: '1px solid var(--hairline)',
                display: 'flex',
                alignItems: 'baseline',
                gap: 8,
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  color: 'var(--ink)',
                }}
              >
                Persona
              </span>
              <span
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 10,
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.16em',
                  color: 'var(--accent)',
                }}
              >
                ASSISTANT
              </span>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '16px 18px',
              }}
            >
              {messages.map((msg) => (
                <ChatMessage key={msg.id} type={msg.type} content={msg.content} />
              ))}
            </div>

            {/* Input */}
            <div
              style={{
                padding: '12px 18px',
                borderTop: '1px solid var(--hairline)',
                display: 'flex',
                gap: 8,
                flexShrink: 0,
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything..."
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  border: '1px solid var(--hairline)',
                  background: 'transparent',
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 13,
                  color: 'var(--ink)',
                }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                aria-label="Send message"
                style={{
                  width: 40,
                  height: 40,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: input.trim() ? 'var(--accent)' : 'rgba(29,31,32,0.06)',
                  border: 'none',
                  color: input.trim() ? '#fff' : 'rgba(29,31,32,0.25)',
                  cursor: input.trim() ? 'pointer' : 'not-allowed',
                  transition: 'all 0.15s',
                }}
              >
                <Send size={16} strokeWidth={1.5} />
              </button>
            </div>

            {/* Quick prompts */}
            <div
              style={{
                padding: '8px 18px 14px',
                borderTop: '1px solid var(--hairline)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6,
                flexShrink: 0,
              }}
            >
              {[
                'What should I study today?',
                'Recommend videos',
                "I'm stuck",
                "Suggest today's task",
              ].map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => {
                    setInput(prompt)
                    setTimeout(() => {
                      const userMsg: Message = {
                        id: `user-${Date.now()}`,
                        type: 'user',
                        content: prompt,
                      }
                      setMessages((prev) => [...prev, userMsg])
                      setInput('')
                      setTimeout(() => {
                        const response = findResponse(prompt)
                        const aiMsg: Message = {
                          id: `ai-${Date.now()}`,
                          type: 'ai',
                          content: response,
                        }
                        setMessages((prev) => [...prev, aiMsg])
                      }, 500)
                    }, 100)
                  }}
                  style={{
                    padding: '5px 10px',
                    border: '1px solid var(--hairline)',
                    background: 'transparent',
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 11,
                    color: 'rgba(29,31,32,0.55)',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
