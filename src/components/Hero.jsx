import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const GOLD = '#C9A96E'
const DARK = '#1A1410'
const CREAM = '#FAF6EE'

function GeometricPattern() {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="geo" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
          <polygon points="25,0 50,25 25,50 0,25" fill="none" stroke="#C9A96E" strokeWidth="0.5" />
          <polygon points="25,10 40,25 25,40 10,25" fill="none" stroke="#C9A96E" strokeWidth="0.3" />
          <circle cx="25" cy="25" r="3" fill="none" stroke="#C9A96E" strokeWidth="0.4" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#geo)" />
    </svg>
  )
}

function Ornament({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
      <span style={{ color: GOLD, fontSize: '1.1rem' }}>✦</span>
      <span style={{ color: GOLD, fontSize: '0.7rem' }}>✦</span>
      <span style={{ color: GOLD, fontSize: '1.1rem' }}>✦</span>
      <div style={{ flex: 1, height: '1px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: DARK }}
    >
      <GeometricPattern />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,169,110,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Corner ornaments */}
      {['top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'].map((pos, i) => (
        <svg key={i} viewBox="0 0 60 60" width="60" height="60"
          className={`absolute ${pos} opacity-30`}
          style={{ transform: i === 1 ? 'scaleX(-1)' : i === 2 ? 'scaleY(-1)' : i === 3 ? 'scale(-1)' : '' }}>
          <path d="M0,0 L30,0 M0,0 L0,30" stroke={GOLD} strokeWidth="1" fill="none" />
          <path d="M8,0 L8,8 L0,8" stroke={GOLD} strokeWidth="0.5" fill="none" opacity="0.6" />
        </svg>
      ))}

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto w-full">

        {/* Bismillah / Arabic */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mb-8"
        >
          <p
            className="text-3xl md:text-4xl mb-2"
            style={{ fontFamily: 'Amiri, serif', color: GOLD, lineHeight: 1.6 }}
            dir="rtl"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p style={{ color: '#9A7A4A', fontSize: '0.8rem', letterSpacing: '0.15em', fontFamily: 'Cinzel, serif' }}>
            IN THE NAME OF ALLAH, THE MOST GRACIOUS, THE MOST MERCIFUL
          </p>
        </motion.div>

        <Ornament className="mb-8" />

        {/* Invitation header */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{
            fontFamily: 'Cinzel, serif',
            color: '#9A7A4A',
            letterSpacing: '0.3em',
            fontSize: '0.7rem',
            textTransform: 'uppercase',
          }}
        >
          Mr. &amp; Mrs. Mushtaq
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{
            fontFamily: 'Cinzel, serif',
            color: '#9A7A4A',
            letterSpacing: '0.2em',
            fontSize: '0.65rem',
            marginTop: '0.25rem',
          }}
        >
          joyfully invite you to celebrate the union of their children
        </motion.p>

        {/* Names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
          className="my-8"
        >
          <h1
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              color: CREAM,
              fontSize: 'clamp(3rem, 10vw, 6rem)',
              fontWeight: 300,
              lineHeight: 1,
              letterSpacing: '0.02em',
            }}
          >
            Syed Shah Zaman
          </h1>
          <div className="flex items-center justify-center gap-6 my-4">
            <div style={{ height: '1px', width: '80px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
            <span style={{ fontFamily: 'Cormorant Garamond, serif', color: GOLD, fontSize: '1.4rem', fontStyle: 'italic' }}>
              &amp;
            </span>
            <div style={{ height: '1px', width: '80px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
          </div>
          <h1
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              color: CREAM,
              fontSize: 'clamp(3rem, 10vw, 6rem)',
              fontWeight: 300,
              lineHeight: 1,
              letterSpacing: '0.02em',
            }}
          >
            Sundus Kanth
          </h1>
        </motion.div>

        <Ornament className="mb-8" />

        {/* Date pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="inline-flex flex-col items-center gap-2"
        >
          <div
            style={{
              border: `1px solid ${GOLD}`,
              borderRadius: '2px',
              padding: '1rem 2.5rem',
              background: 'rgba(201,169,110,0.06)',
            }}
          >
            <p style={{ fontFamily: 'Cinzel, serif', color: GOLD, letterSpacing: '0.25em', fontSize: '0.7rem' }}>
              JUNE 6 – 8, 2026
            </p>
            <p style={{ color: '#9A7A4A', marginTop: '0.25rem', fontSize: '0.85rem', letterSpacing: '0.1em' }}>
              Golden Leaf · Srinagar, J&amp;K
            </p>
          </div>
        </motion.div>

        {/* Quran verse */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.2 }}
          className="mt-10"
        >
          <p
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontStyle: 'italic',
              color: 'rgba(250,246,238,0.45)',
              fontSize: '1rem',
              lineHeight: 1.7,
            }}
          >
            "And He placed between you affection and mercy."
            <span style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', marginTop: '0.3rem', fontStyle: 'normal', color: 'rgba(201,169,110,0.5)' }}>
              — Surah Ar-Rum 30:21
            </span>
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-14 flex flex-col items-center gap-2"
        >
          <p style={{ fontFamily: 'Cinzel, serif', color: '#9A7A4A', fontSize: '0.6rem', letterSpacing: '0.25em' }}>SCROLL</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            style={{ width: '1px', height: '40px', background: `linear-gradient(to bottom, ${GOLD}, transparent)` }}
          />
        </motion.div>
      </div>
    </section>
  )
}
