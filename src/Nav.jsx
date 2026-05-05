import { useEffect, useState } from 'react'

const SECTIONS = ['home', 'about', 'skills', 'certs', 'projects', 'contact']
const LABELS   = ['Home', 'About', 'Skills', 'Certifications', 'Projects', 'Contact']

export default function Nav() {
  const [active,    setActive]    = useState(0)
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 120
      setScrolled(window.scrollY > 40)
      let idx = 0
      SECTIONS.forEach((id, i) => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) idx = i
      })
      setActive(idx)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled
          ? 'rgba(255,255,255,0.96)'
          : 'rgba(255,255,255,0.82)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        borderBottom: `1px solid ${scrolled ? 'rgba(2,114,201,0.12)' : 'transparent'}`,
        boxShadow: scrolled ? '0 4px 28px rgba(2,114,201,0.08)' : 'none',
        padding: scrolled ? '10px clamp(20px,4vw,60px)' : '14px clamp(20px,4vw,60px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
      }}>
        {/* LOGO */}
        <div
          onClick={() => scrollTo('home')}
          style={{
            width: scrolled ? 34 : 38, height: scrolled ? 34 : 38,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #0272c9, #22d3ee)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: scrolled ? 13 : 14, color: '#fff',
            cursor: 'pointer', flexShrink: 0,
            boxShadow: '0 4px 16px rgba(2,114,201,0.38)',
            transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08) rotate(-5deg)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = '' }}
        >SL</div>

        {/* DESKTOP LINKS */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}
          className="nav-desktop">
          {SECTIONS.map((id, i) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                background: active === i ? 'var(--blue-600)' : 'transparent',
                border: active === i ? 'none' : '1px solid transparent',
                color: active === i ? '#fff' : 'var(--blue-400)',
                fontFamily: "'Manrope', sans-serif",
                fontSize: 11.5, fontWeight: 700,
                padding: '7px 15px', borderRadius: 100, cursor: 'pointer',
                letterSpacing: '0.05em', textTransform: 'uppercase',
                transition: 'all 0.22s cubic-bezier(0.4,0,0.2,1)',
                boxShadow: active === i ? '0 4px 16px rgba(2,114,201,0.32)' : 'none',
              }}
              onMouseEnter={e => {
                if (active !== i) {
                  e.currentTarget.style.background = 'var(--blue-50)'
                  e.currentTarget.style.color = 'var(--blue-600)'
                }
              }}
              onMouseLeave={e => {
                if (active !== i) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = 'var(--blue-400)'
                }
              }}
            >{LABELS[i]}</button>
          ))}
        </div>

        {/* HAMBURGER (mobile) */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          className="nav-hamburger"
          style={{
            display: 'none',
            background: 'none', border: 'none',
            cursor: 'pointer', padding: 6,
            flexDirection: 'column', gap: 5, alignItems: 'center',
          }}
          aria-label="Menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: 22, height: 2,
              background: 'var(--blue-600)', borderRadius: 2,
              transition: 'all 0.25s',
              transform: menuOpen
                ? i === 0 ? 'rotate(45deg) translate(5px,5px)'
                  : i === 2 ? 'rotate(-45deg) translate(5px,-5px)'
                  : 'scaleX(0)'
                : 'none',
            }} />
          ))}
        </button>
      </nav>

      {/* MOBILE DROPDOWN */}
      <div style={{
        position: 'fixed', top: scrolled ? 54 : 62, left: 0, right: 0,
        zIndex: 999,
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid var(--blue-50)',
        boxShadow: '0 8px 32px rgba(2,114,201,0.1)',
        display: 'flex', flexDirection: 'column', gap: 4, padding: '12px 20px',
        transform: menuOpen ? 'translateY(0)' : 'translateY(-110%)',
        opacity: menuOpen ? 1 : 0,
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        pointerEvents: menuOpen ? 'auto' : 'none',
      }}
        className="nav-mobile-menu"
      >
        {SECTIONS.map((id, i) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            style={{
              background: active === i ? 'var(--blue-50)' : 'none',
              border: 'none',
              color: active === i ? 'var(--blue-600)' : 'var(--blue-400)',
              fontFamily: "'Manrope', sans-serif",
              fontSize: 13, fontWeight: 700,
              padding: '10px 16px', borderRadius: 10,
              cursor: 'pointer', letterSpacing: '0.05em',
              textTransform: 'uppercase', textAlign: 'left',
            }}
          >{LABELS[i]}</button>
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}