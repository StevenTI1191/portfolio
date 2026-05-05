import { useEffect, useState } from 'react'
import { INFO } from './data'

const PHRASES = [
  'I build digital experiences',
  'I secure server infrastructure',
  'I develop with Python & React',
  'I explore cloud & DevOps',
  'I solve complex problems',
]

function useTyping() {
  const [text, setText]   = useState('')
  const [pi,   setPi]     = useState(0)
  const [ci,   setCi]     = useState(0)
  const [del,  setDel]    = useState(false)
  const [wait, setWait]   = useState(false)

  useEffect(() => {
    if (wait) return
    const phrase = PHRASES[pi]
    const delay = del ? 36 : ci === phrase.length ? 1200 : 72

    const t = setTimeout(() => {
      if (ci === phrase.length && !del) { setDel(true); return }
      if (!del) {
        setText(phrase.slice(0, ci + 1))
        setCi(c => c + 1)
      } else {
        const next = phrase.slice(0, ci - 1)
        setText(next)
        if (ci - 1 <= 0) {
          setDel(false)
          setWait(true)
          setPi(p => (p + 1) % PHRASES.length)
          setCi(0)
          setTimeout(() => setWait(false), 350)
          return
        }
        setCi(c => c - 1)
      }
    }, delay)
    return () => clearTimeout(t)
  }, [pi, ci, del, wait])

  return text
}

export default function Home() {
  const typed = useTyping()
  const [hovered, setHovered] = useState(null)

  return (
    <div id="home" style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg,#eef7ff 0%,#f8fffd 45%,#f3f0ff 100%)',
      position: 'relative', zIndex: 1, overflow: 'hidden',
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: -80, right: -80, width: 420, height: 420,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(2,114,201,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: 60, left: -100, width: 360, height: 360,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 40px',
        minHeight: '100vh', paddingTop: 100,
        display: 'flex', alignItems: 'center', gap: 60, flexWrap: 'wrap',
      }}>
        {/* ── LEFT ── */}
        <div style={{ flex: 1, minWidth: 280 }}>
          {/* Eyebrow */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            fontFamily: "'DM Mono', monospace", fontSize: 11,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            marginBottom: 16, fontWeight: 500, color: 'var(--blue-600)',
            background: 'var(--blue-50)', border: '1px solid var(--blue-100)',
            borderRadius: 100, padding: '5px 14px',
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: 'var(--blue-600)',
              animation: 'pulseGreen 2s infinite',
            }} />
            // welcome to my portfolio
          </div>

          {/* Name */}
          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(42px, 6vw, 80px)',
            fontWeight: 800, lineHeight: 1.0, marginBottom: 14,
            color: 'var(--blue-900)',
            letterSpacing: '-0.02em',
          }}>
            Hi, I'm{' '}
            <span style={{ color: 'var(--blue-600)' }}>Steven</span>{' '}
            <span style={{
              color: '#0891b2',
              position: 'relative',
            }}>
              Lim
              <span style={{
                position: 'absolute', bottom: -4, left: 0, right: 0,
                height: 3, background: 'linear-gradient(90deg, #0891b2, transparent)',
                borderRadius: 2,
              }} />
            </span>
          </h1>

          {/* Typewriter */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#fff',
            border: '2px solid var(--blue-100)',
            borderRadius: 12, padding: '10px 20px',
            fontFamily: "'DM Mono', monospace", fontSize: 14,
            color: 'var(--blue-800)', marginBottom: 18,
            boxShadow: '0 4px 20px rgba(2,114,201,0.09), inset 0 1px 0 rgba(255,255,255,0.9)',
          }}>
            <span>{typed}</span>
            <span style={{ animation: 'blink 1s infinite', color: 'var(--blue-600)' }}>|</span>
          </div>

          {/* Description */}
          <p style={{
            fontSize: 15, color: '#4a6a8a', lineHeight: 1.8,
            marginBottom: 28, maxWidth: 440,
          }}>
            Technology Information student at Politeknik Caltex Riau, passionate about DevOps, cybersecurity, and building scalable digital systems. Based in Pekanbaru 🇮🇩
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            <button
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: 'var(--blue-600)', color: '#fff', border: 'none',
                borderRadius: 100, padding: '13px 30px',
                fontFamily: "'Manrope', sans-serif", fontSize: 13, fontWeight: 700,
                letterSpacing: '0.05em', textTransform: 'uppercase', cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
                boxShadow: '0 6px 24px rgba(2,114,201,0.35)',
                position: 'relative', overflow: 'hidden',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 10px 32px rgba(2,114,201,0.45)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = ''
                e.currentTarget.style.boxShadow = '0 6px 24px rgba(2,114,201,0.35)'
              }}
            >View Projects →</button>
            <button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: '#fff', color: 'var(--blue-600)',
                border: '2px solid var(--blue-200)', borderRadius: 100,
                padding: '11px 28px', fontFamily: "'Manrope', sans-serif",
                fontSize: 13, fontWeight: 700, letterSpacing: '0.05em',
                textTransform: 'uppercase', cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--blue-50)'
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(2,114,201,0.12)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#fff'
                e.currentTarget.style.transform = ''
                e.currentTarget.style.boxShadow = ''
              }}
            >Contact Me</button>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            {INFO.stats.map(s => (
              <div
                key={s.lbl}
                onMouseEnter={() => setHovered(s.lbl)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: hovered === s.lbl ? 'var(--blue-50)' : '#fff',
                  border: `2px solid ${hovered === s.lbl ? 'var(--blue-200)' : 'var(--blue-100)'}`,
                  borderRadius: 18, padding: '14px 22px', textAlign: 'center',
                  boxShadow: hovered === s.lbl
                    ? '0 8px 24px rgba(2,114,201,0.14)'
                    : '0 2px 12px rgba(2,114,201,0.07)',
                  transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
                  cursor: 'default',
                  transform: hovered === s.lbl ? 'translateY(-3px)' : 'none',
                }}>
                <div style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 800,
                  fontSize: 26, color: s.color,
                  lineHeight: 1,
                }}>{s.val}</div>
                <div style={{
                  fontFamily: "'DM Mono', monospace", fontSize: 10,
                  textTransform: 'uppercase', letterSpacing: '0.1em',
                  marginTop: 4, color: s.color, opacity: 0.7,
                }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          {/* Avatar */}
          <div style={{ position: 'relative', width: 240, height: 240 }}>
            {/* Glow */}
            <div style={{
              position: 'absolute', inset: -20, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(2,114,201,0.12) 0%, transparent 70%)',
              animation: 'glowPulse 3s ease-in-out infinite',
            }} />
            {/* Rings */}
            <div style={{
              position: 'absolute', inset: -14, borderRadius: '50%',
              border: '2px solid transparent',
              borderTopColor: '#22d3ee', borderRightColor: 'var(--blue-600)',
              animation: 'spin 8s linear infinite',
            }} />
            <div style={{
              position: 'absolute', inset: -26, borderRadius: '50%',
              border: '1px dashed var(--blue-100)',
              borderBottomColor: 'var(--teal-200)',
              animation: 'spin 14s linear infinite reverse',
            }} />
            {/* Avatar circle - shows photo if INFO.avatarSrc set, else initials */}
            <div style={{
              width: '100%', height: '100%', borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--blue-100), #e0f9ff, var(--purple-50))',
              border: '4px solid var(--blue-200)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Syne', sans-serif", fontSize: 72, fontWeight: 800,
              color: 'var(--blue-600)', position: 'relative', zIndex: 1,
              boxShadow: '0 16px 48px rgba(2,114,201,0.18)',
              overflow: 'hidden',
            }}>
              {INFO.avatarSrc ? (
                <img src={INFO.avatarSrc} alt={INFO.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              ) : 'SL'}
            </div>

            {/* Floating tech badges */}
            {[
              { label: 'React', top: -4, right: -12, bg: '#e0f2fe', tc: '#0369a1' },
              { label: 'Python', bottom: 10, right: -18, bg: '#fef9c3', tc: '#854d0e' },
              { label: 'Laravel', bottom: 10, left: -22, bg: '#fce7f3', tc: '#9d174d' },
            ].map(b => (
              <div key={b.label} style={{
                position: 'absolute',
                top: b.top, bottom: b.bottom,
                right: b.right, left: b.left,
                zIndex: 10,
                background: b.bg,
                borderRadius: 100, padding: '4px 12px',
                fontSize: 11, fontWeight: 700,
                fontFamily: "'DM Mono', monospace",
                color: b.tc,
                boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
                animation: 'floatBadge 3s ease-in-out infinite',
                animationDelay: b.right === -12 ? '0s' : b.right === -18 ? '1s' : '2s',
              }}>{b.label}</div>
            ))}
          </div>

          {/* Status pill */}
          <div style={{
            background: '#f0fdf4', border: '2px solid #86efac',
            borderRadius: 100, padding: '9px 20px',
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 13, fontWeight: 700, color: '#166534',
            boxShadow: '0 4px 16px rgba(34,197,94,0.15)',
          }}>
            <div style={{
              width: 9, height: 9, borderRadius: '50%', background: '#22c55e',
              animation: 'pulseGreen 2s infinite',
            }} />
            Available for work
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        opacity: 0.4,
      }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, letterSpacing: '0.2em', color: 'var(--blue-600)', textTransform: 'uppercase' }}>scroll</span>
        <div style={{
          width: 22, height: 36, border: '2px solid var(--blue-200)',
          borderRadius: 12, display: 'flex', justifyContent: 'center', paddingTop: 6,
        }}>
          <div style={{
            width: 4, height: 8, borderRadius: 2, background: 'var(--blue-400)',
            animation: 'scrollDot 1.8s ease-in-out infinite',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes spin        { to { transform: rotate(360deg); } }
        @keyframes blink       { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulseGreen  { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.85)} }
        @keyframes glowPulse   { 0%,100%{opacity:.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.06)} }
        @keyframes floatBadge  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
        @keyframes scrollDot   { 0%{transform:translateY(0);opacity:1} 80%{transform:translateY(12px);opacity:0} 100%{transform:translateY(0);opacity:0} }
      `}</style>
    </div>
  )
}