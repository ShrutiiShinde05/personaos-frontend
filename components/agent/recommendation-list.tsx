'use client'

import { YouTubeCard } from './youtube-card'
import { BookCard } from './book-card'
import { CourseCard } from './course-card'
import { ProjectCard } from './project-card'

interface Resource {
  type: string
  title: string
  creator: string
  difficulty: string
  duration: string
  reason: string
}

interface RecommendationListProps {
  resources: Resource[]
  userLevel?: string
  userHours?: string
}

export function RecommendationList({ resources, userLevel = 'Beginner', userHours = '2 hours' }: RecommendationListProps) {
  if (!resources || resources.length === 0) return null

  const CardMap: Record<string, React.ComponentType<Omit<Resource, 'type'> & { userLevel?: string; userHours?: string }>> = {
    youtube: YouTubeCard,
    book: BookCard,
    course: CourseCard,
    project: ProjectCard,
  }

  return (
    <div style={{ marginTop: 16, marginBottom: 8 }}>
      <p
        style={{
          fontFamily: "'Barlow', sans-serif",
          fontSize: 10,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.16em',
          color: 'rgba(29,31,32,0.4)',
          marginBottom: 12,
        }}
      >
        RECOMMENDED LEARNING RESOURCES
      </p>
      {resources.map((resource, i) => {
        const Card = CardMap[resource.type]
        if (!Card) return null
        return (
          <Card
            key={i}
            title={resource.title}
            creator={resource.creator}
            difficulty={resource.difficulty}
            duration={resource.duration}
            reason={resource.reason}
            userLevel={userLevel}
            userHours={userHours}
          />
        )
      })}
    </div>
  )
}
