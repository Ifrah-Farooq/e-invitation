import { motion } from 'framer-motion'

const GOLD = '#C9A96E'
const CREAM = '#FAF6EE'
const DARK = '#1A1410'

export default function Footer() {
  const nav = [
    { label: 'Events', href: '#events' },
    { label: 'Venue', href: '#venue' },
    { label: 'RSVP', href: '#rsvp' },
  ]

  return (
    <footer style={{ background: DARK, padding: '4rem 1.5rem 2.5rem' }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto text-center"
      >
        {/* Arabic verse */}
        <p
          dir="rtl"
          style={{
            fontFamily: 'Amiri, serif',
            color: 'rgba(201,169,110,0.6)',
            fontSize: '1.5rem',
            lineHeight: 1.8,
            marginBottom: '0.5rem',
          }}
        >
          وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </p>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: 'rgba(250,246,238,0.3)', fontSize: '0.85rem', marginBottom: '2.5rem' }}>
          "And He placed between you affection and mercy." — Ar-Rum 30:21
        </p>

        {/* Names */}
        <div style={{ marginBottom: '2rem' }}>
          <h3
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              color: CREAM,
              fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
              fontWeight: 300,
              letterSpacing: '0.05em',
            }}
          >
            Shah Zaman &amp; Sundus
          </h3>
          <p style={{ fontFamily: 'Cinzel, serif', color: GOLD, fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginTop: '0.4rem' }}>
            June 6 – 8, 2026 · Srinagar
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 mb-8">
          <div style={{ flex: 1, maxWidth: '80px', height: '1px', background: `linear-gradient(to right, transparent, ${GOLD}50)` }} />
          <span style={{ color: GOLD, opacity: 0.6 }}>✦</span>
          <div style={{ flex: 1, maxWidth: '80px', height: '1px', background: `linear-gradient(to left, transparent, ${GOLD}50)` }} />
        </div>

        {/* Nav */}
        <nav className="flex items-center justify-center gap-8 mb-8">
          {nav.map(item => (
            <a
              key={item.label}
              href={item.href}
              style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '0.6rem',
                letterSpacing: '0.2em',
                color: 'rgba(201,169,110,0.6)',
                textDecoration: 'none',
                textTransform: 'uppercase',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => (e.target.style.color = GOLD)}
              onMouseLeave={e => (e.target.style.color = 'rgba(201,169,110,0.6)')}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div style={{ height: '1px', background: 'rgba(201,169,110,0.1)', marginBottom: '1.5rem' }} />

        <p style={{ fontFamily: 'EB Garamond, serif', color: 'rgba(250,246,238,0.2)', fontSize: '0.85rem' }}>
          With love &amp; blessings · Wedding 2026
        </p>
      </motion.div>
    </footer>
  )
}
