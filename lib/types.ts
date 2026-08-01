// User types
export interface UserProfile {
  id: string
  name: string
  email: string
  avatar: string
  bio: string
  joinDate: Date
  currentIdentity: string
  futureIdentity: string
  goals: Goal[]
  skills: Skill[]
  interests: string[]
}

// Goals and learning
export interface Goal {
  id: string
  title: string
  description: string
  category: string
  progress: number
  deadline?: Date
  priority: 'high' | 'medium' | 'low'
  status: 'active' | 'completed' | 'paused'
}

export interface Skill {
  id: string
  name: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  yearsOfExperience: number
  endorsements: number
}

// Learning paths and recommendations
export interface LearningPath {
  id: string
  title: string
  description: string
  icon: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: string
  modules: number
  progress: number
  skills: string[]
  image: string
}

export interface Recommendation {
  id: string
  type: 'course' | 'article' | 'video' | 'book'
  title: string
  description: string
  author: string
  image: string
  duration: string
  difficulty: string
  relevantSkills: string[]
  why: string
}

// Journal and reflections
export interface JournalEntry {
  id: string
  date: Date
  title: string
  content: string
  mood: 'excellent' | 'good' | 'neutral' | 'poor' | 'terrible'
  insights: string[]
  aiReflection: string
  tags: string[]
}

// Memories and timeline
export interface Memory {
  id: string
  date: Date
  type: 'milestone' | 'learning' | 'interaction' | 'achievement'
  title: string
  description: string
  image?: string
  metadata: Record<string, any>
}

// Growth metrics
export interface GrowthMetric {
  date: Date
  skillsLearned: number
  hoursLearned: number
  goalsCompleted: number
  streak: number
  engagementScore: number
}

// Roadmap milestone
export interface RoadmapMilestone {
  id: string
  month: string
  quarter: string
  title: string
  description: string
  skills: string[]
  goals: string[]
  status: 'upcoming' | 'in-progress' | 'completed'
  icon: string
}

// Insight and analytics
export interface InsightItem {
  id: string
  title: string
  description: string
  metric: string
  value: number | string
  trend: 'up' | 'down' | 'neutral'
  icon: string
}
