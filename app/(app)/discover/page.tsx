'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { RecommendationCard } from '@/components/cards/recommendation-card'
import { Search } from 'lucide-react'
import { useState } from 'react'

export default function DiscoverPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    'All',
    'Technology',
    'Business',
    'Design',
    'Personal Development',
    'AI & ML',
  ]

  const recommendations = [
    {
      title: 'Advanced React 18: Server Components & Suspense',
      description:
        'Deep dive into React 18&apos;s latest features for building modern web applications',
      author: 'Lee Robinson',
      type: 'course' as const,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6e0?w=500&h=300&fit=crop',
      duration: '12 hours',
      difficulty: 'Advanced',
      skills: ['React', 'JavaScript', 'Web Development'],
      why: 'Matches your current learning path in advanced React patterns',
    },
    {
      title: 'The Complete AI & Machine Learning Masterclass',
      description:
        'From fundamentals to real-world applications with Python and TensorFlow',
      author: 'Dr. Andrew Ng',
      type: 'course' as const,
      image: 'https://images.unsplash.com/photo-1677442d019cecf71b78293da59c37d84a6d23adf?w=500&h=300&fit=crop',
      duration: '40 hours',
      difficulty: 'Intermediate',
      skills: ['Machine Learning', 'Python', 'AI'],
      why: 'Recommended based on your growth interests and peer learning',
    },
    {
      title: 'Design Systems: Building Scalable UI Frameworks',
      description:
        'Learn how to create and maintain comprehensive design systems at scale',
      author: 'Jesús Castilla',
      type: 'video' as const,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop',
      duration: '6 hours',
      difficulty: 'Intermediate',
      skills: ['Design', 'UI/UX', 'Systems Thinking'],
      why: 'Expand your design system skills beyond what you&apos;ve already mastered',
    },
    {
      title: 'Founding Your AI-Powered Startup',
      description: 'Complete guide to launching a successful AI-driven business',
      author: 'Sam Altman',
      type: 'article' as const,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      duration: '2 hours',
      difficulty: 'Beginner',
      skills: ['Entrepreneurship', 'AI', 'Business'],
      why: 'Align your creator skills with business thinking',
    },
    {
      title: 'Web3 & Blockchain Development Bootcamp',
      description:
        'Master smart contracts, DeFi protocols, and decentralized applications',
      author: 'Chainlink Academy',
      type: 'course' as const,
      image: 'https://images.unsplash.com/photo-1639762681033-6461ffad8d80?w=500&h=300&fit=crop',
      duration: '30 hours',
      difficulty: 'Advanced',
      skills: ['Blockchain', 'Solidity', 'Web3'],
      why: 'Trending skill with high demand among your peer group',
    },
    {
      title: 'The Art of Technical Communication',
      description:
        'Learn to explain complex technical concepts to any audience effectively',
      author: 'Tanya Reilly',
      type: 'book' as const,
      image: 'https://images.unsplash.com/photo-1507842072343-583f20270319?w=500&h=300&fit=crop',
      duration: '4 hours',
      difficulty: 'Beginner',
      skills: ['Communication', 'Leadership', 'Teaching'],
      why: 'Essential skill for advancing to senior positions',
    },
  ]

  const filteredRecommendations =
    selectedCategory === 'all'
      ? recommendations
      : recommendations.slice(0, 3)

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Discover Courses & Resources
          </h1>
          <p className="text-muted-foreground">
            Curated learning opportunities tailored to your goals and interests
          </p>
        </div>

        {/* Search & Filter */}
        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search courses, skills, topics..."
              className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category.toLowerCase())}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category.toLowerCase()
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border text-foreground hover:border-primary/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecommendations.map((rec, idx) => (
            <RecommendationCard key={idx} {...rec} />
          ))}
        </div>

        {/* Featured Section */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Featured This Week
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-background border border-border">
              <p className="text-sm text-primary font-semibold mb-2">New Course</p>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Building with Cursor & Claude
              </h3>
              <p className="text-muted-foreground mb-4">
                Learn how AI assistants are revolutionizing development
              </p>
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all">
                Explore Course
              </button>
            </div>
            <div className="p-6 rounded-xl bg-background border border-border">
              <p className="text-sm text-accent font-semibold mb-2">
                Trending Now
              </p>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                LLM Prompt Engineering
              </h3>
              <p className="text-muted-foreground mb-4">
                Master the art of crafting effective prompts for AI models
              </p>
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all">
                Start Learning
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
