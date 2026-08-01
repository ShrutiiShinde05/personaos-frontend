'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, ChevronDown, Sparkles, CheckCircle2 } from 'lucide-react'

export function Navbar() {
  const [showNotifications, setShowNotifications] = useState(false)

  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <header className="fixed top-0 left-64 right-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl px-8 py-3">
      <div className="flex items-center justify-between h-14">
        {/* Greeting & Subtitle */}
        <div className="flex-1 flex items-center gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
              <span>{greeting}, Alex</span>
              <Sparkles className="w-4 h-4 text-purple-400" />
            </h2>
            <p className="text-xs text-slate-400 font-medium">
              Your future identity is progressing on track.
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-6">
          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-purple-400 transition-colors pointer-events-none" />
            <input
              type="text"
              placeholder="Search agents, skills, resources..."
              className="w-full pl-10 pr-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-2xl text-slate-100 placeholder:text-slate-500/60 focus:outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/25 transition-all duration-300 text-xs font-normal"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications Center Popover */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2.5 rounded-2xl bg-white/[0.03] border border-white/10 text-slate-300 hover:text-white hover:border-purple-500/40 hover:bg-white/[0.08] transition-all duration-300 focus:outline-none"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-500 rounded-full animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-500 rounded-full" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="absolute right-0 mt-3 w-88 bg-slate-950/90 backdrop-blur-2xl border border-white/15 rounded-3xl shadow-[0_0_50px_rgba(124,58,237,0.3)] p-5 space-y-3 z-50"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-bold text-white text-sm">Notifications Center</span>
                    <span className="text-[10px] font-semibold text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
                      3 New
                    </span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { text: 'Planned 45m DSA session. Completed 18m.', icon: <CheckCircle2 className="w-4 h-4 text-purple-400" /> },
                      { text: 'AI Agent recommends finishing before 8 PM.', icon: <Sparkles className="w-4 h-4 text-cyan-400" /> },
                      { text: 'New personalized study roadmap ready.', icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" /> },
                    ].map((notif, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 text-xs text-slate-300 hover:text-white p-3 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 transition-all cursor-pointer"
                      >
                        <div className="mt-0.5">{notif.icon}</div>
                        <span className="leading-relaxed">{notif.text}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile User Capsule */}
          <button className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition-all group">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white font-bold text-xs">
              A
            </div>
            <span className="text-xs font-semibold text-slate-200 group-hover:text-white">Alex</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-transform" />
          </button>
        </div>
      </div>
    </header>
  )
}
