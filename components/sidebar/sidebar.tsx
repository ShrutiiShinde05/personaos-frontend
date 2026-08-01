'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Compass,
  MapPin,
  BookOpen,
  Archive,
  BarChart3,
  Settings,
  LogOut,
  Sparkles,
} from 'lucide-react'

const menuItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/discover', icon: Compass, label: 'Discover Hub' },
  { href: '/roadmap', icon: MapPin, label: 'Roadmap' },
  { href: '/journal', icon: BookOpen, label: 'Journal' },
  { href: '/memories', icon: Archive, label: 'Memories' },
  { href: '/insights', icon: BarChart3, label: 'Growth Insights' },
  { href: '/settings', icon: Settings, label: 'Settings' },
]

export function Sidebar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <aside className="fixed left-4 top-4 bottom-4 z-40 w-60 rounded-3xl border border-white/10 bg-slate-950/80 backdrop-blur-2xl p-6 flex flex-col justify-between shadow-[0_0_50px_rgba(124,58,237,0.2)]">
      {/* Top Brand Logo */}
      <div>
        <Link href="/" className="mb-8 flex items-center gap-3 group focus:outline-none">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7C3AED] via-[#6366F1] to-[#06B6D4] p-[1px] shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[13px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-400 group-hover:text-cyan-300 transition-colors" />
            </div>
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-purple-300 bg-clip-text text-transparent">
              PersonaOS
            </h1>
            <span className="text-[10px] font-semibold text-purple-300 uppercase tracking-widest">
              Agentic AI OS
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative block"
              >
                {active && (
                  <motion.div
                    layoutId="active-nav-indicator"
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#7C3AED]/20 to-[#6366F1]/10 border border-[#7C3AED]/40 shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}

                <motion.div
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.2 }}
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center ${
                      active ? 'bg-purple-500/20 text-purple-300' : 'bg-white/[0.04] text-slate-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span>{item.label}</span>
                </motion.div>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* User Profile Capsule */}
      <div className="pt-4 border-t border-white/10 space-y-2">
        <Link
          href="/settings"
          className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.06] transition-all group"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white font-bold text-xs">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate group-hover:text-purple-300 transition-colors">
              Alex Chen
            </p>
            <p className="text-[10px] text-slate-400 truncate">Future AI Architect</p>
          </div>
        </Link>

        <button className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all">
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
