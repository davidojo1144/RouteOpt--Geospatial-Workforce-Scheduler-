import React, { useEffect, useRef } from 'react'
import { staggerReveal } from '../utils/animations.js'
import { animEnabled, animSettings } from '../utils/animConfig.js'

export default function RevealOnScroll({ children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!animEnabled.scrollReveal) return
    const cleanup = staggerReveal(ref.current.querySelectorAll('.reveal-item'), {
      duration: animSettings.revealDuration,
      ease: animSettings.ease,
      stagger: animSettings.revealStagger
    })
    return cleanup
  }, [])

  return (
    <div ref={ref} className="reveal-container">
      {React.Children.map(children, (child, i) => (
        <div className="reveal-item" data-cursor>
          {child}
        </div>
      ))}
    </div>
  )
}

