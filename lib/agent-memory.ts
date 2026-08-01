'use client'

export interface UserProfileMemory {
  goal: string
  level: string
  hours: string
  timeframe: string
  style: string
  challenges: string
  skills: string[]
  completedTopics: string[]
  savedResources: string[]
  readinessScore: number
  streakDays: number
  paceMultiplier: number
  lastAdapted: string | null
  adaptationMessage: string | null
}

const STORAGE_KEY = 'persona_os_agent_memory'

const DEFAULT_MEMORY: UserProfileMemory = {
  goal: 'Machine Learning Engineer',
  level: 'Beginner',
  hours: '2 hours',
  timeframe: '9 Months',
  style: 'Videos',
  challenges: 'Don\'t know where to start',
  skills: ['Python', 'Problem Solving'],
  completedTopics: ['Variables & Data Types', 'Loops & Conditionals'],
  savedResources: ['Python Full Course for Beginners'],
  readinessScore: 78,
  streakDays: 7,
  paceMultiplier: 1.15,
  lastAdapted: new Date().toLocaleDateString(),
  adaptationMessage: 'Persona AI has updated your learning plan based on your recent 7-day learning streak and completed Python topics.',
}

export function getAgentMemory(): UserProfileMemory {
  if (typeof window === 'undefined') return DEFAULT_MEMORY
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return DEFAULT_MEMORY
    return JSON.parse(data)
  } catch {
    return DEFAULT_MEMORY
  }
}

export function saveAgentMemory(memory: Partial<UserProfileMemory>): UserProfileMemory {
  if (typeof window === 'undefined') return DEFAULT_MEMORY
  const current = getAgentMemory()
  const updated = { ...current, ...memory }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch (e) {
    console.error('Failed to save agent memory to localStorage', e)
  }
  return updated
}

export function toggleTopicCompletion(topicTitle: string): UserProfileMemory {
  const current = getAgentMemory()
  const exists = current.completedTopics.includes(topicTitle)
  const newTopics = exists
    ? current.completedTopics.filter((t) => t !== topicTitle)
    : [...current.completedTopics, topicTitle]

  const newScore = Math.min(98, 65 + newTopics.length * 4)
  const isAhead = newTopics.length >= 4

  const adaptationMsg = isAhead
    ? `Persona AI has updated your learning plan based on your recent progress (${newTopics.length} topics completed). Advanced topics unlocked.`
    : `Persona AI has updated your learning plan based on your recent progress.`

  return saveAgentMemory({
    completedTopics: newTopics,
    readinessScore: newScore,
    lastAdapted: new Date().toLocaleDateString(),
    adaptationMessage: adaptationMsg,
    paceMultiplier: isAhead ? 1.25 : 1.1,
  })
}
