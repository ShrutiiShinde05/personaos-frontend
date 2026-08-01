'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { StatCard } from '@/components/cards/stat-card'
import { ProgressCard } from '@/components/cards/progress-card'
import { JourneyCard } from '@/components/cards/journey-card'
import { IdentityCard } from '@/components/common/identity-card'
import {
  Flame,
  BookOpen,
  Target,
  Brain,
  Star,
  TrendingUp,
} from 'lucide-react'

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Good Morning, Alex
          </h1>
          <p className="text-muted-foreground text-lg">
            You&apos;re 1% closer to becoming an AI Engineer.
          </p>
        </div>

        {/* Current & Future Identity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <IdentityCard
            label="Who You Are"
            identity="Digital Creator"
            description="You're building skills across design and development"
            progress={65}
            color="primary"
          />
          <IdentityCard
            label="Who You're Becoming"
            identity="AI-Powered Creator"
            description="Your vision: Leading with AI-enhanced creativity"
            progress={65}
            color="secondary"
          />
        </div>

        {/* Today's Mission */}
        <div className="bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/10 border border-primary/30 rounded-2xl p-8 shadow-premium-lg">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Today&apos;s Mission
              </h2>
              <p className="text-muted-foreground">Complete this to stay on track</p>
            </div>
            <span className="px-4 py-2 rounded-lg bg-accent/20 text-accent font-semibold">
              45 min
            </span>
          </div>

          <div className="bg-card/50 backdrop-blur rounded-xl p-6 mb-6 border border-border">
            <p className="text-lg font-semibold text-foreground mb-2">
              Build a REST API with Node.js and Express
            </p>
            <p className="text-muted-foreground mb-4">
              Learn how to create a scalable backend service for modern applications
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Time Required</p>
                <p className="text-lg font-semibold text-foreground">45 minutes</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Why This Matters</p>
                <p className="text-lg font-semibold text-accent">Backend foundational</p>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-2">Recommended Resource</p>
              <button className="px-4 py-2 rounded-lg bg-primary/20 border border-primary/40 text-primary hover:bg-primary/30 transition-all font-medium">
                Open Tutorial
              </button>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Estimated Impact: +3% toward goal</p>
              <button className="px-6 py-2 rounded-lg bg-gradient-primary text-white font-semibold hover:shadow-premium-lg transition-all">
                Start Mission
              </button>
            </div>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Current Streak"
            value="12"
            subtitle="days of consistent learning"
            icon={<Flame className="w-6 h-6" />}
            trend={{ value: 3, isPositive: true }}
          />
          <StatCard
            title="Hours Learned"
            value="127"
            subtitle="this month"
            icon={<BookOpen className="w-6 h-6" />}
            trend={{ value: 15, isPositive: true }}
          />
          <StatCard
            title="Goals Progress"
            value="67%"
            subtitle="3 of 5 goals active"
            icon={<Target className="w-6 h-6" />}
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Growth Score"
            value="8.4"
            subtitle="out of 10"
            icon={<Star className="w-6 h-6" />}
            trend={{ value: 12, isPositive: true }}
          />
        </div>

        {/* Progress Rings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProgressCard
            title="Weekly Progress"
            subtitle="You&apos;re on track"
            progress={72}
            icon={<TrendingUp className="w-6 h-6" />}
            color="primary"
            size="md"
          />
          <ProgressCard
            title="Learning Goal"
            subtitle="15 hours target"
            progress={88}
            icon={<BookOpen className="w-6 h-6" />}
            color="accent"
            size="md"
          />
          <ProgressCard
            title="Skill Mastery"
            subtitle="React & Design"
            progress={54}
            icon={<Brain className="w-6 h-6" />}
            color="secondary"
            size="md"
          />
        </div>

        {/* Journey Cards */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Your Learning Journey
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <JourneyCard
              title="Advanced React Patterns"
              description="Master server components, suspense, and advanced hooks"
              icon={<TrendingUp className="w-6 h-6" />}
              status="active"
              progress={45}
              metrics={[
                { label: 'Module', value: '3/8' },
                { label: 'Time', value: '4.5h' },
                { label: 'Streak', value: '5 days' },
              ]}
            />
            <JourneyCard
              title="AI & Machine Learning Fundamentals"
              description="Understand neural networks and practical ML applications"
              icon={<Brain className="w-6 h-6" />}
              status="upcoming"
              progress={0}
              metrics={[
                { label: 'Module', value: '0/10' },
                { label: 'Time', value: '0h' },
                { label: 'Starting', value: 'In 3 days' },
              ]}
            />
            <JourneyCard
              title="Design Systems Mastery"
              description="Build scalable and consistent design systems"
              icon={<BookOpen className="w-6 h-6" />}
              status="completed"
              progress={100}
              metrics={[
                { label: 'Module', value: '6/6' },
                { label: 'Time', value: '24h' },
                { label: 'Completed', value: '2 weeks ago' },
              ]}
            />
          </div>
        </div>

        {/* Next Actions */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-premium">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Recommended for You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Start: AI Fundamentals',
                reason: 'Based on your interest in creator tools',
              },
              {
                title: 'Review: Advanced CSS',
                reason: 'Build on your recent design learnings',
              },
              {
                title: 'Explore: Web3 Basics',
                reason: 'Trending skill among your peer group',
              },
            ].map((item, idx) => (
              <button
                key={idx}
                className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-all text-left group"
              >
                <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{item.reason}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
