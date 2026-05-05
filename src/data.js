// src/data.js — Blue-focused theme

export const LOGOS = {
  mikrotik:  '/mikrotik.jpg',
  bnsp:      '/bnsp.jpg',
  dicoding:  '/dicoding_logo.jpg',
  cisco:     '/cisco_logo.jpg',
  eccouncil: '/Ec-Council.jpg',
}

// ── INFO ──────────────────────────────────────────────────────────────────────
export const INFO = {
  name: 'Steven Lim',
  nickname: 'K Steven',
  title: 'Technology Information Student & Developer',
  location: 'Pekanbaru, Riau, Indonesia 🇮🇩',
  email: 'achensteven2005@gmail.com',
  // Ganti dengan nomor asli atau hapus baris ini untuk sembunyikan nomor telepon
  phone: null,
  // Tambahkan path foto profil kamu di sini, contoh: '/avatar.jpg'
  // Biarkan null untuk menampilkan inisial "SL"
  avatarSrc: null,
  linkedin: 'https://www.linkedin.com/in/steven-lim-22b6ba2b2/',
  github: 'https://github.com/stevenlim',
  availability: 'Open to work',
  education: {
    school: 'Politeknik Caltex Riau',
    degree: 'Bachelor of Applied Science (BASc), Information Technology',
    year: '2023 – 2027',
  },
  experience: [
    {
      role: 'Ticketing & Registration System Lead',
      company: 'Laksamana Group',
      type: 'Freelance',
      period: 'Jul 2025 – Oct 2025 · 4 months',
      location: 'Pekanbaru, Riau · Remote',
      desc: 'Developed automated e-ticketing workflows and seat selection systems to enhance user experience.',
      skills: ['Attention to Detail', 'Project Management', '+2 more'],
    },
  ],
  about: `As a Technology Information (TI) student at Politeknik Caltex Riau, I'm passionate about building intelligent and scalable digital systems. My main focus areas are AI & Machine Learning, Full-Stack Web Development, and I'm actively exploring Data Engineering & Analytics.\n\nI enjoy working across the full stack — from training ML models and building REST APIs to crafting responsive web interfaces. I'm driven by curiosity, always eager to learn new technologies, and looking for opportunities to apply my skills to real-world problems that create impact.`,
  tldr: [
    { color: 'var(--blue-600)',  text: 'Technology Information (TI) student — Politeknik Caltex Riau' },
    { color: 'var(--blue-400)',  text: 'Focused on AI / Machine Learning & Web Development' },
    { color: 'var(--teal-600)', text: 'Exploring Data Engineering & Data Analytics' },
    { color: 'var(--blue-300)', text: 'Building with Python, React, Docker & AWS' },
    { color: 'var(--blue-600)', text: 'Open to internships & collaboration' },
    { color: 'var(--blue-800)', text: 'Based in Pekanbaru, Riau, Indonesia 🇮🇩' },
  ],
  stats: [
    { val: '5+',  lbl: 'Projects',       color: 'var(--blue-600)'  },
    { val: '14+', lbl: 'Certifications', color: 'var(--blue-800)'  },
    { val: '3+',  lbl: 'Years Learning', color: 'var(--teal-600)'  },
  ],
}

// ── SKILLS ────────────────────────────────────────────────────────────────────
// All cards: unified blue palette, subtle level differentiation via opacity/shade
const SKILL = (level) => {
  const map = {
    Beginner:     { bg: '#f0f6ff', bc: '#bfdbfe', tc: '#0c447c', badge: '#dbeafe', bbrd: '#93c5fd' },
    Intermediate: { bg: '#e8f2ff', bc: '#93c5fd', tc: '#042c53', badge: '#bfdbfe', bbrd: '#60a5fa' },
    Advanced:     { bg: '#dbeafe', bc: '#60a5fa', tc: '#042c53', badge: '#93c5fd', bbrd: '#0272c9' },
  }
  return { level, ...map[level] }
}

export const SKILLS = {
  Frontend: [
    { name: 'HTML5',      ...SKILL('Intermediate') },
    { name: 'CSS3',       ...SKILL('Intermediate') },
    { name: 'JavaScript', ...SKILL('Intermediate') },
    { name: 'Tailwind',   ...SKILL('Beginner')     },
    { name: 'React',      ...SKILL('Advanced')     },
  ],
  Backend: [
    { name: 'Python',     ...SKILL('Intermediate') },
    { name: 'MySQL',      ...SKILL('Intermediate') },
    { name: 'Node.js',    ...SKILL('Beginner')     },
    { name: 'FastAPI',    ...SKILL('Beginner')     },
    { name: 'Laravel',    ...SKILL('Advanced')     },
    { name: 'Java',       ...SKILL('Beginner')     },
    { name: 'phpMyAdmin', ...SKILL('Intermediate') },
  ],
  'Mobile Dev': [
    { name: 'Kotlin',         ...SKILL('Intermediate') },
    { name: 'Android Studio', ...SKILL('Intermediate') },
    { name: 'Firebase',       ...SKILL('Intermediate') },
  ],
  'Cloud & DevOps': [
    { name: 'Docker',     ...SKILL('Beginner')     },
    { name: 'Linux',      ...SKILL('Intermediate') },
    { name: 'MikroTik',   ...SKILL('Intermediate') },
    { name: 'Nginx',      ...SKILL('Beginner')     },
    { name: 'Cisco',      ...SKILL('Intermediate') },
    { name: 'Cloudflare', ...SKILL('Beginner')     },
  ],
  'ML & Data': [
    { name: 'Machine Learning', ...SKILL('Intermediate') },
    { name: 'Deep Learning',    ...SKILL('Intermediate') },
    { name: 'Jupyter',          ...SKILL('Intermediate') },
    { name: 'Google Colab',     ...SKILL('Intermediate') },
    { name: 'Pandas',           ...SKILL('Beginner')     },
  ],
  Tools: [
    { name: 'Git',     ...SKILL('Intermediate') },
    { name: 'VS Code', ...SKILL('Advanced')     },
    { name: 'GitHub',  ...SKILL('Intermediate') },
    { name: 'Figma',   ...SKILL('Intermediate') },
  ],
}

// ── CERTIFICATIONS ────────────────────────────────────────────────────────────
const CERT_BLUE  = { bg: '#f0f6ff', bc: '#bfdbfe', tc: '#042c53', ibg: '#dbeafe', orgc: '#0c447c' }
const CERT_MID   = { bg: '#e8f2ff', bc: '#93c5fd', tc: '#042c53', ibg: '#bfdbfe', orgc: '#0272c9' }
const CERT_DARK  = { bg: '#dbeafe', bc: '#60a5fa', tc: '#042c53', ibg: '#93c5fd', orgc: '#1d4ed8' }
const CERT_TEAL  = { bg: '#f0fdfa', bc: '#99f6e4', tc: '#042c53', ibg: '#ccfbf1', orgc: '#0d9488' }

export const CERTS = [
  { logoKey: 'eccouncil', name: 'Ethical Hacking Essentials (EHE)',                 org: 'EC-Council',        level: 'Intermediate', issued: 'Sep 2025', expires: 'Sep 2028', credId: 'ECC2103857964', ...CERT_DARK  },
  { logoKey: 'mikrotik',  name: 'MikroTik Certified Network Associate (MTCNA)',      org: 'MikroTik',          level: 'Intermediate', issued: 'Jul 2025',                                             ...CERT_TEAL  },
  { logoKey: 'bnsp',      name: 'Junior Network Administrator',                      org: 'BNSP',              level: 'Intermediate', issued: 'Jul 2025', expires: 'Jul 2028', skills: 'Networking · Computer Networking · Cisco', ...CERT_MID },
  { logoKey: 'cisco',     name: 'CCNA: Switching, Routing & Wireless Essentials',    org: 'Cisco',             level: 'Intermediate', issued: 'Jan 2025',                                             ...CERT_BLUE  },
  { logoKey: 'cisco',     name: 'CCNA: Introduction to Networks',                    org: 'Cisco',             level: 'Beginner',     issued: 'Dec 2024',                                             ...CERT_BLUE  },
  { logoKey: 'cisco',     name: 'Computer Hardware Basics',                          org: 'Cisco',             level: 'Beginner',     issued: 'Aug 2023',                                             ...CERT_BLUE  },
  { logoKey: 'dicoding',  name: 'Cloud Practitioner Essentials (AWS)',               org: 'Dicoding Indonesia', level: 'Beginner',    issued: 'Feb 2025', expires: 'Feb 2028', credId: 'N9ZO9YGL0XG5', ...CERT_MID  },
  { logoKey: 'dicoding',  name: 'Belajar Dasar-Dasar DevOps',                        org: 'Dicoding Indonesia', level: 'Beginner',    issued: 'Feb 2025', expires: 'Feb 2028', credId: '07Z630VW2ZQR', ...CERT_MID  },
  { logoKey: 'dicoding',  name: 'Memulai Pemrograman dengan Kotlin',                 org: 'Dicoding Indonesia', level: 'Beginner',    issued: 'Feb 2025', expires: 'Feb 2028', credId: 'GRX532QWYZ0M', ...CERT_MID  },
]

// ── PROJECTS ──────────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    emoji: '🗺️', name: 'EcoScore GIS', featured: true,
    img: '/EcoScore.jpg',
    stars: '68', views: '1.2k', period: 'Oct 2025 – Jan 2026',
    desc: 'Geographic Information System using React JS to assess regional cleanliness distribution. Built at Politeknik Caltex Riau.',
    tags: [
      { label: 'React.js',   bg: '#dbeafe', tc: '#042c53', bc: '#93c5fd' },
      { label: 'GIS',        bg: '#f0fdfa', tc: '#0d9488', bc: '#99f6e4' },
      { label: 'JavaScript', bg: '#e8f2ff', tc: '#0c447c', bc: '#60a5fa' },
    ],
    topBg: 'linear-gradient(135deg,#dbeafe,#f0fdfa)', bc: '#93c5fd',
    src: '#', demo: '#',
    srcBg: '#e8f2ff', srcTc: '#0272c9', demoBg: '#0272c9', demoTc: '#fff',
  },
  {
    emoji: '🎟️', name: 'E-Ticketing System', featured: false,
    stars: '45', views: '780', period: 'Jul 2025 – Oct 2025',
    desc: 'Automated e-ticketing and registration system for Laksamana Group using Capy Extension on Google Forms to automate e-mail delivery — no custom web system required.',
    tags: [
      { label: 'Google Forms', bg: '#dbeafe', tc: '#042c53', bc: '#93c5fd' },
      { label: 'Capy Ext',     bg: '#e8f2ff', tc: '#0c447c', bc: '#60a5fa' },
      { label: 'Automation',   bg: '#f0f6ff', tc: '#0272c9', bc: '#bfdbfe' },
      { label: 'Email',        bg: '#f0fdfa', tc: '#0d9488', bc: '#99f6e4' },
    ],
    topBg: 'linear-gradient(135deg,#e8f2ff,#dbeafe)', bc: '#60a5fa',
    src: '#', demo: '#',
    srcBg: '#e8f2ff', srcTc: '#0272c9', demoBg: '#0c447c', demoTc: '#fff',
  },
  {
    emoji: '📱', name: 'EventSight', featured: true,
    img: '/MobileEventLaksamana.png',
    portrait: true,
    stars: '52', views: '940', period: 'Oct 2025 – Jan 2026',
    desc: 'Android event management app (Kotlin) for Laksamana Muda — covers event scheduling, crew management, real-time ticket sales, push notification reminders, event documentation, and ML-powered customer engagement analytics.',
    tags: [
      { label: 'Kotlin',   bg: '#dbeafe', tc: '#042c53', bc: '#93c5fd' },
      { label: 'Android',  bg: '#f0fdfa', tc: '#0d9488', bc: '#99f6e4' },
      { label: 'ML',       bg: '#e8f2ff', tc: '#0c447c', bc: '#60a5fa' },
      { label: 'Firebase', bg: '#f0f6ff', tc: '#0272c9', bc: '#bfdbfe' },
    ],
    topBg: 'linear-gradient(135deg,#bfdbfe,#dbeafe)', bc: '#60a5fa',
    src: '#', demo: '#',
    srcBg: '#e8f2ff', srcTc: '#0272c9', demoBg: '#0272c9', demoTc: '#fff',
  },
]