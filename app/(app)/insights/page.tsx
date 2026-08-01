'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { StatCard } from '@/components/cards/stat-card'
import {
  TrendingUp,
  Calendar,
  Target,
  Brain,
  Zap,
  Award,
} from 'lucide-react'

export default function InsightsPage() {
  const heatmapData = [
    [3, 5, 2, 4, 3, 5, 4],
    [4, 5, 3, 2, 5, 4, 3],
    [2, 3, 4, 5, 4, 3, 2],
    [5, 4, 3, 4, 5, 4, 3],
    [3, 5, 4, 3, 2, 5, 4],
    [4, 3, 5, 4, 3, 4, 5],
    [5, 4, 3, 5, 4, 3, 2],
    [2, 3, 4, 3, 5, 4, 3],
  ]

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8']

  const getColor = (value: number) => {
    if (value === 0) return 'bg-muted/20'
    if (value <= 2) return 'bg-primary/20'
    if (value <= 3) return 'bg-primary/40'
    if (value <= 4) return 'bg-primary/60'
    return 'bg-primary'
  }

  const insights = [
    {
      title: 'Peak Learning Time',
      description: 'You learn best between 9 AM - 12 PM',
      icon: <Calendar className="w-6 h-6" />,
      stat: '3h avg',
      trend: { value: 15, isPositive: true },
    },
    {
      title: 'Favorite Subject',
      description: 'React & Frontend Development',
      icon: <Brain className="w-6 h-6" />,
      stat: '120 hours',
      trend: { value: 8, isPositive: true },
    },
    {
      title: 'Average Session',
      description: 'Time spent per learning session',
      icon: <Zap className="w-6 h-6" />,
      stat: '1.5 hours',
      trend: { value: 5, isPositive: false },
    },
    {
      title: 'Completion Rate',
      description: 'Courses & projects finished',
      icon: <Award className="w-6 h-6" />,
      stat: '94%',
      trend: { value: 3, isPositive: true },
    },
  ]

  const skillsData = [
    { skill: 'React', level: 85, growth: 12 },
    { skill: 'TypeScript', level: 72, growth: 8 },
    { skill: 'Node.js', level: 68, growth: 15 },
    { skill: 'UI Design', level: 78, growth: 6 },
    { skill: 'AI/ML Basics', level: 45, growth: 22 },
    { skill: 'Leadership', level: 64, growth: 10 },
  ]

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Learning Analytics
          </h1>
          <p className="text-muted-foreground">
            Deep dive into your growth metrics and patterns
          </p>
        </div>

        {/* Key Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {insights.map((insight, idx) => (
            <StatCard
              key={idx}
              title={insight.title}
              value={insight.stat}
              subtitle={insight.description}
              icon={insight.icon}
              trend={insight.trend}
            />
          ))}
        </div>

        {/* Heatmap */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-premium">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Learning Activity Heatmap
          </h2>
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              {/* Header row */}
              <div className="flex gap-1 mb-2">
                <div className="w-12" />
                {days.map((day) => (
                  <div key={day} className="w-12 h-6 text-center text-xs text-muted-foreground">
                    {day}
                  </div>
                ))}
              </div>

              {/* Heatmap rows */}
              {weeks.map((week, weekIdx) => (
                <div key={week} className="flex gap-1 mb-1">
                  <div className="w-12 text-xs text-muted-foreground flex items-center">
                    {week}
                  </div>
                  {heatmapData[weekIdx].map((value, dayIdx) => (
                    <div
                      key={`${weekIdx}-${dayIdx}`}
                      title={`${value} hours`}
                      className={`w-12 h-12 rounded-lg ${getColor(value)} hover:shadow-lg transition-all cursor-pointer border border-border/50`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`w-4 h-4 rounded ${getColor(i === 0 ? 0 : i === 1 ? 2 : i === 2 ? 3 : i === 3 ? 4 : 5)}`}
              />
            ))}
            <span>More</span>
          </div>
        </div>

        {/* Skills Progress */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-premium">
          <h2 className="text-2xl font-bold text-foreground mb-6">Skill Mastery</h2>
          <div className="space-y-6">
            {skillsData.map((skill) => (
              <div key={skill.skill}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-foreground">{skill.skill}</p>
                    <p className="text-xs text-muted-foreground">
                      Growing +{skill.growth}% this month
                    </p>
                  </div>
                  <span className="text-lg font-bold text-primary">{skill.level}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-primary transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Goals vs Progress */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-2xl p-8 shadow-premium">
            <h3 className="text-xl font-bold text-foreground mb-4">This Month</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-foreground">Learning Hours</p>
                  <p className="font-semibold text-primary">42 / 40h</p>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-gradient-primary" style={{ width: '105%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-foreground">Goals Completed</p>
                  <p className="font-semibold text-accent">3 / 5</p>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-accent" style={{ width: '60%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-foreground">Consistency Score</p>
                  <p className="font-semibold text-green-400">8.7 / 10</p>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: '87%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-foreground mb-4">Predictions</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <p className="text-muted-foreground">
                  At your current pace, you&apos;ll master React in 3 weeks
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <p className="text-muted-foreground">
                  AI/ML skills progressing fastest (22% growth/month)
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <p className="text-muted-foreground">
                  Next breakthrough expected in 5-7 days
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <p className="text-muted-foreground">
                  Time invested: You&apos;re in top 5% by learning hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
