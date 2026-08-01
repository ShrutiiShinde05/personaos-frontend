'use client'

import React, { useEffect, useState, useMemo } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'

export function AnimatedBackground() {
  const [mounted, setMounted] = useState(false)

  // Scroll Parallax Transforms
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 2500], [0, -140])
  const auroraY = useTransform(scrollY, [0, 2500], [0, -90])
  const rayY = useTransform(scrollY, [0, 2500], [0, -50])
  const dustY = useTransform(scrollY, [0, 2500], [0, -200])

  // Subtle Mouse Lens Glow
  const mouseX = useMotionValue(-500)
  const mouseY = useMotionValue(-500)

  const springX = useSpring(mouseX, { stiffness: 35, damping: 30 })
  const springY = useSpring(mouseY, { stiffness: 35, damping: 30 })

  useEffect(() => {
    setMounted(true)

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // Minimal array of 10 light dust specks
  const dustSpecks = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => ({
      id: i,
      size: (i % 3) + 2, // 2px to 4px
      initialX: (i * 29) % 100,
      initialY: (i * 41) % 100,
      targetX: ((i * 29) % 100) + ((i % 2 === 0 ? 1 : -1) * 12),
      targetY: ((i * 41) % 100) - 20,
      duration: 22 + (i % 10),
      delay: i * 1.5,
    }))
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#04040A] select-none">
      {/* 1. CINEMATIC GRADIENT BASE */}
      <div className="absolute inset-0 bg-[#04040A]" />

      {/* 2. SUBTLE BACKGROUND AURORA MESH */}
      <motion.div
        style={{ y: auroraY }}
        className="absolute inset-0 transform-gpu will-change-transform opacity-30"
      >
        <motion.div
          animate={{
            x: ['-10%', '10%', '-10%'],
            y: ['-5%', '10%', '-5%'],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 left-1/4 w-[60rem] h-[60rem] bg-[#7C3AED]/40 rounded-full blur-[140px]"
        />
        <motion.div
          animate={{
            x: ['10%', '-10%', '10%'],
            y: ['10%', '-5%', '10%'],
            scale: [1.15, 1, 1.15],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-32 w-[65rem] h-[65rem] bg-[#6366F1]/30 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            x: ['-15%', '5%', '-15%'],
            y: ['5%', '-15%', '5%'],
          }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-40 left-1/3 w-[55rem] h-[55rem] bg-[#06B6D4]/30 rounded-full blur-[130px]"
        />
      </motion.div>

      {/* 3. FULL-SCREEN EDGE-TO-EDGE HERO BACKGROUND WITH KEN BURNS ANIMATION */}
      <motion.div
        style={{ y: imageY }}
        initial={{ opacity: 0 }}
        animate={{
          opacity: 0.65,
          scale: [1, 1.05, 1],
        }}
        transition={{
          opacity: { duration: 1.2, ease: 'easeOut' },
          scale: { duration: 28, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute inset-0 w-full h-full transform-gpu will-change-transform pointer-events-none"
      >
        <Image
          src="/images/cinematic-hero.png"
          alt="PersonaOS Growth Journey Hero"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center w-full h-full filter contrast-105 saturate-110"
        />
        {/* 45% Dark Gradient Overlay for optimal legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#04040A]/60 via-[#04040A]/45 to-[#04040A]/85" />
      </motion.div>

      {/* 4. VOLUMETRIC LIGHT RAYS */}
      <motion.div
        style={{ y: rayY }}
        animate={{
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 transform-gpu will-change-transform bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.2),transparent_70%),radial-gradient(ellipse_at_top_left,rgba(6,182,212,0.15),transparent_60%)]"
      />

      {/* 5. SOFT LENS GLOW (MOUSE FOLLOW) */}
      {mounted && (
        <motion.div
          className="absolute -top-[250px] -left-[250px] w-[500px] h-[500px] rounded-full pointer-events-none transform-gpu will-change-transform"
          style={{
            x: springX,
            y: springY,
            background:
              'radial-gradient(circle at center, rgba(124, 58, 237, 0.25), rgba(6, 182, 212, 0.12) 50%, transparent 75%)',
            filter: 'blur(50px)',
          }}
        />
      )}

      {/* 6. LIGHT DUST SPECKS (10 Minimal Floating Particles) */}
      <motion.div
        style={{ y: dustY }}
        className="absolute inset-0 transform-gpu will-change-transform pointer-events-none"
      >
        {dustSpecks.map((d) => (
          <motion.div
            key={d.id}
            initial={{
              x: `${d.initialX}vw`,
              y: `${d.initialY}vh`,
              opacity: 0.1,
            }}
            animate={{
              x: [`${d.initialX}vw`, `${d.targetX}vw`, `${d.initialX}vw`],
              y: [`${d.initialY}vh`, `${d.targetY}vh`, `${d.initialY}vh`],
              opacity: [0.1, 0.45, 0.1],
            }}
            transition={{
              duration: d.duration,
              repeat: Infinity,
              delay: d.delay,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-cyan-200/60 shadow-[0_0_12px_rgba(6,182,212,0.8)]"
            style={{
              width: d.size,
              height: d.size,
            }}
          />
        ))}
      </motion.div>

      {/* 7. SOFT BOTTOM VIGNETTE */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#04040A] via-transparent to-transparent opacity-80" />
    </div>
  )
}
