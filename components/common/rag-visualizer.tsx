'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaYoutube, FaGithub } from 'react-icons/fa'
import { FileText, Cpu, Database, Search, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react'

export function RAGVisualizer() {
  const steps = [
    {
      label: 'Raw Ingestion',
      desc: 'YouTube, GitHub, Papers & Courses',
      icons: [<FaYoutube key="y" className="w-3.5 h-3.5 text-rose-400" />, <FaGithub key="g" className="w-3.5 h-3.5 text-slate-200" />, <FileText key="p" className="w-3.5 h-3.5 text-blue-400" />],
    },
    {
      label: 'Embedding Model',
      desc: 'Vectorizes text into 1536-dim space',
      icons: [<Cpu key="c" className="w-4 h-4 text-purple-400" />],
    },
    {
      label: 'Vector DB',
      desc: 'Pinecone / Qdrant Knowledge Graph',
      icons: [<Database key="d" className="w-4 h-4 text-cyan-400" />],
    },
    {
      label: 'Semantic Search',
      desc: 'Cosine Similarity matching user goal',
      icons: [<Search key="s" className="w-4 h-4 text-indigo-400" />],
    },
    {
      label: 'LLM Synthesis',
      desc: 'Context-injected prompt synthesis',
      icons: [<Sparkles key="sp" className="w-4 h-4 text-amber-400" />],
    },
    {
      label: 'Personalized Output',
      desc: 'Exact resource recommendation',
      icons: [<CheckCircle2 key="ch" className="w-4 h-4 text-emerald-400" />],
    },
  ]

  return (
    <div className="relative rounded-3xl p-8 bg-slate-950/80 backdrop-blur-2xl border border-white/15 shadow-[0_0_60px_rgba(124,58,237,0.25)] overflow-hidden">
      {/* Header Badge */}
      <div className="flex items-center justify-between mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-widest">
          <Database className="w-3.5 h-3.5 text-cyan-400" />
          <span>RAG Pipeline Data Flow Engine</span>
        </div>
        <span className="text-xs text-purple-300 font-mono font-bold bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
          VECTOR ENGINE ACTIVE
        </span>
      </div>

      {/* RAG Pipeline Flow Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 relative">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.3 }}
            whileHover={{ y: -5, scale: 1.03 }}
            className="group relative p-4 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-500/50 hover:bg-white/[0.07] transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-white/[0.05] border border-white/10 group-hover:scale-110 transition-transform">
                  {step.icons}
                </div>
                <span className="text-[10px] font-mono text-cyan-400 font-bold">0{idx + 1}</span>
              </div>
              <h3 className="text-xs font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                {step.label}
              </h3>
              <p className="text-[10px] text-slate-400 leading-relaxed font-normal">
                {step.desc}
              </p>
            </div>

            {idx < steps.length - 1 && (
              <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-cyan-400/60">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
