import React from 'react'
import { GITHUB_URL, LINKEDIN_URL, EMAIL } from '../data/links'

export default function Footer(){
  return (
    <footer className="w-full py-10 mt-auto bg-surface-container-lowest border-t border-white/5 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-margin-desktop max-w-[1440px] mx-auto gap-6">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-mono text-sm text-secondary mb-1">ASHWITHA.E</span>
          <span className="font-mono text-xs uppercase tracking-wider text-on-surface-variant text-center md:text-left">
            © 2024 Ashwitha E. Engineered for Scalability.
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          <a className="text-on-surface-variant hover:text-primary transition-colors" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="https://twitter.com" target="_blank" rel="noreferrer">
            Twitter
          </a>
          <a className="text-on-surface-variant hover:text-primary transition-colors font-bold text-primary" href={`mailto:${EMAIL}`}>
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
