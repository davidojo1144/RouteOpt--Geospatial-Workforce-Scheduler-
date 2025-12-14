import React, { useEffect, useRef } from 'react'
import { staggerReveal } from '../utils/animations'
import { animEnabled, animSettings } from '../utils/animConfig'

export default function RevealOnScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!animEnabled.scrollReveal) return
    const nodes = Array.from(ref.current!.querySelectorAll('.reveal-item')) as HTMLElement[]
    const cleanup = staggerReveal(nodes, { duration: animSettings.revealDuration, ease: animSettings.ease, stagger: animSettings.revealStagger })
    return cleanup
  }, [])
  return <div ref={ref} className="reveal-container">{React.Children.map(children, (child) => <div className="reveal-item" data-cursor>{child}</div>)}</div>
}

