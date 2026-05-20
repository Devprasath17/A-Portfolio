import React from 'react'
import { motion } from 'framer-motion'
import { PROFILE_IMAGE, RESUME_URL, RESUME_DOWNLOAD_NAME } from '../data/links'

export default function Hero(){
  return (
    <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12" id="home">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span className="font-mono text-[12px] uppercase tracking-wider">Protocol: Online</span>
        </div>
        <h1 className="font-display text-5xl md:text-6xl lg:text-[64px] lg:leading-[72px] font-bold text-on-surface mb-4 tracking-tight">
          ASHWITHA E
        </h1>
        <p className="font-display text-2xl md:text-[32px] md:leading-10 text-primary mb-6 font-semibold">
          DevOps &amp; Networking Engineer
        </p>
        <p className="font-body text-on-surface-variant max-w-lg mb-8 leading-relaxed">
          Architecting resilient infrastructure and seamless delivery pipelines. Specialized in cloud automation and
          network protocol optimization.
          <span className="block mt-4 text-primary/80 font-mono text-sm">
            AWS • Docker • Python • Cisco Certified
          </span>
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={RESUME_URL}
            download={RESUME_DOWNLOAD_NAME}
            className="bg-primary-container text-on-primary-container px-8 py-4 rounded-xl font-bold flex items-center gap-2 cyan-glow transition-all"
          >
            <span className="material-symbols-outlined">download</span>
            Download Resume
          </a>
          <a
            href="#projects"
            className="border border-primary text-primary px-8 py-4 rounded-xl font-bold hover:bg-primary/5 transition-all inline-flex items-center justify-center"
          >
            View Projects
          </a>
        </div>
      </div>
      <motion.div
        className="relative w-full max-w-[400px] aspect-square animate-float"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-[80px]" />
        <div className="relative w-full h-full overflow-hidden glass-panel p-2 rounded-full shadow-[0_0_30px_rgba(0,217,255,0.3)]">
          <img alt="Ashwitha E" src={PROFILE_IMAGE} className="w-full h-full object-cover rounded-full" />
        </div>
        <div className="absolute -bottom-6 -right-6 glass-panel p-4 rounded-2xl flex items-center gap-3 max-w-[240px]">
          <div className="p-2 bg-primary/20 rounded-lg shrink-0">
            <span className="material-symbols-outlined text-primary">verified</span>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-on-surface-variant tracking-wide">Certification</div>
            <div className="text-sm font-bold text-on-surface">Cisco Network Specialist</div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
