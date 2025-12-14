import React, { useEffect, useRef } from 'react'
import { magnetize, hologramGlow } from '../utils/animations'
import { animEnabled, animSettings } from '../utils/animConfig'

export default function MagneticButton({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const el = ref.current!
    if (animEnabled.magneticButtons) {
      const cleanupMagnet = magnetize(el, { strength: animSettings.magnetStrength })
      const cleanupGlow = hologramGlow(el, { intensity: animSettings.glowIntensity })
      return () => { cleanupMagnet(); cleanupGlow() }
    }
  }, [])
  return <button ref={ref} className="magnetic-btn" onClick={onClick} data-cursor><span className="magnetic-btn-inner">{children}</span></button>
}

