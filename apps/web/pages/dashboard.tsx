import React, { useEffect, useRef } from 'react'
import RevealOnScroll from '../src/components/RevealOnScroll'
import Card from '../src/components/Card'
import { io } from 'socket.io-client'
import { routeEnter } from '../src/utils/animations'

export default function Dashboard() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { routeEnter(ref.current!) }, [])
  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:4000', { transports: ['websocket'] })
    socket.on('ops-update', (payload) => {
      console.log('ops-update', payload)
    })
    return () => socket.disconnect()
  }, [])
  return (
    <section id="page-root" ref={ref} className="page-container">
      <section className="section">
        <h2 data-cursor>Live Ops Dashboard</h2>
        <p data-cursor>Assignments, routes, and delays in real time</p>
      </section>
      <section className="grid">
        <RevealOnScroll>
          <Card><h3>Active Crews</h3><p>12 crews • 48 jobs • 4 alerts</p></Card>
          <Card><h3>Route Costs</h3><p>Fuel • Time • SLA penalties</p></Card>
          <Card><h3>Backlog</h3><p>Next 2 hours • 10 jobs</p></Card>
          <Card><h3>What‑if</h3><p>Simulation and backtesting tools</p></Card>
        </RevealOnScroll>
      </section>
    </section>
  )
}

