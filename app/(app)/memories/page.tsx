'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { MemoryCard } from '@/components/cards/memory-card'
import { Trophy, Zap, BookMarked, MessageSquare } from 'lucide-react'

export default function MemoriesPage() {
  const memories = [
    {
      date: 'Today',
      type: 'achievement' as const,
      title: 'Advanced React Patterns Completed',
      description: 'Successfully completed module 3, mastering render optimization techniques',
      icon: <Trophy className="w-5 h-5" />,
      metadata: {
        Score: '95/100',
        Time: '4.5 hours',
        Difficulty: 'Advanced',
      },
    },
    {
      date: '2 days ago',
      type: 'learning' as const,
      title: 'Learned Server-Side Rendering',
      description: 'Deep dive into Next.js App Router and server components architecture',
      icon: <Zap className="w-5 h-5" />,
      metadata: {
        Topic: 'React/Next.js',
        Duration: '2 hours',
        Level: 'Advanced',
      },
    },
    {
      date: '1 week ago',
      type: 'milestone' as const,
      title: '30-Day Learning Streak',
      description: 'Maintained consistent daily learning for an entire month',
      icon: <BookMarked className="w-5 h-5" />,
      metadata: {
        Streak: '30 days',
        Total: '72 hours',
        Achievement: 'Unlocked',
      },
    },
    {
      date: '2 weeks ago',
      type: 'interaction' as const,
      title: 'Mentored Junior Developer',
      description: 'Had a productive mentoring session helping junior dev with React fundamentals',
      icon: <MessageSquare className="w-5 h-5" />,
      metadata: {
        Duration: '1 hour',
        Topics: '5',
        Feedback: '⭐⭐⭐⭐⭐',
      },
    },
    {
      date: '3 weeks ago',
      type: 'achievement' as const,
      title: 'Design Systems Course Completed',
      description: 'Finished the comprehensive design systems course with distinction',
      icon: <Trophy className="w-5 h-5" />,
      metadata: {
        Score: '98/100',
        Project: 'Completed',
        Certificate: 'Earned',
      },
    },
    {
      date: '1 month ago',
      type: 'learning' as const,
      title: 'Started Full-Stack Development',
      description: 'Began learning backend development with Node.js and databases',
      icon: <Zap className="w-5 h-5" />,
      metadata: {
        Topic: 'Node.js',
        Status: 'In Progress',
        Progress: '40%',
      },
    },
  ]

  const stats = [
    { label: 'Total Memories', value: '47' },
    { label: 'Learning Hours', value: '312' },
    { label: 'Achievements', value: '18' },
    { label: 'Current Streak', value: '12 days' },
  ]

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Your Journey Timeline
          </h1>
          <p className="text-muted-foreground">
            All your milestones, achievements, and learning moments in one place
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/50 transition-all"
            >
              <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {['All', 'Achievements', 'Learning', 'Milestones', 'Interactions'].map(
            (filter) => (
              <button
                key={filter}
                className="px-4 py-2 rounded-lg bg-card border border-border hover:border-primary/50 text-foreground font-medium transition-all"
              >
                {filter}
              </button>
            )
          )}
        </div>

        {/* Timeline */}
        <div className="space-y-4">
          {memories.map((memory, idx) => (
            <MemoryCard key={idx} {...memory} />
          ))}
        </div>

        {/* Growth Summary */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Your Growth</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Most Active Category</p>
              <p className="text-2xl font-bold text-primary">Advanced React</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Total Time Invested</p>
              <p className="text-2xl font-bold text-accent">312 hours</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Success Rate</p>
              <p className="text-2xl font-bold text-green-400">94%</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
