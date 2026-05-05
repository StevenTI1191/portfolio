import { useState, useEffect } from 'react'
import { Reveal } from './useReveal'
import { PROJECTS } from './data'

// ── Lightbox Component ────────────────────────────────────────────────────────
function Lightbox({ src, alt, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.85)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
        backdropFilter: 'blur(8px)',
        animation: 'lbFadeIn 0.2s ease',
        cursor: 'zoom-out',
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute', top: 20, right: 24,
          background: 'rgba(255,255,255,0.15)',
          border: '1px solid rgba(255,255,255,0.3)',
          borderRadius: '50%', width: 40, height: 40,
          color: '#fff', fontSize: 20, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background 0.2s',
          lineHeight: 1,
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.28)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
      >✕</button>

      {/* Image — selalu contain di lightbox supaya tidak pernah terpotong */}
      <img
        src={src}
        alt={alt}
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: '90vw',
          maxHeight: '88vh',
          objectFit: 'contain',
          borderRadius: 16,
          boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
          animation: 'lbScaleIn 0.22s ease',
          cursor: 'default',
        }}
      />

      {/* Hint */}
      <p style={{
        position: 'absolute', bottom: 18,
        left: '50%', transform: 'translateX(-50%)',
        color: 'rgba(255,255,255,0.45)',
        fontFamily: "'DM Mono', monospace",
        fontSize: 11, letterSpacing: '0.1em',
        whiteSpace: 'nowrap',
      }}>ESC atau klik luar untuk tutup</p>

      <style>{`
        @keyframes lbFadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes lbScaleIn { from { transform: scale(0.88); opacity: 0 } to { transform: scale(1); opacity: 1 } }
      `}</style>
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function Projects() {
  const [lightbox, setLightbox] = useState(null) // { src, alt }

  return (
    <div id="projects" style={{ background: '#f8faff', position: 'relative', zIndex: 1 }}>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}

      <section style={{ maxWidth: 1300, margin: '0 auto', padding: '80px clamp(20px,4vw,60px) 80px' }}>
        <Reveal>
          <p style={{
            fontFamily: "'DM Mono', monospace", fontSize: 11,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: 10, fontWeight: 500, color: 'var(--pink-600)',
          }}>
            // featured projects
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(36px,6vw,64px)',
            fontWeight: 800, lineHeight: 1.0,
            marginBottom: 6, color: 'var(--blue-900)',
          }}>
            My Work
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{ height: 3, width: 48, borderRadius: 2, marginBottom: 32, background: 'var(--pink-200)' }} />
        </Reveal>
        <Reveal delay={0.25} style={{ marginBottom: 32 }}>
          <p style={{ fontSize: 14, color: '#4a6a8a', maxWidth: 600, lineHeight: 1.75 }}>
            Projects that showcase my skills through real-world examples — from automation workflows to full-stack web apps and GIS platforms.
          </p>
        </Reveal>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
          gap: 20,
        }}>
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                style={{
                  borderRadius: 22, overflow: 'hidden',
                  border: `2px solid ${p.bc}`,
                  transition: 'transform 0.25s, box-shadow 0.25s',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-8px)'
                  e.currentTarget.style.boxShadow = '0 20px 48px rgba(0,0,0,0.12)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = ''
                  e.currentTarget.style.boxShadow = ''
                }}
              >
                {/* ── TOP ── */}
                <div style={{
                  height: 200,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 40, position: 'relative',
                  background: p.topBg, overflow: 'hidden',
                }}>
                  {p.img ? (
                    <>
                      {/* Gambar:
                          - portrait: true  → contain (tidak crop, phone mockup)
                          - portrait: false → cover  (landscape, fill penuh)
                      */}
                      <img
                        src={p.img}
                        alt={p.name}
                        style={{
                          position: 'absolute', inset: 0,
                          width: '100%', height: '100%',
                          objectFit: p.portrait ? 'contain' : 'cover',
                          objectPosition: 'center',
                          transition: 'transform 0.3s ease',
                          pointerEvents: 'none',
                        }}
                      />

                      {/* Overlay gelap tipis */}
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: p.portrait
                          ? 'rgba(0,0,0,0.05)'   // portrait → overlay lebih tipis
                          : 'rgba(0,0,0,0.18)',  // landscape → sedikit lebih gelap
                        pointerEvents: 'none',
                        zIndex: 1,
                      }} />

                      {/* Hover: zoom hint + clickable */}
                      <div
                        onClick={() => setLightbox({ src: p.img, alt: p.name })}
                        style={{
                          position: 'absolute', inset: 0, zIndex: 2,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          opacity: 0, transition: 'opacity 0.25s',
                          background: 'rgba(0,0,0,0.35)',
                          cursor: 'zoom-in',
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '0'}
                      >
                        <span style={{
                          background: 'rgba(255,255,255,0.92)',
                          borderRadius: 100, padding: '6px 16px',
                          fontSize: 11, fontWeight: 700,
                          fontFamily: "'DM Mono', monospace",
                          color: '#1e3a5f',
                          display: 'flex', alignItems: 'center', gap: 6,
                          boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
                        }}>
                          🔍 Lihat Gambar
                        </span>
                      </div>
                    </>
                  ) : (
                    <span style={{ position: 'relative', zIndex: 1 }}>{p.emoji}</span>
                  )}

                  {/* Badge Featured */}
                  {p.featured && (
                    <div style={{
                      position: 'absolute', top: 10, left: 10, zIndex: 5,
                      background: 'var(--blue-600)', color: '#fff',
                      borderRadius: 100, padding: '4px 12px',
                      fontSize: 10, fontWeight: 700,
                    }}>⭐ Featured</div>
                  )}

                  {/* Period */}
                  {p.period && (
                    <div style={{
                      position: 'absolute', bottom: 8, left: 10, zIndex: 5,
                      background: 'rgba(255,255,255,0.88)',
                      borderRadius: 100, padding: '2px 10px',
                      fontSize: 10, fontFamily: "'DM Mono', monospace",
                      color: '#4a6a8a',
                    }}>{p.period}</div>
                  )}

                  {/* Stars & Views */}
                  <div style={{
                    position: 'absolute', top: 10, right: 10,
                    display: 'flex', gap: 5, zIndex: 5,
                  }}>
                    <span style={{
                      borderRadius: 7, padding: '3px 8px', fontSize: 10,
                      fontFamily: "'DM Mono', monospace", fontWeight: 700,
                      background: 'rgba(255,255,255,0.9)', color: '#4a6a8a',
                    }}>★ {p.stars}</span>
                    <span style={{
                      borderRadius: 7, padding: '3px 8px', fontSize: 10,
                      fontFamily: "'DM Mono', monospace", fontWeight: 700,
                      background: 'rgba(255,255,255,0.9)', color: '#4a6a8a',
                    }}>👁 {p.views}</span>
                  </div>
                </div>

                {/* ── BODY ── */}
                <div style={{ padding: 20, background: '#fff' }}>
                  <div style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800, fontSize: 16,
                    color: 'var(--blue-900)', marginBottom: 8,
                  }}>{p.name}</div>

                  <div style={{
                    fontSize: 13, lineHeight: 1.65,
                    color: '#4a6a8a', marginBottom: 14,
                  }}>{p.desc}</div>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                    {p.tags.map(t => (
                      <span key={t.label} style={{
                        borderRadius: 100, padding: '3px 11px', fontSize: 10,
                        fontWeight: 700, fontFamily: "'DM Mono', monospace",
                        border: `1px solid ${t.bc}`, background: t.bg, color: t.tc,
                      }}>{t.label}</span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div style={{ display: 'flex', gap: 8 }}>
                    {(() => {
                      const srcDisabled = !p.src || p.src === '#'
                      const demoDisabled = !p.demo || p.demo === '#'
                      return (
                        <>
                          <button
                            onClick={() => !srcDisabled && window.open(p.src, '_blank')}
                            disabled={srcDisabled}
                            title={srcDisabled ? 'Coming soon' : 'View source code'}
                            style={{
                              border: 'none', borderRadius: 100, padding: '7px 16px',
                              fontSize: 11, fontWeight: 700, cursor: srcDisabled ? 'not-allowed' : 'pointer',
                              fontFamily: "'Manrope', sans-serif",
                              background: p.srcBg, color: p.srcTc,
                              opacity: srcDisabled ? 0.38 : 1,
                              transition: 'opacity 0.2s',
                            }}
                            onMouseEnter={e => { if (!srcDisabled) e.currentTarget.style.opacity = '0.75' }}
                            onMouseLeave={e => { if (!srcDisabled) e.currentTarget.style.opacity = '1' }}
                          >{srcDisabled ? 'Source — Soon' : 'Source Code'}</button>
                          <button
                            onClick={() => !demoDisabled && window.open(p.demo, '_blank')}
                            disabled={demoDisabled}
                            title={demoDisabled ? 'Coming soon' : 'View live demo'}
                            style={{
                              border: 'none', borderRadius: 100, padding: '7px 16px',
                              fontSize: 11, fontWeight: 700, cursor: demoDisabled ? 'not-allowed' : 'pointer',
                              fontFamily: "'Manrope', sans-serif",
                              background: p.demoBg, color: p.demoTc,
                              opacity: demoDisabled ? 0.38 : 1,
                              transition: 'opacity 0.2s',
                            }}
                            onMouseEnter={e => { if (!demoDisabled) e.currentTarget.style.opacity = '0.75' }}
                            onMouseLeave={e => { if (!demoDisabled) e.currentTarget.style.opacity = '1' }}
                          >{demoDisabled ? 'Demo — Soon' : 'Live Demo'}</button>
                        </>
                      )
                    })()}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}