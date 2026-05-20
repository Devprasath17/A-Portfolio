import React from 'react'
import { useSidebar } from '../contexts/SidebarContext'
import { PROFILE_IMAGE } from '../data/links'

const links = [
  { href: '#home', icon: 'home', label: 'Home' },
  { href: '#about', icon: 'person', label: 'About' },
  { href: '#skills', icon: 'terminal', label: 'Skills' },
  { href: '#projects', icon: 'account_tree', label: 'Projects' },
  { href: '#experience', icon: 'work', label: 'Experience' },
  { href: '#education', icon: 'school', label: 'Education' },
  { href: '#contact', icon: 'alternate_email', label: 'Contact' },
]

export default function NavDrawer(){
  const { isOpen, close } = useSidebar()

  return (
    <>
      <aside
        id="nav-drawer"
        className={`fixed inset-y-0 left-0 w-[300px] z-[60] glass-panel border-r border-primary/20 flex flex-col p-8 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        <button
          type="button"
          className="absolute top-4 right-4 text-primary hover:text-white transition-colors"
          onClick={close}
          aria-label="Close menu"
        >
          <span className="material-symbols-outlined text-3xl">close</span>
        </button>
        <div className="flex flex-col items-center mt-8 mb-12">
          <div className="w-24 h-24 rounded-full border-2 border-primary overflow-hidden mb-4 shadow-[0_0_20px_rgba(0,217,255,0.3)]">
            <img alt="Ashwitha E" src={PROFILE_IMAGE} className="w-full h-full object-cover" />
          </div>
          <h2 className="font-display text-2xl text-primary text-center">Ashwitha E</h2>
          <p className="font-mono text-xs text-on-surface-variant text-center tracking-widest uppercase mt-1">
            Protocol: DevOps
          </p>
        </div>
        <nav className="flex flex-col gap-4 flex-1 overflow-y-auto">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                l.href === '#home'
                  ? 'text-primary bg-primary/10 border-l-4 border-primary'
                  : 'text-on-surface-variant hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined">{l.icon}</span>
              <span className="font-mono text-sm">{l.label}</span>
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="mt-4 bg-primary-container text-on-primary-container py-4 rounded-xl font-bold cyan-glow transition-all"
        >
          Hire Me
        </button>
      </aside>
      <button
        type="button"
        className={`fixed inset-0 z-[55] bg-surface/80 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Close navigation overlay"
        onClick={close}
      />
    </>
  )
}
