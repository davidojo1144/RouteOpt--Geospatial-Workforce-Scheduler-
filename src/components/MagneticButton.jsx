import React, { useRef, useEffect } from 'react'
import { magnetize, hologramGlow } from '../utils/animations.js'
import { animEnabled, animSettings } from '../utils/animConfig.js'

export default function MagneticButton({ children, onClick }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (animEnabled.magneticButtons) {
      const cleanupMagnet = magnetize(el, {
        strength: animSettings.magnetStrength
      })
      const cleanupGlow = hologramGlow(el, {
        intensity: animSettings.glowIntensity
      })
      return () => {
        cleanupMagnet()
        cleanupGlow()
      }
    }
  }, [])

  return (
    <button
      ref={ref}
      className="magnetic-btn"
      onClick={onClick}
      data-cursor
    >
      <span className="magnetic-btn-inner">{children}</span>
    </button>
  )
}

