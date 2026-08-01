'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, Sparkles, ArrowRight, Loader2 } from 'lucide-react'
import { FaGoogle, FaGithub, FaDiscord } from 'react-icons/fa'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [activeSocialLoading, setActiveSocialLoading] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 1500)
  }

  const handleSocialLogin = (provider: string) => {
    setActiveSocialLoading(provider)
    setTimeout(() => {
      setActiveSocialLoading(null)
    }, 1200)
  }

  // Feature pills data
  const featurePills = [
    { icon: '🧠', label: 'AI Identity' },
    { icon: '📚', label: 'Personalized Learning' },
    { icon: '💡', label: 'Smart Recommendations' },
    { icon: '🚀', label: 'Adaptive Roadmap' },
  ]

  // Micro-animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 16, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.3 },
    },
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="flex min-h-screen bg-[#05050A] text-slate-100 font-sans relative overflow-hidden select-none"
    >
      {/* Dynamic Mouse-Follow Glow Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(700px circle at ${mousePos.x}px ${mousePos.y}px, rgba(124, 58, 237, 0.15), rgba(99, 102, 241, 0.06) 40%, transparent 80%)`,
        }}
      />

      {/* Radial Ambient Glowing Light Behind Both Panels */}
      <div className="absolute top-1/4 left-1/4 w-[38rem] h-[38rem] bg-[#7C3AED]/15 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-[#6366F1]/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Background Grid Pattern (Subtle 3% Opacity) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Main Responsive Split Layout */}
      <div className="relative z-10 flex w-full min-h-screen">
        {/* ========================================================================= */}
        {/* LEFT PANEL (Single Premium Showcase & Feature Pills) */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, x: -30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="hidden lg:flex flex-1 relative flex-col justify-between p-12 lg:p-16 border-r border-white/[0.08] bg-slate-950/40 backdrop-blur-2xl overflow-hidden"
        >
          {/* Top Brand Header */}
          <div className="relative z-10">
            <Link href="/" className="inline-flex items-center gap-3.5 group focus:outline-none">
              <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#7C3AED] via-[#6366F1] to-cyan-400 p-[1px] shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-slate-950 rounded-[15px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-400 group-hover:text-cyan-300 transition-colors" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-purple-300 bg-clip-text text-transparent">
                  PersonaOS
                </span>
                <span className="ml-2 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300">
                  AI
                </span>
              </div>
            </Link>
            <p className="mt-3 text-sm font-medium text-slate-400 tracking-wide">
              Become the person you imagine.
            </p>
          </div>

          {/* Single Premium Hero Showcase Frame */}
          <div className="relative z-10 my-auto py-6 flex flex-col items-center justify-center">
            <motion.div
              animate={{
                rotate: [-1, 1, -1],
                scale: [1, 1.03, 1],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-80 h-80 lg:w-96 lg:h-96 flex items-center justify-center group"
            >
              {/* Soft Purple Glow Behind Image */}
              <div className="absolute inset-0 rounded-[24px] bg-[#7C3AED]/35 blur-3xl opacity-80 group-hover:opacity-100 group-hover:blur-[70px] transition-all duration-700 pointer-events-none" />

              {/* Floating Glass Frame Container */}
              <div className="relative w-full h-full rounded-[24px] p-2 bg-gradient-to-tr from-white/15 via-white/[0.05] to-transparent border border-white/15 shadow-[0_0_40px_rgba(124,58,237,0.35)] backdrop-blur-2xl overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500">
                {/* Specular Glass Reflection Sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.14] via-transparent to-transparent pointer-events-none z-10" />

                {/* Uploaded Hero Image */}
                <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-slate-950">
                  <Image
                    src="/images/login-illustration.png"
                    alt="PersonaOS Growth Journey Showcase"
                    fill
                    className="object-cover rounded-[24px] transform group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Compact Feature Glass Pills */}
          <div className="relative z-10 max-w-lg mx-auto w-full">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {featurePills.map((pill, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="px-4 py-2.5 rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all duration-300 flex items-center gap-2 group cursor-default"
                >
                  <span className="text-sm group-hover:scale-110 transition-transform">{pill.icon}</span>
                  <span className="text-xs font-medium text-slate-200 group-hover:text-white transition-colors">
                    {pill.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* RIGHT PANEL (Increased Width, Whitespace & Apple-Style Forms) */}
        {/* ========================================================================= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-12 md:px-20 lg:px-28 relative overflow-y-auto"
        >
          <div className="max-w-lg w-full mx-auto relative z-10">
            {/* Mobile Header Logo */}
            <div className="lg:hidden mb-10">
              <Link href="/" className="inline-flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7C3AED] to-[#6366F1] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white tracking-tight">PersonaOS</span>
              </Link>
            </div>

            {/* Form Title & Subtitle with Text Glow */}
            <motion.div variants={itemVariants} className="mb-10">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-3 bg-gradient-to-r from-white via-slate-100 to-purple-200 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(124,58,237,0.3)]">
                Welcome Back
              </h1>
              <p className="text-slate-400 text-sm sm:text-base font-normal tracking-wide leading-relaxed">
                Continue your journey toward your future self.
              </p>
            </motion.div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6 mb-10">
              {/* Email Input */}
              <motion.div variants={itemVariants}>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="absolute left-4.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-400 transition-colors pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/10 rounded-2xl text-slate-100 placeholder:text-slate-500/60 focus:outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/25 hover:border-white/20 transition-all duration-300 text-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] focus:shadow-[0_0_25px_rgba(124,58,237,0.3)]"
                  />
                </div>
              </motion.div>

              {/* Password Input */}
              <motion.div variants={itemVariants}>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Password
                  </label>
                  <Link
                    href="/auth/forgot"
                    className="text-xs font-medium text-purple-400 hover:text-purple-300 hover:underline transition-all focus:outline-none focus:ring-1 focus:ring-purple-400 rounded"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-400 transition-colors pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-12 pr-12 py-4 bg-white/[0.03] border border-white/10 rounded-2xl text-slate-100 placeholder:text-slate-500/60 focus:outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/25 hover:border-white/20 transition-all duration-300 text-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] focus:shadow-[0_0_25px_rgba(124,58,237,0.3)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors p-1 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </motion.div>

              {/* Primary Action Button (#7C3AED -> #6366F1 -> #3B82F6) */}
              <motion.div variants={itemVariants} className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#3B82F6] bg-[length:200%_auto] text-white font-semibold text-base shadow-lg shadow-purple-600/30 hover:shadow-[0_0_35px_rgba(124,58,237,0.6)] hover:bg-right transition-all duration-500 flex items-center justify-center gap-2.5 group relative overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-purple-500/30"
                >
                  {/* Animated Shine Sweeping Effect */}
                  <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />

                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin text-white" />
                      <span>Continuing...</span>
                    </>
                  ) : (
                    <>
                      <span>Continue</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </motion.button>
              </motion.div>
            </form>

            {/* Divider with Animated Gradient Line */}
            <motion.div variants={itemVariants} className="relative mb-8 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>
              <div className="relative inline-block px-4 bg-[#05050A] text-xs font-semibold uppercase tracking-widest text-slate-400">
                OR CONTINUE WITH
              </div>
            </motion.div>

            {/* Branded OAuth Glass Buttons (56px Height) */}
            <motion.div variants={itemVariants} className="space-y-3.5 mb-10">
              {/* Google */}
              <motion.button
                whileHover={{ scale: 1.01, y: -2 }}
                whileTap={{ scale: 0.99 }}
                type="button"
                onClick={() => handleSocialLogin('Google')}
                disabled={activeSocialLoading !== null}
                className="w-full h-[56px] px-4 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:bg-white/[0.08] hover:border-[#7C3AED]/50 hover:shadow-[0_0_25px_rgba(124,58,237,0.3)] transition-all duration-300 flex items-center justify-center gap-3.5 group relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-purple-500/40"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.06] via-transparent to-transparent pointer-events-none" />
                {activeSocialLoading === 'Google' ? (
                  <Loader2 className="w-5 h-5 animate-spin text-purple-400" />
                ) : (
                  <>
                    <FaGoogle className="w-5 h-5 text-[#EA4335] group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                      Continue with Google
                    </span>
                  </>
                )}
              </motion.button>

              {/* GitHub */}
              <motion.button
                whileHover={{ scale: 1.01, y: -2 }}
                whileTap={{ scale: 0.99 }}
                type="button"
                onClick={() => handleSocialLogin('GitHub')}
                disabled={activeSocialLoading !== null}
                className="w-full h-[56px] px-4 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:bg-white/[0.08] hover:border-[#7C3AED]/50 hover:shadow-[0_0_25px_rgba(124,58,237,0.3)] transition-all duration-300 flex items-center justify-center gap-3.5 group relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-purple-500/40"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.06] via-transparent to-transparent pointer-events-none" />
                {activeSocialLoading === 'GitHub' ? (
                  <Loader2 className="w-5 h-5 animate-spin text-purple-400" />
                ) : (
                  <>
                    <FaGithub className="w-5 h-5 text-slate-200 group-hover:text-white group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                      Continue with GitHub
                    </span>
                  </>
                )}
              </motion.button>

              {/* Discord */}
              <motion.button
                whileHover={{ scale: 1.01, y: -2 }}
                whileTap={{ scale: 0.99 }}
                type="button"
                onClick={() => handleSocialLogin('Discord')}
                disabled={activeSocialLoading !== null}
                className="w-full h-[56px] px-4 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:bg-white/[0.08] hover:border-[#7C3AED]/50 hover:shadow-[0_0_25px_rgba(124,58,237,0.3)] transition-all duration-300 flex items-center justify-center gap-3.5 group relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-purple-500/40"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.06] via-transparent to-transparent pointer-events-none" />
                {activeSocialLoading === 'Discord' ? (
                  <Loader2 className="w-5 h-5 animate-spin text-purple-400" />
                ) : (
                  <>
                    <FaDiscord className="w-5 h-5 text-[#5865F2] group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                      Continue with Discord
                    </span>
                  </>
                )}
              </motion.button>
            </motion.div>

            {/* Bottom Footer Signup Link */}
            <motion.p
              variants={itemVariants}
              className="text-center text-sm text-slate-400 flex items-center justify-center gap-2"
            >
              <span>Don't have an account?</span>
              <Link
                href="/auth/onboarding"
                className="text-purple-400 hover:text-purple-300 font-semibold inline-flex items-center gap-1 group relative transition-colors py-0.5 focus:outline-none focus:ring-1 focus:ring-purple-400 rounded"
              >
                <span>Create your AI Identity →</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-purple-400 group-hover:w-full transition-all duration-300" />
              </Link>
            </motion.p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
