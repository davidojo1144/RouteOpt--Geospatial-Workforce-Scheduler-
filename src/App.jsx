import React from 'react'
import { NavLink, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AnimatedLink from './components/AnimatedLink.jsx'
import BackgroundFX from './components/BackgroundFX.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import { animEnabled } from './utils/animConfig.js'

export default function App() {
  return (
    <div id="app-root">
      {animEnabled.background && <BackgroundFX />}
      {animEnabled.cursor && <CustomCursor />}

      <header className="app-header">
        <div className="brand">RouteOpt</div>
        <nav className="nav">
          <AnimatedLink to="/" exact>
            <NavLink to="/" end>Home</NavLink>
          </AnimatedLink>
          <AnimatedLink to="/dashboard">
            <NavLink to="/dashboard">Dashboard</NavLink>
          </AnimatedLink>
        </nav>
      </header>

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <span>Geospatial Workforce Scheduler • OR-Tools • PostGIS</span>
      </footer>
    </div>
  )
}

