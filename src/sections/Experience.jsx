import React from 'react'

export default function Experience(){
  return (
    <section className="space-y-12 scroll-mt-28" id="experience">
      <h2 className="font-display text-4xl md:text-[48px] text-on-surface font-bold">Experience</h2>
      <div className="relative border-l-2 border-primary/20 ml-4 space-y-12">
        <div className="relative pl-10">
          <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-primary-container shadow-[0_0_15px_rgba(0,217,255,0.8)]" />
          <div className="glass-panel p-8 rounded-3xl">
            <div className="flex flex-col md:flex-row justify-between mb-4 gap-2">
              <h3 className="text-2xl font-bold text-on-surface">Novitech</h3>
              <span className="text-primary font-mono text-sm px-4 py-1 rounded-full bg-primary/10 w-fit">Software Intern</span>
            </div>
            <p className="text-on-surface-variant mb-4">
              Contributing to enterprise software development cycles, implementing feature sets and collaborating with
              senior architects on system design.
            </p>
            <ul className="flex flex-wrap gap-4 text-xs font-mono uppercase tracking-wide text-on-surface-variant">
              <li>#Enterprise_Apps</li>
              <li>#Software_Cycle</li>
              <li>#Agile</li>
            </ul>
          </div>
        </div>
        <div className="relative pl-10">
          <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-surface border-2 border-primary-container" />
          <div className="glass-panel p-8 rounded-3xl">
            <div className="flex flex-col md:flex-row justify-between mb-4 gap-2">
              <h3 className="text-2xl font-bold text-on-surface">Cadept Techys</h3>
              <span className="text-primary font-mono text-sm px-4 py-1 rounded-full bg-primary/10 w-fit">App Dev Intern</span>
            </div>
            <p className="text-on-surface-variant mb-4">
              Focused on mobile application lifecycle, UI/UX optimization for mobile environments, and cross-platform
              consistency.
            </p>
            <ul className="flex flex-wrap gap-4 text-xs font-mono uppercase tracking-wide text-on-surface-variant">
              <li>#Mobile_UX</li>
              <li>#Performance_Optimization</li>
              <li>#React_Native</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
