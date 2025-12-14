import React, { useEffect, useRef } from 'react'
import { tilt3D } from '../utils/animations'
import { animEnabled, animSettings } from '../utils/animConfig'

export default function Card({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!animEnabled.cardTilt) return
    const cleanup = tilt3D(ref.current!, { maxTilt: animSettings.cardTiltMax, scale: animSettings.cardTiltScale })
    return cleanup
  }, [])
  return <div ref={ref} className="card" data-cursor>{children}</div>
}

