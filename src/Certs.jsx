import { Reveal } from './useReveal'
import { CERTS, LOGOS } from './data'

export default function Certs() {
  return (
    <div id="certs" style={{ background: '#fff', position: 'relative', zIndex: 1 }}>
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '100px 40px 80px' }}>
        <Reveal>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 10, fontWeight: 500, color: 'var(--amber-600)' }}>
            // my learning journey
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(32px,5vw,56px)', fontWeight: 800, lineHeight: 1.0, marginBottom: 6, color: 'var(--blue-900)' }}>
            Certifications
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{ height: 3, width: 48, borderRadius: 2, marginBottom: 8, background: 'var(--amber-200)' }} />
        </Reveal>
        <Reveal delay={0.25} style={{ marginBottom: 32 }}>
          <p style={{ fontSize: 13, fontFamily: "'DM Mono', monospace", color: 'var(--amber-600)' }}>
            14+ certifications · showing highlights
          </p>
        </Reveal>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 16
        }}>
          {CERTS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <div
                style={{
                  borderRadius: 22,
                  padding: 24,
                  textAlign: 'center',
                  border: `2px solid ${c.bc}`,
                  background: c.bg,
                  transition: 'transform 0.25s, box-shadow 0.25s',
                  cursor: 'default',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.boxShadow = '0 14px 36px rgba(0,0,0,0.1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = ''
                  e.currentTarget.style.boxShadow = ''
                }}
              >
                {/* Logo / Icon */}
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 14px',
                  background: c.ibg,
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: `1px solid ${c.bc}`,
                  padding: 6,
                }}>
                  {c.logoKey && LOGOS[c.logoKey] ? (
                    <img
                      src={LOGOS[c.logoKey]}
                      alt={c.org}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                      }}
                    />
                  ) : (
                    <span style={{ fontSize: 24 }}>{c.icon || '🏅'}</span>
                  )}
                </div>

                {/* Cert Name */}
                <div style={{
                  fontWeight: 800,
                  fontSize: 13,
                  marginBottom: 4,
                  lineHeight: 1.35,
                  color: c.tc,
                  flex: 1,
                }}>
                  {c.name}
                </div>

                {/* Org */}
                <div style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 11,
                  marginBottom: 4,
                  color: c.orgc,
                  fontWeight: 600,
                }}>
                  {c.org}
                </div>

                {/* Issued & Expires */}
                {c.issued && (
                  <div style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 10,
                    marginBottom: 6,
                    color: c.orgc,
                    opacity: 0.7,
                  }}>
                    {c.issued}{c.expires ? ` → ${c.expires}` : ''}
                  </div>
                )}

                {/* Credential ID */}
                {c.credId && (
                  <div style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 9,
                    marginBottom: 6,
                    color: c.orgc,
                    opacity: 0.5,
                  }}>
                    ID: {c.credId}
                  </div>
                )}

                {/* Skills */}
                {c.skills && (
                  <div style={{
                    fontSize: 10,
                    marginBottom: 8,
                    color: c.orgc,
                    opacity: 0.75,
                    lineHeight: 1.5,
                  }}>
                    {c.skills}
                  </div>
                )}

                {/* Level Badge */}
                <span style={{
                  display: 'inline-block',
                  borderRadius: 100,
                  padding: '4px 14px',
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: "'DM Mono', monospace",
                  border: `1px solid ${c.bc}`,
                  background: c.bg,
                  color: c.tc,
                  marginTop: 8,
                }}>
                  {c.level}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}