import type { AppProps } from 'next/app'
import '../src/styles/global.css'
import BackgroundFX from '../src/components/BackgroundFX'
import CustomCursor from '../src/components/CustomCursor'

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div id="app-root">
      <BackgroundFX />
      <CustomCursor />
      <header className="app-header">
        <div className="brand">RouteOpt</div>
        <nav className="nav">
          <a href="/" className="active">Home</a>
          <a href="/dashboard">Dashboard</a>
        </nav>
      </header>
      <main className="page-shell">
        <Component {...pageProps} />
      </main>
      <footer className="app-footer"><span>Geospatial Workforce Scheduler • OR-Tools • PostGIS</span></footer>
    </div>
  )
}

