import React, { useLayoutEffect, useRef } from 'react'
import { routeEnter } from '../utils/animations.js'
import { animEnabled, animSettings } from '../utils/animConfig.js'

export default function PageContainer({ children }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (!animEnabled.pageTransitions) return
    routeEnter(ref.current, {
      duration: animSettings.routeEnterDuration,
      ease: animSettings.ease
    })
  }, [])

  return (
    <section id="page-root" ref={ref} className="page-container">
      {children}
    </section>
  )
}

