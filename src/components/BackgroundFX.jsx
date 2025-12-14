import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { animSettings } from '../utils/animConfig.js'

export default function BackgroundFX() {
  const sweepRef = useRef(null)

  useEffect(() => {
    const el = sweepRef.current
    const tl = gsap.timeline({ repeat: -1 })
    tl.fromTo(el, {
      xPercent: -100,
      opacity: 0.0
    }, {
      xPercent: 100,
      opacity: animSettings.sweepOpacity,
      duration: animSettings.sweepDuration,
      ease: 'power2.inOut'
    }).to(el, { opacity: 0, duration: 0.4 })
    return () => tl.kill()
  }, [])

  return (
    <>
      <div className="bg-gradient" />
      <div className="bg-grid" />
      <div className="bg-noise" />
      <div ref={sweepRef} className="bg-sweep" />
    </>
  )
}

