import React from 'react'
import { useNavigate } from 'react-router-dom'
import { routeLeave } from '../utils/animations.js'
import { animEnabled, animSettings } from '../utils/animConfig.js'

export default function AnimatedLink({ to, exact, children }) {
  const navigate = useNavigate()

  const onClick = (e) => {
    e.preventDefault()
    const target = to
    if (!animEnabled.pageTransitions) {
      navigate(target)
      return
    }
    routeLeave('#page-root', {
      duration: animSettings.routeLeaveDuration,
      ease: animSettings.ease
    }, () => {
      navigate(target)
    })
  }

  return (
    <a href={to} onClick={onClick} className="animated-link">
      {children}
    </a>
  )
}

