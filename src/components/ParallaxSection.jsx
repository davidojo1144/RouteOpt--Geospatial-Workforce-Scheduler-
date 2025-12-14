import React, { useEffect, useRef } from 'react'
import { parallax } from '../utils/animations.js'
import { animEnabled, animSettings } from '../utils/animConfig.js'

export default function ParallaxSection() {
  const ref = useRef(null)

  useEffect(() => {
    if (!animEnabled.parallax) return
    const cleanup = parallax(ref.current, {
      depth1: animSettings.parallaxDepth1,
      depth2: animSettings.parallaxDepth2
    })
    return cleanup
  }, [])

  return (
    <section ref={ref} className="parallax">
      <div className="parallax-layer layer-back" />
      <div className="parallax-layer layer-mid" />
      <div className="parallax-layer layer-front" />
    </section>
  )
}

