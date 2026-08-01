'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { Plus, Smile, Frown, Meh } from 'lucide-react'

export default function JournalPage() {
  const entries = [
    {
      date: 'Today',
      title: 'Major Breakthrough!',
      mood: 'excellent',
      content:
        'Finally understood how React Server Components work. Built a complete project in 2 hours. Feeling so accomplished!',
      aiReflection:
        'You&apos;ve shown great progress today. This breakthrough demonstrates the power of consistent learning and pushing through challenges. Consider documenting this success for future reference.',
      tags: ['React', 'Achievement', 'Learning'],
    },
    {
      date: 'Yesterday',
      title: 'Struggling with TypeScript',
      mood: 'neutral',
      content:
        'Spent hours debugging a TypeScript issue. Not the most productive day, but learned about template literals and generics.',
      aiReflection:
        'Debugging is a crucial part of learning. The time spent today will save you hours in the future. Every "struggle" is actually building deeper understanding.',
      tags: ['TypeScript', 'Debugging', 'Challenge'],
    },
    {
      date: '2 days ago',
      title: 'Great mentoring session',
      mood: 'good',
      content:
        'Had a productive session explaining web concepts to junior developers. Teaching reinforced my own understanding.',
      aiReflection:
        'Teaching others is one of the best ways to solidify knowledge. Your ability to explain concepts clearly shows your mastery. Consider more mentoring roles.',
      tags: ['Mentoring', 'Communication', 'Leadership'],
    },
    {
      date: '3 days ago',
      title: 'Started AI course',
      mood: 'good',
      content:
        'Began the AI fundamentals course. Excited about new possibilities with LLMs. Already have project ideas.',
      aiReflection:
        'Your enthusiasm is contagious and shows strong intrinsic motivation. Channel this energy into building something concrete. You have great potential in this area.',
      tags: ['AI', 'New Learning', 'Motivation'],
    },
  ]

  const moodEmoji = {
    excellent: '😄',
    good: '🙂',
    neutral: '😐',
    poor: '😕',
    terrible: '😞',
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Reflection Journal
            </h1>
            <p className="text-muted-foreground">
              Track your thoughts, reflections, and AI-powered insights
            </p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-primary text-white font-semibold hover:shadow-premium-lg transition-all">
            <Plus className="w-5 h-5" />
            New Entry
          </button>
        </div>

        {/* Mood Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { mood: 'Excellent', emoji: '😄', count: 12 },
            { mood: 'Good', emoji: '🙂', count: 23 },
            { mood: 'Neutral', emoji: '😐', count: 8 },
            { mood: 'Poor', emoji: '😕', count: 2 },
            { mood: 'Terrible', emoji: '😞', count: 0 },
          ].map((item) => (
            <div
              key={item.mood}
              className="bg-card border border-border rounded-2xl p-4 text-center hover:border-primary/50 transition-all"
            >
              <div className="text-3xl mb-2">{item.emoji}</div>
              <p className="text-xs text-muted-foreground">{item.mood}</p>
              <p className="text-lg font-bold text-foreground">{item.count}</p>
            </div>
          ))}
        </div>

        {/* Entries */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Recent Reflections</h2>

          {entries.map((entry, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-2xl p-8 shadow-premium hover:shadow-premium-lg transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{moodEmoji[entry.mood as keyof typeof moodEmoji]}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">
                        {entry.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{entry.date}</p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-foreground mb-6 leading-relaxed">
                {entry.content}
              </p>

              {/* AI Reflection */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-4">
                <p className="text-sm font-semibold text-primary mb-2">
                  AI Reflection
                </p>
                <p className="text-sm text-muted-foreground">{entry.aiReflection}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs bg-primary/10 text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}
