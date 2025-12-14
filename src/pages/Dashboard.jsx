import React from 'react'
import PageContainer from '../components/PageContainer.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import Card from '../components/Card.jsx'

export default function Dashboard() {
  return (
    <PageContainer>
      <section className="section">
        <h2 data-cursor>Live Ops Dashboard</h2>
        <p data-cursor>Assignments, routes, and delays in real time</p>
      </section>
      <section className="grid">
        <RevealOnScroll>
          <Card>
            <h3>Active Crews</h3>
            <p>12 crews • 48 jobs • 4 alerts</p>
          </Card>
          <Card>
            <h3>Route Costs</h3>
            <p>Fuel • Time • SLA penalties</p>
          </Card>
          <Card>
            <h3>Backlog</h3>
            <p>Next 2 hours • 10 jobs</p>
          </Card>
          <Card>
            <h3>What‑if</h3>
            <p>Simulation and backtesting tools</p>
          </Card>
        </RevealOnScroll>
      </section>
    </PageContainer>
  )
}

