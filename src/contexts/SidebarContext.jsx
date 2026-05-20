import React, { createContext, useContext, useState, useEffect } from 'react'

const SidebarContext = createContext(null)

export function SidebarProvider({ children }){
  const [isOpen, setIsOpen] = useState(false)

  useEffect(()=>{
    // lock body scroll when sidebar open
    if(isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return ()=>{ document.body.style.overflow = '' }
  },[isOpen])

  const open = ()=> setIsOpen(true)
  const close = ()=> setIsOpen(false)
  const toggle = ()=> setIsOpen(s=>!s)

  return (
    <SidebarContext.Provider value={{ isOpen, open, close, toggle }}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebar(){
  const ctx = useContext(SidebarContext)
  if(!ctx) throw new Error('useSidebar must be used within SidebarProvider')
  return ctx
}
