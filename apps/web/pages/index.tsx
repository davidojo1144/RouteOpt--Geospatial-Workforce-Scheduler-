import React, { useEffect, useRef } from 'react'
import ParallaxSection from '../src/components/ParallaxSection'
import RevealOnScroll from '../src/components/RevealOnScroll'
import MagneticButton from '../src/components/MagneticButton'
import Card from '../src/components/Card'
import { routeEnter } from '../src/utils/animations'

export default function Home() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { routeEnter(ref.current!) }, [])
  return (
    <section id="page-root" ref={ref} className="page-container">
      <section className="hero">
        <h1 className="hero-title" data-cursor>RouteOpt</h1>
        <p className="hero-sub" data-cursor>Geospatial scheduler optimizing field crews in real time</p>
        <div className="hero-actions">
          <MagneticButton>Start Simulation</MagneticButton>
          <MagneticButton>View Jobs</MagneticButton>
        </div>
      </section>
      <ParallaxSection />
      <section className="grid">
        <RevealOnScroll>
          <Card><h3>Constraint Solving</h3><p>Skills • SLAs • Time windows • Capacities</p></Card>
          <Card><h3>Geospatial Analytics</h3><p>PostGIS • Heat maps • Vector tiles</p></Card>
          <Card><h3>Offline PWA</h3><p>Delta sync • Conflict resolution • Push</p></Card>
          <Card><h3>Event‑Driven</h3><p>Kafka • RBAC • ERP integrations</p></Card>
        </RevealOnScroll>
      </section>
    </section>
  )
}

