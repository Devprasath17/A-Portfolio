import React from 'react'
import { motion } from 'framer-motion'
import NavDrawer from './components/NavDrawer'
import { SidebarProvider } from './contexts/SidebarContext'
import Navbar from './components/Navbar'
import GridBackground from './components/GridBackground'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Certifications from './sections/Certifications'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import ScrollProgress from './components/ScrollProgress'

function SectionMotion({ children, className = '' }){
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  )
}

export default function App(){
  return (
    <SidebarProvider>
      <div className="min-h-screen relative bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
        <ScrollProgress />
        <GridBackground />
        <NavDrawer />
        <Navbar />
        <main className="pt-24 px-4 md:px-margin-desktop space-y-32 pb-24 relative z-10 max-w-[1440px] mx-auto">
          <SectionMotion>
            <Hero />
          </SectionMotion>
          <SectionMotion>
            <About />
          </SectionMotion>
          <SectionMotion>
            <Skills />
          </SectionMotion>
          <SectionMotion>
            <Projects />
          </SectionMotion>
          <SectionMotion>
            <Experience />
          </SectionMotion>
          <SectionMotion>
            <Education />
          </SectionMotion>
          <SectionMotion>
            <Certifications />
          </SectionMotion>
          <SectionMotion>
            <Achievements />
          </SectionMotion>
          <SectionMotion>
            <Contact />
          </SectionMotion>
        </main>
        <Footer />
      </div>
    </SidebarProvider>
  )
}
