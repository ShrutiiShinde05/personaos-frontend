'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChatMessage } from './chat-message'
import questionsData from '@/data/questions.json'

interface Message {
  id: string
  type: 'ai' | 'user'
  content: string
}

interface QuestionFlowProps {
  onComplete: (answers: Record<number, string | string[]>) => void
  initialGoal?: string
}

export function QuestionFlow({ onComplete, initialGoal }: QuestionFlowProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(-1) // -1 = greeting
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({})
  const [multiSelect, setMultiSelect] = useState<string[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [])

  // Add message helper
  const addMessage = useCallback((msg: Message) => {
    setMessages((prev) => [...prev, msg])
  }, [])

  // Show greeting on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      addMessage({
        id: 'greeting',
        type: 'ai',
        content: questionsData.greeting,
      })
      // If there's an initial goal from the input field, auto-answer Q1
      if (initialGoal) {
        const matchedGoal = questionsData.questions[0].options.find((opt) =>
          initialGoal.toLowerCase().includes(opt.toLowerCase().split(' ')[0].toLowerCase())
        )
        if (matchedGoal) {
          setTimeout(() => {
            setCurrentQuestion(0)
            addMessage({
              id: 'q0',
              type: 'ai',
              content: questionsData.questions[0].text,
            })
            setTimeout(() => {
              handleSingleSelect(0, matchedGoal)
            }, 400)
          }, 800)
          return
        }
      }
      setTimeout(() => {
        setCurrentQuestion(0)
        addMessage({
          id: 'q0',
          type: 'ai',
          content: questionsData.questions[0].text,
        })
      }, 800)
    }, 400)

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  const handleSingleSelect = (qIndex: number, option: string) => {
    // Add user response
    addMessage({
      id: `user-${qIndex}`,
      type: 'user',
      content: option,
    })

    const newAnswers = { ...answers, [qIndex + 1]: option }
    setAnswers(newAnswers)

    // Move to next question
    const nextQ = qIndex + 1
    if (nextQ < questionsData.questions.length) {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setCurrentQuestion(nextQ)
        addMessage({
          id: `q${nextQ}`,
          type: 'ai',
          content: questionsData.questions[nextQ].text,
        })
      }, 600)
    } else {
      // All questions done
      setTimeout(() => onComplete(newAnswers), 400)
    }
  }

  const handleMultiSubmit = (qIndex: number) => {
    if (multiSelect.length === 0) return

    addMessage({
      id: `user-${qIndex}`,
      type: 'user',
      content: multiSelect.join(', '),
    })

    const newAnswers = { ...answers, [qIndex + 1]: multiSelect }
    setAnswers(newAnswers)
    setMultiSelect([])

    setTimeout(() => onComplete(newAnswers), 400)
  }

  const toggleMulti = (option: string) => {
    setMultiSelect((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    )
  }

  const question =
    currentQuestion >= 0 ? questionsData.questions[currentQuestion] : null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Messages area */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px 24px 16px',
        }}
      >
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ChatMessage type={msg.type} content={msg.content} />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: 12,
              color: 'rgba(29,31,32,0.4)',
              fontStyle: 'italic',
              padding: '8px 0',
            }}
          >
            Persona is typing...
          </motion.div>
        )}
      </div>

      {/* Options area */}
      {question && !isTyping && currentQuestion >= 0 && !answers[currentQuestion + 1] && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          style={{
            padding: '16px 24px 24px',
            borderTop: '1px solid var(--hairline)',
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
              marginBottom: 12,
            }}
          >
            {question.type === 'multi' ? 'SELECT ALL THAT APPLY' : 'SELECT ONE'}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            {question.options.map((option) => {
              const isSelected = multiSelect.includes(option)
              return (
                <button
                  key={option}
                  onClick={() => {
                    if (question.type === 'multi') {
                      toggleMulti(option)
                    } else {
                      handleSingleSelect(currentQuestion, option)
                    }
                  }}
                  style={{
                    padding: '8px 16px',
                    border: isSelected
                      ? '1px solid var(--accent)'
                      : '1px solid var(--hairline)',
                    background: isSelected ? 'var(--accent)' : 'transparent',
                    color: isSelected ? '#fff' : 'var(--ink)',
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 13,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {option}
                </button>
              )
            })}
          </div>

          {/* Multi-select submit */}
          {question.type === 'multi' && (
            <button
              onClick={() => handleMultiSubmit(currentQuestion)}
              disabled={multiSelect.length === 0}
              style={{
                marginTop: 16,
                padding: '10px 24px',
                background:
                  multiSelect.length > 0 ? 'var(--accent)' : 'rgba(29,31,32,0.08)',
                color: multiSelect.length > 0 ? '#fff' : 'rgba(29,31,32,0.3)',
                border: 'none',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 600,
                fontSize: 13,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                cursor: multiSelect.length > 0 ? 'pointer' : 'not-allowed',
                transition: 'all 0.15s ease',
              }}
            >
              Continue →
            </button>
          )}
        </motion.div>
      )}
    </div>
  )
}
