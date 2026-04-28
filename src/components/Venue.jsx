import { motion } from 'framer-motion'

const GOLD = '#C9A96E'
const DARK = '#1A1410'
const CREAM = '#FAF6EE'

const mapLinks = {
  mehndi: 'https://maps.app.goo.gl/GoldenLeafSrinagar',
  nikah: 'https://maps.app.goo.gl/GoldenLeafSrinagar',
  walima: 'https://maps.app.goo.gl/GoldenLeafSrinagar',
}

export default function Venue() {
  return (
    <section id="venue" style={{ background: '#111009', padding: '6rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-14"
      >
        <p style={{ fontFamily: 'Cinzel, serif', color: GOLD, letterSpacing: '0.35em', fontSize: '0.65rem', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
          The Venue
        </p>
        <h2
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 300,
            color: CREAM,
            lineHeight: 1.1,
            marginBottom: '0.5rem',
          }}
        >
          Golden Leaf
        </h2>
        <p style={{ fontFamily: 'EB Garamond, serif', color: 'rgba(201,169,110,0.7)', fontSize: '1.1rem' }}>
          Hyderpora Bypass, Srinagar, Jammu &amp; Kashmir
        </p>
        <div className="flex items-center justify-center gap-3 max-w-xs mx-auto mt-4">
          <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${GOLD}60)` }} />
          <span style={{ color: GOLD }}>✦</span>
          <div style={{ flex: 1, height: '1px', background: `linear-gradient(to left, transparent, ${GOLD}60)` }} />
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {/* Map embed area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            border: `1px solid rgba(201,169,110,0.2)`,
            overflow: 'hidden',
            position: 'relative',
            marginBottom: '2.5rem',
          }}
        >
          <iframe
            title="Golden Leaf, Srinagar"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.5!2d74.8!3d34.08!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e18fc9b0d76a93%3A0x0!2sGolden+Leaf+Banquet+Hall%2C+Hyderpora+Bypass%2C+Srinagar!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
            width="100%"
            height="380"
            style={{ border: 0, display: 'block', filter: 'grayscale(30%) contrast(0.9)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          {/* Gold overlay border */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 0 1px rgba(201,169,110,0.3)' }} />
        </motion.div>

        {/* Direction cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { label: 'Mehndi', date: 'June 6', time: '7:00 PM onwards' },
            { label: 'Nikah & Baraat', date: 'June 7', time: 'After Zuhr · 7:00 PM' },
            { label: 'Walima', date: 'June 8', time: '1:00 PM onwards' },
          ].map((item, i) => (
            <motion.a
              key={item.label}
              href="https://maps.google.com/?q=Golden+Leaf+Hyderpora+Bypass+Srinagar"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              style={{
                display: 'block',
                border: `1px solid rgba(201,169,110,0.2)`,
                padding: '1.5rem',
                textDecoration: 'none',
                background: 'rgba(201,169,110,0.04)',
                cursor: 'pointer',
                transition: 'background 0.3s',
                position: 'relative',
              }}
            >
              <span style={{ position: 'absolute', top: 0, left: 0, width: 8, height: 8, borderTop: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}` }} />
              <span style={{ position: 'absolute', bottom: 0, right: 0, width: 8, height: 8, borderBottom: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}` }} />

              <div className="flex items-center gap-2 mb-2">
                <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
                  <path d="M10 2C7.24 2 5 4.24 5 7c0 4 5 11 5 11s5-7 5-11c0-2.76-2.24-5-5-5zm0 6.5c-.83 0-1.5-.67-1.5-1.5S9.17 5.5 10 5.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" fill={GOLD} />
                </svg>
                <span style={{ fontFamily: 'Cinzel, serif', color: GOLD, fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  {item.label}
                </span>
              </div>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', color: CREAM, fontSize: '1.1rem', marginBottom: '0.2rem' }}>
                {item.date}, 2026
              </p>
              <p style={{ fontFamily: 'EB Garamond, serif', color: 'rgba(201,169,110,0.6)', fontSize: '0.9rem' }}>
                {item.time}
              </p>
              <div className="flex items-center gap-1 mt-3">
                <span style={{ fontFamily: 'Cinzel, serif', color: GOLD, fontSize: '0.58rem', letterSpacing: '0.15em' }}>GET DIRECTIONS</span>
                <svg viewBox="0 0 16 16" width="10" height="10" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
