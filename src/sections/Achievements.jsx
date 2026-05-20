import React from 'react'

export default function Achievements(){
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 scroll-mt-28" id="achievements">
      <div className="space-y-6">
        <h2 className="font-display text-4xl md:text-[48px] text-on-surface font-bold">Certifications</h2>
        <div className="glass-panel p-8 rounded-3xl border-l-4 border-l-primary-container">
          <div className="flex gap-6">
            <span className="material-symbols-outlined text-primary text-4xl shrink-0">emoji_events</span>
            <div>
              <h3 className="text-xl font-bold text-on-surface mb-2">Smart India Hackathon</h3>
              <p className="text-on-surface-variant text-sm">
                Participant and innovator in India&apos;s largest innovation challenge, developing scalable technical
                solutions for real-world problems.
              </p>
            </div>
          </div>
        </div>
        <div className="glass-panel p-8 rounded-3xl border-l-4 border-l-secondary">
          <div className="flex gap-6">
            <span className="material-symbols-outlined text-secondary text-4xl shrink-0">speaker_notes</span>
            <div>
              <h3 className="text-xl font-bold text-on-surface mb-2">Networking Seminar</h3>
              <p className="text-on-surface-variant text-sm">
                Key speaker on emerging network protocols and infrastructure scalability trends at regional technical
                summits.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="glass-panel p-8 rounded-3xl flex flex-col justify-center items-center text-center bg-primary/5 min-h-[280px]">
        <div className="text-6xl font-bold text-primary mb-2">99%</div>
        <div className="text-on-surface-variant uppercase font-mono text-xs tracking-widest mb-8">System Reliability Focus</div>
        <p className="text-lg italic text-on-surface max-w-sm">
          &ldquo;Building the digital backbones that support tomorrow&apos;s innovations through scalable architecture and secure
          networking.&rdquo;
        </p>
      </div>
    </section>
  )
}
