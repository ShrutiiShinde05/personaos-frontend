'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'

export function StickyNavbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 pointer-events-none">
      <motion.nav
        animate={{
          y: scrolled ? 4 : 0,
          scale: scrolled ? 0.98 : 1,
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="max-w-6xl mx-auto h-16 px-5 sm:px-8 rounded-full bg-slate-950/70 backdrop-blur-2xl border border-white/15 shadow-[0_0_40px_rgba(124,58,237,0.25)] flex items-center justify-between pointer-events-auto transition-all duration-300"
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7C3AED] via-[#6366F1] to-[#06B6D4] p-[1px] shadow-lg shadow-purple-500/30 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-purple-400 group-hover:text-cyan-300 transition-colors" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-purple-300 bg-clip-text text-transparent">
              PersonaOS
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300">
              AI
            </span>
          </div>
        </Link>

        {/* Action Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/auth/login"
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors"
          >
            Sign In
          </Link>

          <Link
            href="/auth/login"
            className="group px-5 py-2.5 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] text-white font-semibold text-xs sm:text-sm shadow-md shadow-purple-600/30 hover:shadow-[0_0_25px_rgba(124,58,237,0.5)] transition-all duration-300 flex items-center gap-1.5"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.nav>
    </header>
  )
}
