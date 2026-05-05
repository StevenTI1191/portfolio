import { useEffect, useState } from 'react'
import Nav from './Nav'
import Home from './Home'
import About from './About'
import Skills from './Skills'
import Certs from './Certs'
import Projects from './Projects'
import Contact from './Contact'

// ── Particle System ───────────────────────────────────────────────────────────
function Particles() {
  useEffect(() => {
    const container = document.getElementById('particles')
    if (!container) return
    const colors = ['#0272c9', '#22d3ee', '#7f77dd', '#1d9e75', '#ef9f27', '#d4537e']
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div')
      const size  = Math.random() * 6 + 2
      const color = colors[Math.floor(Math.random() * colors.length)]
      const dur   = Math.random() * 12 + 14
      const delay = Math.random() * 20
      p.style.cssText = [
        'position:absolute', 'border-radius:50%', 'pointer-events:none',
        `width:${size}px`, `height:${size}px`,
        `left:${Math.random() * 100}%`, 'bottom:-20px',
        `background:${color}`,
        `opacity:${Math.random() * 0.18 + 0.04}`,
        `animation:particleRise ${dur}s ${delay}s linear infinite`,
        'will-change:transform',
      ].join(';')
      container.appendChild(p)
    }
  }, [])
  return <div id="particles" style={{
    position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden',
  }} />
}

// ── Scroll Progress Bar ───────────────────────────────────────────────────────
function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const el   = document.documentElement
      const pct  = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      setProgress(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, zIndex: 1100,
      height: 2.5,
      width: `${progress}%`,
      background: 'linear-gradient(90deg, #0272c9, #22d3ee)',
      transition: 'width 0.1s linear',
      borderRadius: '0 2px 2px 0',
    }} />
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{
      opacity: loaded ? 1 : 0,
      transition: 'opacity 0.5s ease',
    }}>
      <style>{`
        @keyframes particleRise {
          0%   { transform: translateY(0) rotate(0deg);      opacity: 0; }
          8%   { opacity: 1; }
          92%  { opacity: 1; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }
      `}</style>

      {/* Grid background */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage: 'radial-gradient(circle, rgba(2,114,201,0.055) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      <ScrollProgress />
      <Particles />
      <Nav />

      <Home />
      <About />
      <Skills />
      <Certs />
      <Projects />
      <Contact />

      <footer style={{
        textAlign: 'center', padding: '28px 20px',
        fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#7a9abc',
        borderTop: '1px solid var(--blue-50)', position: 'relative', zIndex: 1,
        background: '#fff',
      }}>
        <div style={{ marginBottom: 10 }}>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              background: 'var(--blue-50)', border: '1px solid var(--blue-200)',
              borderRadius: 100, padding: '6px 18px',
              fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'var(--blue-600)',
              cursor: 'pointer', marginBottom: 12,
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--blue-100)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--blue-50)' }}
          >↑ back to top</button>
        </div>
        Built with React + Vite · Syne + DM Mono + Manrope · Steven Lim © 2026
      </footer>
    </div>
  )
}