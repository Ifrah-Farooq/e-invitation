import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const GOLD = '#C9A96E'
const DARK = '#1A1410'
const CREAM = '#FAF6EE'
const TARGET = new Date('2026-06-06T19:00:00+05:30')

function pad(n) {
  return String(n).padStart(2, '0')
}

function getTimeLeft() {
  const diff = TARGET - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  return { days, hours, minutes, seconds }
}

function CountUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div
        style={{
          background: DARK,
          border: `1px solid rgba(201,169,110,0.25)`,
          padding: '1.2rem 1.5rem',
          minWidth: '90px',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        {/* top-left corner accent */}
        <span style={{ position: 'absolute', top: 0, left: 0, width: 8, height: 8, borderTop: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}` }} />
        <span style={{ position: 'absolute', top: 0, right: 0, width: 8, height: 8, borderTop: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}` }} />
        <span style={{ position: 'absolute', bottom: 0, left: 0, width: 8, height: 8, borderBottom: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}` }} />
        <span style={{ position: 'absolute', bottom: 0, right: 0, width: 8, height: 8, borderBottom: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}` }} />

        <span
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: 300,
            color: CREAM,
            lineHeight: 1,
            display: 'block',
          }}
        >
          {pad(value)}
        </span>
      </div>
      <p
        style={{
          fontFamily: 'Cinzel, serif',
          fontSize: '0.6rem',
          letterSpacing: '0.2em',
          color: GOLD,
          marginTop: '0.6rem',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </p>
    </div>
  )
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft())

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      style={{ background: '#111009', padding: '5rem 1.5rem' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto text-center"
      >
        <p
          style={{
            fontFamily: 'Cinzel, serif',
            color: GOLD,
            letterSpacing: '0.3em',
            fontSize: '0.65rem',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}
        >
          Counting Down To
        </p>
        <h2
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            color: CREAM,
            fontSize: 'clamp(1.8rem, 5vw, 3rem)',
            fontWeight: 300,
            marginBottom: '2.5rem',
          }}
        >
          The Wedding Celebrations
        </h2>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <CountUnit value={time.days} label="Days" />
          <span style={{ color: GOLD, fontSize: '2rem', fontFamily: 'Cormorant Garamond, serif', marginBottom: '1.5rem' }}>:</span>
          <CountUnit value={time.hours} label="Hours" />
          <span style={{ color: GOLD, fontSize: '2rem', fontFamily: 'Cormorant Garamond, serif', marginBottom: '1.5rem' }}>:</span>
          <CountUnit value={time.minutes} label="Minutes" />
          <span style={{ color: GOLD, fontSize: '2rem', fontFamily: 'Cormorant Garamond, serif', marginBottom: '1.5rem' }}>:</span>
          <CountUnit value={time.seconds} label="Seconds" />
        </div>

        <p
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontStyle: 'italic',
            color: 'rgba(201,169,110,0.5)',
            marginTop: '2.5rem',
            fontSize: '1rem',
          }}
        >
          Beginning Saturday, June 6th 2026
        </p>
      </motion.div>
    </section>
  )
}
