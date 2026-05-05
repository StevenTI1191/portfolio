import { Reveal } from './useReveal'
import { INFO } from './data'

export default function Contact() {
  const cards = [
    { icon: '✉️', label: 'Email',    val: INFO.email,           href: `mailto:${INFO.email}`,
      bg: '#f0f6ff', bc: 'var(--blue-200)', ibg: '#dbeafe', tc: 'var(--blue-900)', vc: 'var(--blue-600)' },
    ...(INFO.phone ? [{
      icon: '📱', label: 'Phone', val: INFO.phone, href: `tel:${INFO.phone}`,
      bg: '#e8f2ff', bc: 'var(--blue-300)', ibg: '#bfdbfe', tc: 'var(--blue-900)', vc: 'var(--blue-700)',
    }] : []),
    { icon: '📍', label: 'Location', val: 'Pekanbaru, Riau 🇮🇩',
      bg: '#f0fdfa', bc: '#99f6e4', ibg: '#ccfbf1', tc: 'var(--blue-900)', vc: 'var(--teal-600)' },
    { icon: '🟢', label: 'Status',   val: INFO.availability,
      bg: '#f0f6ff', bc: '#86efac', ibg: '#dcfce7', tc: '#166534', vc: '#16a34a' },
  ]

  const links = [
    { icon: '🐙', label: 'GitHub',     sub: INFO.github?.replace('https://', '') || 'github.com/stevenlim', href: INFO.github || 'https://github.com/',
      bg: '#fff', bc: 'var(--blue-200)', ibg: '#f0f6ff', tc: 'var(--blue-900)', hc: '#f0f6ff' },
    { icon: '💼', label: 'LinkedIn',   sub: 'linkedin.com/in/steven-lim-22b6ba2b2',       href: INFO.linkedin,
      bg: '#fff', bc: 'var(--blue-300)', ibg: '#e8f2ff', tc: 'var(--blue-900)', hc: '#e8f2ff' },
    { icon: '✉️', label: 'Send Email', sub: INFO.email,                                   href: `mailto:${INFO.email}`,
      bg: '#fff', bc: 'var(--blue-200)', ibg: '#dbeafe', tc: 'var(--blue-900)', hc: '#dbeafe' },
  ]

  return (
    <div id="contact" style={{ background: '#fff', position: 'relative', zIndex: 1 }}>
      <section style={{ maxWidth: 1300, margin: '0 auto', padding: '80px clamp(20px,4vw,60px) 80px' }}>

        <Reveal>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 10, fontWeight: 500, color: 'var(--blue-600)' }}>
            // get in touch
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(36px,6vw,64px)', fontWeight: 800, lineHeight: 1.0, marginBottom: 6, color: 'var(--blue-900)' }}>
            Contact
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{ height: 3, width: 48, borderRadius: 2, marginBottom: 40, background: 'var(--blue-600)' }} />
        </Reveal>

        <Reveal delay={0.1}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 16 }}>
            {cards.map((c) => (
              <div key={c.label} onClick={() => c.href && window.open(c.href)}
                style={{
                  borderRadius: 20, padding: '28px 24px',
                  border: `2px solid ${c.bc}`, background: c.bg,
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16,
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: c.href ? 'pointer' : 'default', minHeight: 160,
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 24px rgba(2,114,201,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, background: c.ibg, flexShrink: 0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 11, fontFamily: "'DM Mono', monospace", textTransform: 'uppercase', letterSpacing: '0.12em', color: c.tc, opacity: 0.55, marginBottom: 6 }}>{c.label}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: c.vc, lineHeight: 1.45, wordBreak: 'break-all', overflowWrap: 'anywhere' }}>{c.val}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div style={{ borderRadius: 24, padding: '28px 28px 24px', border: '2px solid var(--blue-100)', background: '#f8faff', boxSizing: 'border-box' }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10, color: 'var(--blue-900)' }}>
              🔗 Connect with me
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: 16, borderRadius: 16, padding: '16px 20px', border: `2px solid ${l.bc}`, background: l.bg, textDecoration: 'none', transition: 'transform 0.2s, box-shadow 0.2s, background 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(6px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(2,114,201,0.08)'; e.currentTarget.style.background = l.hc }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; e.currentTarget.style.background = l.bg }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, background: l.ibg }}>{l.icon}</div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 15, color: l.tc, marginBottom: 3, fontFamily: "'Syne', sans-serif" }}>{l.label}</div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: 'var(--blue-400)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.sub}</div>
                  </div>
                  <span style={{ color: 'var(--blue-300)', fontSize: 20, flexShrink: 0 }}>↗</span>
                </a>
              ))}
            </div>
            <p style={{ marginTop: 16, fontFamily: "'DM Mono', monospace", fontSize: 11, color: 'var(--blue-300)', textAlign: 'center', lineHeight: 1.6 }}>
              Open to internships, freelance & collaboration 🚀
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  )
}