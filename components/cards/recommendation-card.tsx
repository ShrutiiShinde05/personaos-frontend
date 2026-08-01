'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { BookOpen, Play, FileText, FileCode, Headphones, Sparkles, Target, Clock, Award } from 'lucide-react'

interface RecommendationCardProps {
  title: string
  description: string
  author: string
  type: 'course' | 'video' | 'article' | 'book' | 'github' | 'podcast' | 'paper'
  image: string
  duration: string
  difficulty: string
  skills: string[]
  why: string
  goalAlignment?: string
  skillGap?: string
  confidenceScore?: number
  source?: string
  onClick?: () => void
}

export function RecommendationCard({
  title,
  description,
  author,
  type,
  image,
  duration,
  difficulty,
  skills,
  why,
  goalAlignment = '96% Match',
  skillGap = 'Advanced Architecture',
  confidenceScore = 92,
  source = 'Verified Resource',
  onClick,
}: RecommendationCardProps) {
  const typeIcons: Record<string, React.ReactNode> = {
    course: <BookOpen className="w-3.5 h-3.5 text-purple-400" />,
    video: <Play className="w-3.5 h-3.5 text-cyan-400" />,
    article: <FileText className="w-3.5 h-3.5 text-indigo-400" />,
    book: <BookOpen className="w-3.5 h-3.5 text-amber-400" />,
    github: <FileCode className="w-3.5 h-3.5 text-emerald-400" />,
    podcast: <Headphones className="w-3.5 h-3.5 text-rose-400" />,
    paper: <FileText className="w-3.5 h-3.5 text-blue-400" />,
  }

  const difficultyColors: Record<string, string> = {
    Beginner: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    Intermediate: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    Advanced: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    Expert: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="w-full text-left relative overflow-hidden rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.06] hover:shadow-[0_0_30px_rgba(124,58,237,0.25)] transition-all duration-300 flex flex-col justify-between group"
    >
      {/* Thumbnail Banner */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-950">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs font-semibold text-white uppercase tracking-wider">
            {typeIcons[type] || typeIcons.course}
            <span>{type}</span>
          </div>

          <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-purple-500/20 backdrop-blur-md border border-purple-500/30 text-xs font-bold text-purple-300">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>{goalAlignment}</span>
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-white text-base mb-2 group-hover:text-purple-300 transition-colors line-clamp-2">
            {title}
          </h3>

          <p className="text-xs text-slate-400 mb-3 line-clamp-2 leading-relaxed font-normal">
            {description}
          </p>

          <p className="text-[11px] font-medium text-slate-400 mb-4 flex items-center gap-1.5">
            <span>By {author}</span>
            <span>•</span>
            <span className="text-purple-300">{source}</span>
          </p>

          {/* Metrics Pill Grid */}
          <div className="grid grid-cols-2 gap-2 mb-4 p-3 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <div>
                <p className="text-[10px] text-slate-400 font-medium">Learning Time</p>
                <p className="text-xs font-bold text-white">{duration}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Award className="w-3.5 h-3.5 text-purple-400" />
              <div>
                <p className="text-[10px] text-slate-400 font-medium">AI Confidence</p>
                <p className="text-xs font-bold text-white">{confidenceScore}%</p>
              </div>
            </div>
          </div>

          {/* Why Recommended Box */}
          <div className="mb-4 p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20">
            <p className="text-[10px] font-bold text-purple-300 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Target className="w-3 h-3 text-cyan-400" />
              <span>Why Recommended</span>
            </p>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">{why}</p>
          </div>

          {/* Skill Gap & Skill Badges */}
          {skills.length > 0 && (
            <div className="mb-4">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Bridges Skill Gap: <span className="text-cyan-300">{skillGap}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/[0.05] border border-white/10 text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Start Button */}
        <div className="pt-2">
          <div className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white font-semibold text-xs text-center shadow-lg shadow-purple-600/20 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all">
            Start Learning
          </div>
        </div>
      </div>
    </motion.button>
  )
}
