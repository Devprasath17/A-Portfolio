import React, {useEffect, useState} from 'react'

export default function ScrollProgress(){
  const [progress, setProgress] = useState(0)

  useEffect(()=>{
    const onScroll = () => {
      const scrolled = window.scrollY
      const height = document.documentElement.scrollHeight - window.innerHeight
      const pct = height > 0 ? (scrolled / height) * 100 : 0
      setProgress(pct)
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-[45] bg-transparent pointer-events-none">
      <div className="h-1 bg-gradient-to-r from-[#00D9FF] to-[#2563EB]" style={{width: `${progress}%`}} />
    </div>
  )
}
