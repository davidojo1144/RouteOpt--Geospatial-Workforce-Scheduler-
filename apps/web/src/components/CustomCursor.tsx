import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { animEnabled, animSettings } from '../utils/animConfig'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)
  const pos = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  useEffect(() => {
    pos.current.x = window.innerWidth / 2
    pos.current.y = window.innerHeight / 2
    target.current = { ...pos.current }
    const el = cursorRef.current!
    const move = (e: MouseEvent) => { target.current.x = e.clientX; target.current.y = e.clientY }
    window.addEventListener('mousemove', move, { passive: true })
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * animSettings.cursorLerp
      pos.current.y += (target.current.y - pos.current.y) * animSettings.cursorLerp
      gsap.set(el, { x: pos.current.x, y: pos.current.y })
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    const onEnter = () => {
      if (!animEnabled.cursorReactive) return
      gsap.to(el, { scale: animSettings.cursorHoverScale, filter: 'blur(2px)', duration: 0.25, ease: 'power3.out' })
    }
    const onLeave = () => { gsap.to(el, { scale: 1, filter: 'blur(0px)', duration: 0.25, ease: 'power3.out' }) }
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
  return <div ref={cursorRef} className="custom-cursor" aria-hidden />
}

