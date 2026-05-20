import React from 'react'
import { useSidebar } from '../contexts/SidebarContext'
import { RESUME_URL, RESUME_DOWNLOAD_NAME } from '../data/links'

const linkClass =
  'text-on-surface-variant hover:text-primary transition-colors font-mono text-xs uppercase tracking-wider'

export default function Navbar(){
  const { toggle } = useSidebar()

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-[0_0_15px_rgba(0,217,255,0.1)]">
      <div className="relative flex items-center justify-between px-4 md:px-margin-desktop py-4 max-w-[1440px] mx-auto">
        <div className="flex items-center gap-3 md:gap-4 z-10 shrink-0">
          <button
            type="button"
            className="text-primary hover:text-white transition-all flex items-center justify-center p-2 rounded-lg bg-primary/10 border border-primary/20"
            onClick={toggle}
            aria-label="Open menu"
          >
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
          <span className="font-display text-[22px] md:text-2xl font-bold tracking-tighter text-primary">
            ASHWITHA.E
          </span>
        </div>
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 gap-8 items-center">
          <a href="#home" className="text-primary border-b-2 border-primary pb-1 font-mono text-xs uppercase tracking-wider">
            Home
          </a>
          <a href="#about" className={linkClass}>
            About
          </a>
          <a href="#skills" className={linkClass}>
            Skills
          </a>
          <a href="#projects" className={linkClass}>
            Projects
          </a>
          <a href="#experience" className={linkClass}>
            Experience
          </a>
          <a href="#contact" className={linkClass}>
            Contact
          </a>
        </div>
        <a
          href={RESUME_URL}
          download={RESUME_DOWNLOAD_NAME}
          className="bg-primary-container text-on-primary-container px-4 md:px-6 py-2 rounded-lg font-bold hover:shadow-[0_0_20px_rgba(0,217,255,0.3)] active:scale-95 transition-all shrink-0 z-10"
        >
          Resume
        </a>
      </div>
    </nav>
  )
}
