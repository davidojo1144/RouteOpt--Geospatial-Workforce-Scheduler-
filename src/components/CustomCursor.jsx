import React, { useEffect, useRef } from 'react'
import { animEnabled, animSettings } from '../utils/animConfig.js'
import { gsap } from 'gsap'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const rafRef = useRef(0)
  const pos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const target = useRef({ x: pos.current.x, y: pos.current.y })

  useEffect(() => {
    const el = cursorRef.current
    const move = (e) => {
      target.current.x = e.clientX
      target.current.y = e.clientY
    }
    window.addEventListener('mousemove', move, { passive: true })

    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * animSettings.cursorLerp
      pos.current.y += (target.current.y - pos.current.y) * animSettings.cursorLerp
      gsap.set(el, {
        x: pos.current.x,
        y: pos.current.y
      })
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    const onEnter = () => {
      if (!animEnabled.cursorReactive) return
      gsap.to(el, {
        scale: animSettings.cursorHoverScale,
        filter: 'blur(2px)',
        duration: 0.25,
        ease: 'power3.out'
      })
    }
    const onLeave = () => {
      gsap.to(el, {
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.25,
        ease: 'power3.out'
      })
    }
    document.querySelectorAll('[data-cursor]').forEach((node) => {
      node.addEventListener('mouseenter', onEnter)
      node.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(rafRef.current)
      document.querySelectorAll('[data-cursor]').forEach((node) => {
        node.removeEventListener('mouseenter', onEnter)
        node.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  if (!animEnabled.cursor) return null
  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      aria-hidden
    />
  )
}

