'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  Target,
  Calendar,
  BookOpen,
  Briefcase,
  Heart,
  TrendingUp,
  Brain,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'

const features = [
  {
    icon: <Target className="w-6 h-6 text-purple-400" />,
    badge: '🎯 Goal Planning',
    title: 'Goal Planning',
    tagline: 'AI creates long-term roadmaps.',
    description: 'Transform big ambitions into actionable daily milestones with adaptive AI roadmap planning.',
    accentColor: 'from-purple-500/20 via-purple-500/5 to-transparent',
    glowColor: 'group-hover:border-purple-500/40 group-hover:shadow-[0_0_35px_rgba(168,85,247,0.2)]',
    pillBg: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
  },
  {
    icon: <Calendar className="w-6 h-6 text-cyan-400" />,
    badge: '📅 Smart Schedule',
    title: 'Smart Schedule',
    tagline: 'Auto-organized calendar and priorities.',
    description: 'Intelligent time-blocking that dynamically aligns tasks with your peak cognitive energy hours.',
    accentColor: 'from-cyan-500/20 via-cyan-500/5 to-transparent',
    glowColor: 'group-hover:border-cyan-500/40 group-hover:shadow-[0_0_35px_rgba(6,182,212,0.2)]',
    pillBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  },
  {
    icon: <BookOpen className="w-6 h-6 text-indigo-400" />,
    badge: '📚 Learning Hub',
    title: 'Learning Hub',
    tagline: 'Personalized study plans.',
    description: 'Curated courses, articles, and skill mastery tracks tailored precisely to your growth targets.',
    accentColor: 'from-indigo-500/20 via-indigo-500/5 to-transparent',
    glowColor: 'group-hover:border-indigo-500/40 group-hover:shadow-[0_0_35px_rgba(99,102,241,0.2)]',
    pillBg: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
  },
  {
    icon: <Briefcase className="w-6 h-6 text-emerald-400" />,
    badge: '💼 Career Growth',
    title: 'Career Growth',
    tagline: 'Skills, resumes and interview preparation.',
    description: 'AI resume optimization, mock technical interview coaching, and career milestone tracking.',
    accentColor: 'from-emerald-500/20 via-emerald-500/5 to-transparent',
    glowColor: 'group-hover:border-emerald-500/40 group-hover:shadow-[0_0_35px_rgba(16,185,129,0.2)]',
    pillBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  },
  {
    icon: <Heart className="w-6 h-6 text-rose-400" />,
    badge: '❤️ Wellness',
    title: 'Wellness & Balance',
    tagline: 'Energy, habits and balance.',
    description: 'Monitor daily energy reserves, build healthy habit streaks, and prevent cognitive burnout.',
    accentColor: 'from-rose-500/20 via-rose-500/5 to-transparent',
    glowColor: 'group-hover:border-rose-500/40 group-hover:shadow-[0_0_35px_rgba(244,63,94,0.2)]',
    pillBg: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-amber-400" />,
    badge: '📈 Progress',
    title: 'Progress Analytics',
    tagline: 'Beautiful analytics and streaks.',
    description: 'Real-time velocity tracking, milestone completion rates, and visual performance streaks.',
    accentColor: 'from-amber-500/20 via-amber-500/5 to-transparent',
    glowColor: 'group-hover:border-amber-500/40 group-hover:shadow-[0_0_35px_rgba(245,158,11,0.2)]',
    pillBg: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  },
  {
    icon: <Brain className="w-6 h-6 text-blue-400" />,
    badge: '🧠 Second Brain',
    title: 'Second Brain',
    tagline: 'Memories, notes and knowledge.',
    description: 'Instant search across your personal notes, journal reflections, and synthesized learning clips.',
    accentColor: 'from-blue-500/20 via-blue-500/5 to-transparent',
    glowColor: 'group-hover:border-blue-500/40 group-hover:shadow-[0_0_35px_rgba(59,130,246,0.2)]',
    pillBg: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  },
  {
    icon: <Sparkles className="w-6 h-6 text-violet-400" />,
    badge: '✨ AI Coach',
    title: 'AI Coach',
    tagline: 'Personal guidance every day.',
    description: 'Daily executive briefings, proactive goal suggestions, and 24/7 personal accountability.',
    accentColor: 'from-violet-500/20 via-violet-500/5 to-transparent',
    glowColor: 'group-hover:border-violet-500/40 group-hover:shadow-[0_0_35px_rgba(139,92,246,0.2)]',
    pillBg: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
  },
]

export function FeatureCards() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {features.map((feature, idx) => (
        <motion.div
          key={idx}
          variants={itemVariants}
          whileHover={{ y: -8, scale: 1.02 }}
          className={`group relative rounded-[24px] p-7 bg-slate-950/70 backdrop-blur-2xl border border-white/10 transition-all duration-500 flex flex-col justify-between overflow-hidden cursor-pointer ${feature.glowColor}`}
        >
          {/* Subtle Ambient Top Radial Gradient Glow */}
          <div
            className={`absolute top-0 inset-x-0 h-32 bg-gradient-to-b ${feature.accentColor} opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
          />

          {/* Glass Specular Sheen */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.04] via-transparent to-transparent pointer-events-none" />

          <div className="relative z-10">
            {/* Header: Icon Container + Category Pill */}
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-white/20 transition-all duration-300 shadow-inner">
                {feature.icon}
              </div>
              <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${feature.pillBg}`}>
                {feature.badge}
              </span>
            </div>

            {/* Title & Tagline */}
            <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-200 group-hover:bg-clip-text transition-all">
              {feature.title}
            </h3>
            <p className="text-xs font-semibold text-purple-300/90 mb-3 tracking-wide">
              {feature.tagline}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              {feature.description}
            </p>
          </div>

          {/* Footer Action Hint */}
          <div className="relative z-10 pt-5 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-medium text-slate-400">
            <span className="text-[11px] text-slate-400 group-hover:text-slate-200 transition-colors">
              Explore Feature
            </span>
            <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:bg-purple-500/20 group-hover:border-purple-500/40 transition-all">
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
