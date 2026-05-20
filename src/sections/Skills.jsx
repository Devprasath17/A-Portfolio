import React from 'react'

function Tag({ children, highlight }){
  return (
    <span
      className={`px-3 py-1 rounded-lg font-mono text-sm border ${
        highlight ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-white/5 border-white/5 text-on-surface'
      }`}
    >
      {children}
    </span>
  )
}

export default function Skills(){
  return (
    <section className="space-y-12 scroll-mt-28" id="skills">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="font-display text-4xl md:text-[48px] text-on-surface mb-4 font-bold">Technical Mastery</h2>
        <p className="text-on-surface-variant">
          A dense compilation of technologies I command to build and deploy modern systems.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl group hover:border-primary/50 transition-all border border-transparent">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary">terminal</span>
            <h4 className="font-display text-xl uppercase tracking-tighter font-semibold text-on-surface">Languages</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            <Tag highlight>Python</Tag>
            <Tag>JavaScript</Tag>
            <Tag>C Language</Tag>
            <Tag>HTML5/CSS3</Tag>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-2xl group hover:border-primary/50 transition-all border border-transparent">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary">cloud_done</span>
            <h4 className="font-display text-xl uppercase tracking-tighter font-semibold text-on-surface">
              Cloud &amp; DevOps
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            <Tag highlight>AWS (EC2/S3)</Tag>
            <Tag>Docker</Tag>
            <Tag>Git &amp; GitHub</Tag>
            <Tag>REST APIs</Tag>
            <Tag>Kubernetes</Tag>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-2xl group hover:border-primary/50 transition-all border border-transparent md:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary">router</span>
            <h4 className="font-display text-xl uppercase tracking-tighter font-semibold text-on-surface">Networking</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            <Tag highlight>TCP/IP Protocol</Tag>
            <Tag>LAN/WAN Config</Tag>
            <Tag>Cisco IOS</Tag>
            <Tag>Routing Protocols</Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
