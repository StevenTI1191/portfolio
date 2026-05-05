import { Reveal } from './useReveal'
import { INFO } from './data'

export default function About() {
  return (
    <div id="about" style={{ background: '#fff', position: 'relative', zIndex: 1 }}>
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '100px 40px 80px' }}>
        <Reveal>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 10, fontWeight: 500, color: 'var(--teal-600)' }}>
            // introduction
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(32px,5vw,56px)', fontWeight: 800, lineHeight: 1.0, marginBottom: 6, color: 'var(--blue-900)' }}>
            Overview
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{ height: 3, width: 48, borderRadius: 2, marginBottom: 32, background: 'var(--teal-200)' }} />
        </Reveal>

        {/* EDUCATION + EXPERIENCE badges */}
        <Reveal delay={0.15} style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <div style={{
              background: 'var(--blue-50)', border: '2px solid var(--blue-200)',
              borderRadius: 14, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ fontSize: 20 }}>🎓</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 13, color: 'var(--blue-900)' }}>{INFO.education.school}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: 'var(--blue-400)' }}>{INFO.education.degree}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'var(--blue-400)' }}>{INFO.education.year}</div>
              </div>
            </div>
            {INFO.experience.map(ex => (
              <div key={ex.role} style={{
                background: 'var(--amber-50)', border: '2px solid var(--amber-200)',
                borderRadius: 14, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <span style={{ fontSize: 20 }}>💼</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 13, color: 'var(--amber-900)' }}>{ex.role}</div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: 'var(--amber-600)' }}>{ex.company} · {ex.type}</div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'var(--amber-600)' }}>{ex.period}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* FOCUS AREAS */}
        <Reveal delay={0.18} style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#7a9abc', marginRight: 4 }}>Focus:</span>
            {[
              { label: '🤖 AI / Machine Learning', bg: 'var(--purple-50)', bc: 'var(--purple-200)', tc: 'var(--purple-800)' },
              { label: '🌐 Web Development', bg: 'var(--blue-50)', bc: 'var(--blue-200)', tc: 'var(--blue-800)' },
              { label: '📊 Data Engineering', bg: 'var(--teal-50)', bc: 'var(--teal-200)', tc: 'var(--teal-600)' },
              { label: '🔍 Data Analytics', bg: 'var(--amber-50)', bc: 'var(--amber-200)', tc: 'var(--amber-600)' },
            ].map(f => (
              <span key={f.label} style={{
                display: 'inline-flex', alignItems: 'center',
                borderRadius: 100, padding: '6px 16px',
                fontSize: 12, fontWeight: 700,
                border: `2px solid ${f.bc}`, background: f.bg, color: f.tc,
              }}>{f.label}</span>
            ))}
          </div>
        </Reveal>

        {/* FIX: Responsive grid - stacks on mobile */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          <Reveal delay={0.2}>
            <div style={{
              borderRadius: 24, padding: 32, border: '2px solid var(--teal-100)',
              background: '#f0fdf8', transition: 'transform 0.25s, box-shadow 0.25s',
            }}>
              {INFO.about.split('\n\n').map((p, i) => (
                <p key={i} style={{ fontSize: 14, lineHeight: 1.9, color: '#084a35', marginBottom: i === 0 ? 16 : 0 }}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div style={{
              borderRadius: 24, padding: 32, border: '2px solid var(--blue-200)',
              background: 'var(--blue-50)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <span style={{ fontSize: 22 }}>⚡</span>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: 'var(--blue-900)' }}>TL;DR</h3>
              </div>
              {INFO.tldr.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 12,
                  padding: '11px 0', borderBottom: i < INFO.tldr.length - 1 ? '1px dashed var(--blue-100)' : 'none',
                  fontSize: 14,
                }}>
                  <div style={{ width: 9, height: 9, borderRadius: '50%', background: item.color, marginTop: 5, flexShrink: 0 }} />
                  <span style={{ color: 'var(--blue-800)' }}>{item.text}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}