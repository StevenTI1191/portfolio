import { useState } from 'react'
import { Reveal } from './useReveal'
import { SKILLS } from './data'

const CAT_COLORS = {
  Frontend:         { label: 'var(--purple-800)', bg: 'var(--purple-50)',  border: 'var(--purple-200)' },
  Backend:          { label: 'var(--teal-600)',   bg: 'var(--teal-50)',    border: 'var(--teal-200)'   },
  'Mobile Dev':     { label: '#3DDC84',           bg: '#f0fdf4',           border: '#86efac'           },
  'Cloud & DevOps': { label: 'var(--blue-800)',   bg: 'var(--blue-50)',    border: 'var(--blue-200)'   },
  'ML & Data':      { label: 'var(--amber-600)',  bg: 'var(--amber-50)',   border: 'var(--amber-200)'  },
  Tools:            { label: '#444441',           bg: '#f4f3f1',           border: '#d3d1c7'           },
}

const LOGO_MAP = {
  'HTML5':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  'CSS3':           'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  'JavaScript':     'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'Tailwind':       'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'React':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Python':         'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'MySQL':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  'Node.js':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'FastAPI':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
  'Laravel':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  'Java':           'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  'phpMyAdmin':     'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/phpmyadmin.svg',
  'Kotlin':         'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg',
  'Android Studio': 'https://developer.android.com/static/studio/images/new-studio-logo-1_1920.png',
  'Firebase':       'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg',
  'Docker':         'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  'Linux':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
  'Nginx':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg',
  'MikroTik':       'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/mikrotik.svg',
  'Cisco':          'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/cisco.svg',
  'Cloudflare':     'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/cloudflare.svg',
  'Jupyter':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg',
  'Google Colab':   'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecolab/googlecolab-original.svg',
  'Pandas':         'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',
  'Git':            'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'VS Code':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
  'GitHub':         'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  'Figma':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
}

const SI_FILTER = {
  'MikroTik':   'brightness(0) saturate(100%) invert(10%) sepia(99%) saturate(7400%) hue-rotate(0deg) brightness(95%)',
  'Cisco':      'brightness(0) saturate(100%) invert(44%) sepia(99%) saturate(400%) hue-rotate(170deg) brightness(95%)',
  'Cloudflare': 'brightness(0) saturate(100%) invert(57%) sepia(85%) saturate(600%) hue-rotate(5deg) brightness(103%)',
  'phpMyAdmin': 'brightness(0) saturate(100%) invert(27%) sepia(60%) saturate(800%) hue-rotate(185deg) brightness(95%)',
}

const EMOJI_MAP = { 'Machine Learning': '🤖', 'Deep Learning': '🧠' }

const CAT_ICON = {
  Frontend:         '🌐',
  Backend:          '⚙️',
  'Mobile Dev':     '📱',
  'Cloud & DevOps': '☁️',
  'ML & Data':      '🤖',
  Tools:            '🧰',
}

function SkillLogo({ name }) {
  const src   = LOGO_MAP[name]
  const emoji = EMOJI_MAP[name]
  const filter = SI_FILTER[name] ?? 'none'
  if (emoji) return <span style={{ fontSize: 36, lineHeight: 1 }}>{emoji}</span>
  if (src) return (
    <img src={src} alt={name} width={44} height={44}
      style={{ objectFit: 'contain', display: 'block', filter }}
      onError={e => {
        e.target.replaceWith(Object.assign(document.createElement('span'), {
          textContent: '🔧', style: 'font-size:32px',
        }))
      }}
    />
  )
  return <span style={{ fontSize: 32 }}>🔧</span>
}

// 3-D tilt on hover
function SkillCard({ sk }) {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotX = ((y - cy) / cy) * -8
    const rotY = ((x - cx) / cx) * 8
    e.currentTarget.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`
    e.currentTarget.style.boxShadow = '0 16px 36px rgba(0,0,0,0.13)'
  }
  const handleLeave = (e) => {
    e.currentTarget.style.transform = ''
    e.currentTarget.style.boxShadow = ''
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        borderRadius: 20, padding: '22px 14px 16px',
        textAlign: 'center',
        border: `2px solid ${sk.bc}`, background: sk.bg,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        height: '100%', boxSizing: 'border-box',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        cursor: 'default',
        willChange: 'transform',
      }}
    >
      <div style={{
        width: 52, height: 52,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 12, flexShrink: 0,
      }}>
        <SkillLogo name={sk.name} />
      </div>
      <div style={{
        fontSize: 13, fontWeight: 700,
        color: sk.tc, lineHeight: 1.3,
        marginBottom: 10, flex: 1,
      }}>{sk.name}</div>
      <span style={{
        display: 'inline-block', borderRadius: 100,
        padding: '4px 12px', fontSize: 10, fontWeight: 700,
        fontFamily: "'DM Mono', monospace",
        border: `1px solid ${sk.bbrd}`,
        background: sk.badge, color: sk.tc,
        marginTop: 'auto',
      }}>{sk.level}</span>
    </div>
  )
}

export default function Skills() {
  const [activecat, setActivecat] = useState(null)
  const categories = Object.keys(SKILLS)
  const filtered = activecat ? { [activecat]: SKILLS[activecat] } : SKILLS

  return (
    <div id="skills" style={{ background: '#f8faff', position: 'relative', zIndex: 1 }}>
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '100px 40px 80px' }}>

        <Reveal>
          <p style={{
            fontFamily: "'DM Mono', monospace", fontSize: 11,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: 10, fontWeight: 500, color: 'var(--purple-600)',
          }}>// my toolbox</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(32px,5vw,56px)',
            fontWeight: 800, lineHeight: 1.0,
            marginBottom: 6, color: 'var(--blue-900)',
            letterSpacing: '-0.02em',
          }}>Skills</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{ height: 3, width: 48, borderRadius: 2, marginBottom: 28, background: 'var(--purple-200)' }} />
        </Reveal>

        {/* FILTER TABS */}
        <Reveal delay={0.25}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }}>
            <button
              onClick={() => setActivecat(null)}
              style={{
                borderRadius: 100, padding: '8px 18px', fontSize: 12, fontWeight: 700,
                fontFamily: "'Manrope', sans-serif", cursor: 'pointer', border: '2px solid',
                transition: 'all 0.2s',
                background: activecat === null ? 'var(--blue-600)' : '#fff',
                color: activecat === null ? '#fff' : 'var(--blue-400)',
                borderColor: activecat === null ? 'var(--blue-600)' : 'var(--blue-200)',
                boxShadow: activecat === null ? '0 4px 14px rgba(2,114,201,0.3)' : 'none',
              }}
            >Semua ({Object.values(SKILLS).flat().length})</button>
            {categories.map(cat => {
              const cc = CAT_COLORS[cat] ?? CAT_COLORS.Tools
              const icon = CAT_ICON[cat] ?? '🔧'
              const isActive = activecat === cat
              return (
                <button
                  key={cat}
                  onClick={() => setActivecat(isActive ? null : cat)}
                  style={{
                    borderRadius: 100, padding: '8px 18px', fontSize: 12, fontWeight: 700,
                    fontFamily: "'Manrope', sans-serif", cursor: 'pointer', border: '2px solid',
                    transition: 'all 0.2s',
                    background: isActive ? cc.label : '#fff',
                    color: isActive ? '#fff' : cc.label,
                    borderColor: isActive ? cc.label : cc.border,
                    boxShadow: isActive ? `0 4px 14px rgba(0,0,0,0.15)` : 'none',
                  }}
                >{icon} {cat} ({SKILLS[cat].length})</button>
              )
            })}
          </div>
        </Reveal>

        {Object.entries(filtered).map(([cat, items]) => {
          const cc   = CAT_COLORS[cat] ?? CAT_COLORS.Tools
          const icon = CAT_ICON[cat] ?? '🔧'
          return (
            <div key={cat} style={{ marginBottom: 52 }}>
              <Reveal>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22 }}>
                  <div style={{
                    height: 1.5, flex: 1,
                    background: `linear-gradient(to right, ${cc.border}, transparent)`,
                    borderRadius: 2,
                  }} />
                  <span style={{
                    fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 14,
                    letterSpacing: '0.04em', color: cc.label,
                    background: cc.bg, border: `1.5px solid ${cc.border}`,
                    borderRadius: 100, padding: '6px 24px',
                    whiteSpace: 'nowrap',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span>{icon}</span> {cat}
                  </span>
                  <div style={{
                    height: 1.5, flex: 1,
                    background: `linear-gradient(to left, ${cc.border}, transparent)`,
                    borderRadius: 2,
                  }} />
                </div>
              </Reveal>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                gap: 14,
              }}>
                {items.map((sk, i) => (
                  <Reveal key={sk.name} delay={i * 0.06}>
                    <SkillCard sk={sk} />
                  </Reveal>
                ))}
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}