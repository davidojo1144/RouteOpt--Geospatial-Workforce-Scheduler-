import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animSettings } from './animConfig.js'

gsap.registerPlugin(ScrollTrigger)

export function routeEnter(el, { duration = 0.6, ease = 'power3.out' } = {}) {
  gsap.fromTo(el, {
    opacity: 0,
    scale: 0.98,
    filter: 'blur(6px)'
  }, {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    duration,
    ease
  })
}

export function routeLeave(selectorOrEl, { duration = 0.4, ease = 'power2.in' } = {}, onComplete) {
  const el = typeof selectorOrEl === 'string' ? document.querySelector(selectorOrEl) : selectorOrEl
  if (!el) {
    onComplete && onComplete()
    return
  }
  gsap.to(el, {
    opacity: 0,
    scale: 0.98,
    filter: 'blur(6px)',
    duration,
    ease,
    onComplete
  })
}

export function staggerReveal(nodes, { duration = 0.6, ease = 'power3.out', stagger = 0.08 } = {}) {
  nodes.forEach(node => gsap.set(node, { y: 20, opacity: 0 }))
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: nodes[0]?.parentElement,
      start: 'top 85%',
      end: 'bottom 15%',
      toggleActions: 'play none none reverse'
    }
  })
  tl.to(nodes, {
    y: 0,
    opacity: 1,
    duration,
    ease,
    stagger
  })
  return () => {
    tl.kill()
    ScrollTrigger.getAll().forEach(st => {
      if (st.vars?.trigger === nodes[0]?.parentElement) st.kill()
    })
  }
}

export function parallax(sectionEl, { depth1 = 30, depth2 = 60 } = {}) {
  const back = sectionEl.querySelector('.layer-back')
  const mid = sectionEl.querySelector('.layer-mid')
  const front = sectionEl.querySelector('.layer-front')
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  })
  tl.to(back, { yPercent: -depth1, ease: 'none' }, 0)
    .to(mid, { yPercent: -depth2, ease: 'none' }, 0)
    .to(front, { yPercent: -depth2 * 1.2, ease: 'none' }, 0)
  return () => tl.kill()
}

export function hologramGlow(el, { intensity = 0.6 } = {}) {
  gsap.set(el, {
    boxShadow: `0 0 0px rgba(0,209,255,0)`,
    filter: 'brightness(1)'
  })
  const enter = () => gsap.to(el, {
    boxShadow: `0 0 ${intensity * 20}px rgba(0,209,255,${intensity})`,
    filter: 'brightness(1.08)',
    duration: 0.3,
    ease: 'power2.out'
  })
  const leave = () => gsap.to(el, {
    boxShadow: `0 0 0px rgba(0,209,255,0)`,
    filter: 'brightness(1)',
    duration: 0.35,
    ease: 'power2.out'
  })
  el.addEventListener('mouseenter', enter)
  el.addEventListener('mouseleave', leave)
  return () => {
    el.removeEventListener('mouseenter', enter)
    el.removeEventListener('mouseleave', leave)
  }
}

export function magnetize(el, { strength = 0.25 } = {}) {
  const inner = el.querySelector('.magnetic-btn-inner')
  const rect = () => el.getBoundingClientRect()
  const onMove = (e) => {
    const r = rect()
    const x = (e.clientX - (r.left + r.width / 2)) / r.width
    const y = (e.clientY - (r.top + r.height / 2)) / r.height
    gsap.to(inner, {
      x: x * r.width * strength,
      y: y * r.height * strength,
      duration: 0.3,
      ease: 'power3.out'
    })
  }
  const onLeave = () => gsap.to(inner, { x: 0, y: 0, duration: 0.4, ease: 'power3.out' })
  el.addEventListener('mousemove', onMove)
  el.addEventListener('mouseleave', onLeave)
  return () => {
    el.removeEventListener('mousemove', onMove)
    el.removeEventListener('mouseleave', onLeave)
  }
}

export function tilt3D(el, { maxTilt = 8, scale = 1.02 } = {}) {
  const onMove = (e) => {
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    const rx = (py - 0.5) * -maxTilt
    const ry = (px - 0.5) * maxTilt
    gsap.to(el, {
      rotateX: rx,
      rotateY: ry,
      scale,
      duration: 0.2,
      transformPerspective: 600,
      transformOrigin: 'center',
      ease: 'power2.out'
    })
  }
  const onLeave = () => gsap.to(el, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.3 })
  el.addEventListener('mousemove', onMove)
  el.addEventListener('mouseleave', onLeave)
  return () => {
    el.removeEventListener('mousemove', onMove)
    el.removeEventListener('mouseleave', onLeave)
  }
}

