import React from 'react'

const badges = [
  { icon: 'router', label: 'Cisco Networking Essentials', tone: 'primary' },
  { icon: 'cloud', label: 'AWS Media & Production', tone: 'secondary' },
  { icon: 'database', label: 'NPTEL DBMS Expert', tone: 'tertiary' },
  { icon: 'analytics', label: 'SAP Business Data Cloud', tone: 'error' },
  { icon: 'psychology', label: 'Simplilearn Gemini AI', tone: 'primary' },
  { icon: 'business_center', label: 'HP LIFE Entrepreneurship', tone: 'muted' },
]

const toneClass = {
  primary: 'bg-primary/20 text-primary',
  secondary: 'bg-secondary/20 text-secondary',
  tertiary: 'bg-tertiary/20 text-tertiary',
  error: 'bg-error/20 text-error',
  muted: 'bg-on-surface-variant/20 text-on-surface-variant',
}

export default function Certifications(){
  return (
    <section className="space-y-12 scroll-mt-28" id="certifications">
      <div className="text-center">
        <h2 className="font-display text-4xl md:text-[48px] text-on-surface mb-2 font-bold">Authenticated</h2>
        <p className="text-on-surface-variant">Validation of technical proficiency through global industry leaders.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {badges.map((b) => (
          <div key={b.label} className="glass-panel p-6 rounded-2xl text-center group hover:scale-[1.02] transition-transform">
            <div className={`w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center ${toneClass[b.tone]}`}>
              <span className="material-symbols-outlined">{b.icon}</span>
            </div>
            <div className="text-sm font-bold text-on-surface">{b.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
