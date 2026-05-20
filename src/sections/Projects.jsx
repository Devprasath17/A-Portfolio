import React from 'react'
import { GITHUB_URL } from '../data/links'

const projects = [
  {
    title: 'AI Network Troubleshooting Tool',
    body: 'Intelligent diagnostic engine using LLMs to analyze packet captures and suggest routing optimizations. Built with Flask and JS integration.',
    tags: ['FLASK', 'ANTHROPIC API', 'NODE.JS'],
    image:
      'https://lh3.googleusercontent.com/aida/ADBb0ugn1SpZvlH179oZ8oCj2TvOulPIkrqTKxe5JqRtTGXzW4GLNa6ayXNkfrXJ82EA8o_LQxWYVLk-ubg7AMaKTIgcZb6b_tuYZlW94zamOOXrAdW75LJueuOYSF6W9NtpGMkZyu27GQ58FvW2rr8rWe0KoPS-b3ikUI6cWFyRFXfs78EsQSyvdMzYj8YV_Mfdv9llAm2QzfQXWWbpNA75EMZTtdrQF5CfoMUkcEFIJrDg7KP_JTHu8BurcH4',
    badge: 'ACTIVE',
    variant: 'image',
  },
  {
    title: 'Mobile Usage Tracker',
    body: 'Cross-platform application developed in React Native for monitoring digital wellness and app-level statistics with Firebase backend.',
    tags: ['REACT NATIVE', 'FIREBASE'],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAtxzISXQyGxLQMnHrZWc-Jgh83vRUOXMNmWSyrMqHwxPVoWMP2iolzPM0YypxOADyBIfZZ7DgR2LpVODkc1Lbkr5DiK7-Oe7sbLBzmF2S09jSgL5dRUi1ewKcEYvoSkzZHXBjEuy3psKy_wLshgDD70fiW41VEQIvFWtUU53DP-zK5up1_okA5zywGztpukWAKC3EY4BuSJ1sju5zFUtNUtNZuFGsGeiO6tgmvxFwlGmoGRtvDtWO37tbNbQUkmjsWtDIdpz7JeUNG',
    variant: 'image',
  },
  {
    title: 'Weather Protocol App',
    body: 'Real-time environmental data visualization fetching from OpenWeather API with global coverage and dynamic theme shifts.',
    tags: ['REACT NATIVE', 'OPENWEATHER'],
    meta: 'v2.1 Stable',
    variant: 'icon',
    icon: 'cloud',
    iconTone: 'tertiary',
  },
  {
    title: 'Scientific Calculator',
    body: 'High-precision mathematical utility built with Flutter, featuring graphing capabilities and complex number processing.',
    tags: ['FLUTTER', 'DART'],
    meta: 'Legacy Project',
    variant: 'icon',
    icon: 'calculate',
    iconTone: 'primary',
  },
]

export default function Projects(){
  return (
    <section className="space-y-12 scroll-mt-28" id="projects">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="font-display text-4xl md:text-[48px] text-on-surface font-bold">Projects</h2>
          <p className="text-on-surface-variant max-w-lg mt-2">
            Selected engineering projects showcasing full-stack and networking capability.
          </p>
        </div>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="text-primary flex items-center gap-2 font-bold hover:gap-4 transition-all group shrink-0"
        >
          View GitHub Repository{' '}
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((p) =>
          p.variant === 'image' ? (
            <article key={p.title} className="glass-panel rounded-3xl overflow-hidden group">
              <div className="relative h-64">
                <img src={p.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {p.badge && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-primary-container text-on-primary-container text-xs font-bold rounded-full">
                    {p.badge}
                  </div>
                )}
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-on-surface mb-3">{p.title}</h3>
                <p className="text-on-surface-variant mb-6 text-sm">{p.body}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-1 bg-white/5 border border-white/10 rounded text-on-surface-variant">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ) : (
            <article key={p.title} className="glass-panel rounded-3xl overflow-hidden group">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div
                    className={`p-4 rounded-2xl ${
                      p.iconTone === 'tertiary' ? 'bg-tertiary/10 text-tertiary' : 'bg-primary/10 text-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-4xl">{p.icon}</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase text-on-surface-variant tracking-wider">{p.meta}</span>
                </div>
                <h3 className="text-2xl font-bold text-on-surface mb-3">{p.title}</h3>
                <p className="text-on-surface-variant mb-6 text-sm">{p.body}</p>
                <div className="flex gap-2 flex-wrap">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-1 bg-white/5 border border-white/10 rounded text-on-surface-variant">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  )
}
