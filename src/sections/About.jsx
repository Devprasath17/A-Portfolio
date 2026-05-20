import React from 'react'

const serverImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDXqDQ8_sWuwcfvI6lE6JL5POT2KUisAKUOg3R1QAlpVhOfNQXnimOB99x1wkr04CP6lo6aTmRQWsggSEQjkfxrS1mql6hG8Y82QwEknXYOiyKRv8RS7wc4oWmtBekoFxA5kKfBtTX3aG6MQEuv3K0SdsKLrxwy--BjgjdvpQTzXwYue9huztkNnr6UbpADPH3vyVbEPBlh1yxmmEPBn7N7y1vCRBhhXg2eyntBtHdIkEOLAqjBQQpbB-00DXYTSAREzJ4Tb6F1Zq3a'

export default function About(){
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center scroll-mt-28" id="about">
      <div className="glass-panel p-8 rounded-3xl space-y-6">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary text-3xl">info</span>
          <h3 className="font-display text-2xl md:text-[32px] font-semibold text-on-surface">About Me</h3>
        </div>
        <p className="text-on-surface-variant leading-relaxed text-lg">
          As a dedicated Computer Science student at Prathyusha Engineering College, I&apos;ve built my foundation at the
          intersection of development and operations. My journey is driven by a fascination with how massive data systems
          communicate and scale.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="text-primary font-bold text-xl mb-1">DevOps</div>
            <p className="text-xs text-on-surface-variant">Focusing on CI/CD automation and container orchestration.</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="text-primary font-bold text-xl mb-1">Networking</div>
            <p className="text-xs text-on-surface-variant">Deep diving into protocol analysis and Cisco IOS.</p>
          </div>
        </div>
      </div>
      <div className="space-y-8">
        <div className="relative h-64 rounded-3xl overflow-hidden glass-panel group">
          <img
            alt="Server infrastructure"
            src={serverImg}
            className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
          <div className="absolute bottom-6 left-6">
            <div className="text-primary font-mono uppercase tracking-widest text-xs mb-1">Current Focus</div>
            <div className="text-2xl font-bold text-on-surface">Cloud Scalability</div>
          </div>
        </div>
      </div>
    </section>
  )
}
