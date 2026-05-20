import React from 'react'

export default function Education(){
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-8 scroll-mt-28" id="education">
      <div className="md:col-span-1">
        <h2 className="font-display text-4xl md:text-[48px] text-on-surface mb-4 leading-tight font-bold">Education</h2>
        <p className="text-on-surface-variant">Foundation of my technical expertise and research interests.</p>
      </div>
      <div className="md:col-span-2 glass-panel p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px]" />
        <div className="flex items-center gap-6 mb-8 relative">
          <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shrink-0">
            <span className="material-symbols-outlined text-primary text-4xl">school</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-on-surface">Prathyusha Engineering College</h3>
            <p className="text-on-surface-variant">B.E. Computer Science and Engineering</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative">
          <div className="space-y-2">
            <div className="text-[10px] font-mono uppercase text-on-surface-variant tracking-wider">Timeline</div>
            <div className="text-xl font-bold text-on-surface">2023 — 2027</div>
          </div>
          <div className="space-y-2">
            <div className="text-[10px] font-mono uppercase text-on-surface-variant tracking-wider">Performance</div>
            <div className="text-xl font-bold text-primary">CGPA: 8.9</div>
          </div>
        </div>
      </div>
    </section>
  )
}
