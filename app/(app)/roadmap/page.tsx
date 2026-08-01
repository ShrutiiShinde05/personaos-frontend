'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { CheckCircle, Circle, Lock } from 'lucide-react'

export default function RoadmapPage() {
  const milestones = [
    {
      quarter: 'Q1 2024',
      title: 'Foundation Building',
      description: 'Master core web technologies and fundamentals',
      skills: ['HTML/CSS', 'JavaScript', 'React Basics'],
      status: 'completed',
    },
    {
      quarter: 'Q2 2024',
      title: 'Advanced Web Development',
      description: 'Deep dive into modern frameworks and tooling',
      skills: ['Advanced React', 'TypeScript', 'Node.js'],
      status: 'completed',
    },
    {
      quarter: 'Q3 2024',
      title: 'Full-Stack Mastery',
      description: 'Build complete applications from frontend to backend',
      skills: ['Databases', 'APIs', 'Deployment'],
      status: 'in-progress',
    },
    {
      quarter: 'Q4 2024',
      title: 'AI Integration',
      description: 'Learn to build AI-powered applications',
      skills: ['LLMs', 'Prompt Engineering', 'AI APIs'],
      status: 'upcoming',
    },
    {
      quarter: 'Q1 2025',
      title: 'Product Leadership',
      description: 'Transition to building products that matter',
      skills: ['Product Strategy', 'Team Leadership', 'Entrepreneurship'],
      status: 'upcoming',
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-accent" />
      case 'in-progress':
        return <Circle className="w-6 h-6 text-primary fill-primary" />
      default:
        return <Circle className="w-6 h-6 text-muted" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-accent/10 border-accent/30'
      case 'in-progress':
        return 'bg-primary/10 border-primary/30'
      default:
        return 'bg-muted/10 border-muted/30'
    }
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Your Learning Roadmap
          </h1>
          <p className="text-muted-foreground">
            Your personalized path to mastery over 12-18 months
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-6">
          {milestones.map((milestone, idx) => (
            <div key={idx} className="flex gap-6 relative">
              {/* Timeline line */}
              {idx !== milestones.length - 1 && (
                <div className="absolute left-3 top-12 bottom-0 w-0.5 bg-gradient-to-b from-primary/30 to-muted/10" />
              )}

              {/* Icon */}
              <div className="flex-shrink-0 relative z-10 mt-1">
                {getStatusIcon(milestone.status)}
              </div>

              {/* Content */}
              <div
                className={`flex-1 p-6 rounded-2xl border transition-all ${getStatusColor(milestone.status)}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-semibold text-primary mb-1">
                      {milestone.quarter}
                    </p>
                    <h3 className="text-2xl font-bold text-foreground">
                      {milestone.title}
                    </h3>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap ${
                      milestone.status === 'completed'
                        ? 'bg-accent/20 text-accent'
                        : milestone.status === 'in-progress'
                          ? 'bg-primary/20 text-primary'
                          : 'bg-muted/20 text-muted-foreground'
                    }`}
                  >
                    {milestone.status === 'completed'
                      ? 'Completed'
                      : milestone.status === 'in-progress'
                        ? 'In Progress'
                        : 'Upcoming'}
                  </span>
                </div>

                <p className="text-muted-foreground mb-4">{milestone.description}</p>

                <div className="flex flex-wrap gap-2">
                  {milestone.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-background/50 text-sm text-foreground border border-border/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {milestone.status === 'in-progress' && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-primary transition-all duration-500"
                        style={{ width: '65%' }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">65% complete</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="font-semibold text-foreground mb-4">Timeline Legend</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-accent" />
              <span className="text-sm text-muted-foreground">Completed</span>
            </div>
            <div className="flex items-center gap-3">
              <Circle className="w-5 h-5 text-primary fill-primary" />
              <span className="text-sm text-muted-foreground">In Progress</span>
            </div>
            <div className="flex items-center gap-3">
              <Circle className="w-5 h-5 text-muted" />
              <span className="text-sm text-muted-foreground">Upcoming</span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-primary/10 border border-primary/30 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Next Steps</h2>
          <ul className="space-y-3">
            {[
              'Complete 2 more modules in Full-Stack Mastery',
              'Start AI Integration course next week',
              'Build a project combining React + LLMs',
              'Join the AI builders community',
            ].map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MainLayout>
  )
}
