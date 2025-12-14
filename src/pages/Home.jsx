import React from 'react'
import PageContainer from '../components/PageContainer.jsx'
import ParallaxSection from '../components/ParallaxSection.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import MagneticButton from '../components/MagneticButton.jsx'
import Card from '../components/Card.jsx'

export default function Home() {
  return (
    <PageContainer>
      <section className="hero">
        <h1 className="hero-title" data-cursor>RouteOpt</h1>
        <p className="hero-sub" data-cursor>
          Geospatial scheduler optimizing field crews in real time
        </p>
        <div className="hero-actions">
          <MagneticButton>Start Simulation</MagneticButton>
          <MagneticButton>View Jobs</MagneticButton>
        </div>
      </section>

      <ParallaxSection />

      <section className="grid">
        <RevealOnScroll>
          <Card>
            <h3>Constraint Solving</h3>
            <p>Skills • SLAs • Time windows • Capacities</p>
          </Card>
          <Card>
            <h3>Geospatial Analytics</h3>
            <p>PostGIS • Heat maps • Vector tiles</p>
          </Card>
          <Card>
            <h3>Offline PWA</h3>
            <p>Delta sync • Conflict resolution • Push</p>
          </Card>
          <Card>
            <h3>Event‑Driven</h3>
            <p>Kafka • RBAC • ERP integrations</p>
          </Card>
        </RevealOnScroll>
      </section>
    </PageContainer>
  )
}

