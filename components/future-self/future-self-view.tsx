'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import futureData from '@/data/future-self.json'
import { FutureHero } from './future-hero'
import { IdentityTimeline } from './identity-timeline'
import { FutureResume } from './future-resume'
import { AILetter } from './ai-letter'
import { AchievementWall } from './achievement-wall'
import { AchievementProbability } from './achievement-probability'
import { IdentityRing } from './identity-ring'
import { PortfolioGrowth } from './portfolio-growth'
import { RecruiterReadiness } from './recruiter-readiness'
import { FutureFooter } from './future-footer'

interface FutureSelfViewProps {
  goalKey?: string
}

export function FutureSelfView({ goalKey = 'Machine Learning Engineer' }: FutureSelfViewProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const data = (futureData as Record<string, any>)[goalKey] || futureData['Machine Learning Engineer']

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0
    }
  }, [goalKey])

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
        {/* Section 1: Future Identity Hero */}
        <FutureHero
          userName={data.userName}
          days={data.days}
          heroSummary={data.heroSummary}
          subheading={data.subheading}
        />

        {/* Section 2: Identity Evolution Timeline */}
        <IdentityTimeline timeline={data.timeline} />

        {/* Section 3: Future Resume Preview */}
        <FutureResume resume={data.resume} />

        {/* Section 4: AI Letter From Your Future Self */}
        <AILetter letterLines={data.letter} />

        {/* Section 5: Achievement Wall */}
        <AchievementWall achievements={data.achievementsWall} />

        {/* Section 6: Target Achievement Probability */}
        <AchievementProbability data={data.targetProbability} />

        {/* Section 7: Identity Evolution Ring */}
        <IdentityRing data={data.identityRing} />

        {/* Section 8: Portfolio Growth */}
        <PortfolioGrowth growth={data.portfolioGrowth} />

        {/* Section 9: Recruiter Readiness */}
        <RecruiterReadiness data={data.recruiterReadiness} />

        {/* Section 10: Bottom Quote & Footer */}
        <FutureFooter />
      </motion.div>
    </div>
  )
}
