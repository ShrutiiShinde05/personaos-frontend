'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import dashboardData from '@/data/dashboard.json'
import { DashboardHeader } from './dashboard-header'
import { AIIdentityCard } from './ai-identity-card'
import { PerformanceAnalytics } from './performance-analytics'
import { SkillIntelligence } from './skill-intelligence'
import { PersonalizedRoadmap } from './personalized-roadmap'
import { ResourceCenter } from './resource-center'
import { AIDecisionEngine } from './ai-decision-engine'
import { OpportunityRadar } from './opportunity-radar'
import { ProjectLab } from './project-lab'
import { TodayPlan } from './today-plan'
import { AIInsights } from './ai-insights'
import { AIMemory } from './ai-memory'
import { AchievementPanel } from './achievement-panel'
import { DashboardActions } from './dashboard-actions'
import { DashboardFooter } from './dashboard-footer'

export function GrowthDashboard() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0
    }
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        overflowY: 'auto',
        height: '100%',
        padding: '24px 32px 64px',
        background: 'var(--ground)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ maxWidth: 1280, margin: '0 auto' }}
      >
        {/* Header */}
        <DashboardHeader user={dashboardData.user} />

        {/* Section 1: AI Identity Card */}
        <AIIdentityCard user={dashboardData.user} />

        {/* Section 2: AI Performance Analytics */}
        <PerformanceAnalytics analytics={dashboardData.analytics} />

        {/* Section 3: Skill Intelligence & Gap Analysis */}
        <SkillIntelligence skills={dashboardData.skills} />

        {/* Section 4: Personalized Roadmap */}
        <PersonalizedRoadmap timeline={dashboardData.timeline} />

        {/* Section 5: AI Resource Center (YouTube, Books, Courses) */}
        <ResourceCenter resources={dashboardData.resources} />

        {/* FEATURE 1: AI DECISION ENGINE */}
        <AIDecisionEngine decisions={dashboardData.aiDecisions} />

        {/* FEATURE 2: OPPORTUNITY RADAR */}
        <OpportunityRadar opportunities={dashboardData.opportunities} />

        {/* Section 6: Project Lab */}
        <ProjectLab projects={dashboardData.projects} />

        {/* Section 7: Today's AI Plan & Focus Suite */}
        <TodayPlan plan={dashboardData.todayPlan} />

        {/* Section 8: Proactive AI Insights */}
        <AIInsights insights={dashboardData.aiInsights} />

        {/* Section 9: Long-Term Agent Memory */}
        <AIMemory memory={dashboardData.aiMemory} />

        {/* Section 10: Unlocked Agent Achievements */}
        <AchievementPanel achievements={dashboardData.achievements} />

        {/* Section 11: Quick Agent Actions */}
        <DashboardActions />

        {/* Section 12: Executive AI Summary & Footer */}
        <DashboardFooter />
      </motion.div>
    </div>
  )
}
