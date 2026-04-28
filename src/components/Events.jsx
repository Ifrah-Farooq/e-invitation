import { motion } from 'framer-motion'

const GOLD = '#C9A96E'
const CREAM = '#FAF6EE'
const DARK = '#1A1410'

const events = [
  {
    number: '01',
    name: 'Mehndi',
    urdu: 'مہندی',
    day: 'Saturday',
    date: 'June 6, 2026',
    time: '7:00 PM onwards',
    description:
      'A vibrant evening of henna, music, and celebration. Join us as we adorn the bride with beautiful mehndi and dance the night away.',
    icon: (
      <svg viewBox="0 0 48 48" width="36" height="36" fill="none">
        <path d="M24 4 C16 4 10 12 10 20 C10 32 24 44 24 44 C24 44 38 32 38 20 C38 12 32 4 24 4Z" stroke={GOLD} strokeWidth="1.2" />
        <path d="M24 14 C20 14 17 17 17 21 C17 27 24 34 24 34 C24 34 31 27 31 21 C31 17 28 14 24 14Z" stroke={GOLD} strokeWidth="0.8" opacity="0.6" />
        <circle cx="24" cy="21" r="3" stroke={GOLD} strokeWidth="0.8" opacity="0.5" />
      </svg>
    ),
  },
  {
    number: '02',
    name: 'Nikah & Baraat',
    urdu: 'نکاح و بارات',
    day: 'Sunday',
    date: 'June 7, 2026',
    time: 'Nikah after Zuhr · Baraat 7:00 PM',
    description:
      'The sacred Nikah ceremony will be performed after the Zuhr prayer, followed by the Baraat procession in the evening.',
    icon: (
      <svg viewBox="0 0 48 48" width="36" height="36" fill="none">
        <circle cx="24" cy="24" r="18" stroke={GOLD} strokeWidth="1.2" />
        <circle cx="24" cy="24" r="10" stroke={GOLD} strokeWidth="0.8" opacity="0.6" />
        <circle cx="24" cy="24" r="3" fill={GOLD} opacity="0.7" />
        <path d="M24 6 L24 10 M24 38 L24 42 M6 24 L10 24 M38 24 L42 24" stroke={GOLD} strokeWidth="1" />
      </svg>
    ),
  },
  {
    number: '03',
    name: 'Walima',
    urdu: 'ولیمہ',
    day: 'Monday',
    date: 'June 8, 2026',
    time: '1:00 PM onwards',
    description:
      'The wedding feast — a joyful gathering to celebrate the blessed union. Join us for an afternoon of food, family, and festivities.',
    icon: (
      <svg viewBox="0 0 48 48" width="36" height="36" fill="none">
        <path d="M8 36 Q24 12 40 36" stroke={GOLD} strokeWidth="1.2" fill="none" />
        <path d="M14 36 Q24 18 34 36" stroke={GOLD} strokeWidth="0.8" fill="none" opacity="0.6" />
        <line x1="8" y1="36" x2="40" y2="36" stroke={GOLD} strokeWidth="1" />
        <path d="M20 24 C20 20 28 20 28 24" stroke={GOLD} strokeWidth="0.8" fill="none" opacity="0.5" />
      </svg>
    ),
  },
]

function EventCard({ event, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      style={{
        background: 'rgba(255,255,255,0.55)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(201,169,110,0.2)',
        padding: '2.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background number */}
      <span
        style={{
          position: 'absolute',
          top: '-0.5rem',
          right: '1rem',
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '7rem',
          fontWeight: 300,
          color: 'rgba(201,169,110,0.07)',
          lineHeight: 1,
          userSelect: 'none',
        }}
      >
        {event.number}
      </span>

      {/* Corner accents */}
      <span style={{ position: 'absolute', top: 0, left: 0, width: 10, height: 10, borderTop: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}` }} />
      <span style={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderBottom: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}` }} />

      <div className="relative">
        <div className="flex items-start gap-4 mb-4">
          <div>{event.icon}</div>
          <div>
            <p style={{ fontFamily: 'Cinzel, serif', color: GOLD, fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>
              {event.day}
            </p>
            <h3
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '2rem',
                fontWeight: 400,
                color: DARK,
                lineHeight: 1.1,
              }}
            >
              {event.name}
            </h3>
            <p style={{ fontFamily: 'Amiri, serif', color: GOLD, fontSize: '1.2rem', marginTop: '0.15rem', direction: 'rtl' }}>
              {event.urdu}
            </p>
          </div>
        </div>

        <div style={{ height: '1px', background: `linear-gradient(to right, ${GOLD}40, transparent)`, margin: '1.25rem 0' }} />

        <div className="flex items-center gap-3 mb-3">
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
            <rect x="2" y="3" width="16" height="14" rx="1" stroke={GOLD} strokeWidth="1.2" />
            <line x1="6" y1="1" x2="6" y2="5" stroke={GOLD} strokeWidth="1.2" />
            <line x1="14" y1="1" x2="14" y2="5" stroke={GOLD} strokeWidth="1.2" />
            <line x1="2" y1="8" x2="18" y2="8" stroke={GOLD} strokeWidth="1" opacity="0.6" />
          </svg>
          <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.68rem', color: '#5A4A35', letterSpacing: '0.1em' }}>{event.date}</span>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
            <circle cx="10" cy="10" r="7" stroke={GOLD} strokeWidth="1.2" />
            <path d="M10 6 L10 10 L13 12" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.68rem', color: '#5A4A35', letterSpacing: '0.08em' }}>{event.time}</span>
        </div>

        <p style={{ fontFamily: 'EB Garamond, serif', color: '#5A4A35', fontSize: '1rem', lineHeight: 1.7 }}>
          {event.description}
        </p>
      </div>
    </motion.div>
  )
}

export default function Events() {
  return (
    <section id="events" style={{ background: CREAM, padding: '6rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-14"
      >
        <p style={{ fontFamily: 'Cinzel, serif', color: GOLD, letterSpacing: '0.35em', fontSize: '0.65rem', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
          The Celebrations
        </p>
        <h2
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 300,
            color: DARK,
            lineHeight: 1.1,
            marginBottom: '1rem',
          }}
        >
          Three Days of Joy
        </h2>
        <div className="flex items-center justify-center gap-3 max-w-xs mx-auto">
          <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
          <span style={{ color: GOLD }}>✦</span>
          <div style={{ flex: 1, height: '1px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
        </div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {events.map((event, i) => (
          <EventCard key={event.name} event={event} index={i} />
        ))}
      </div>
    </section>
  )
}
