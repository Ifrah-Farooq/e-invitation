import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const GOLD = '#C9A96E'
const DARK = '#1A1410'
const CREAM = '#FAF6EE'

const EVENTS = [
  { id: 'mehndi', label: 'Mehndi — June 6' },
  { id: 'nikah', label: 'Nikah & Baraat — June 7' },
  { id: 'walima', label: 'Walima — June 8' },
]

const GUEST_COUNTS = ['1', '2', '3', '4', '5+']

function Field({ label, children }) {
  return (
    <div>
      <label style={{ display: 'block', fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.2em', color: GOLD, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
        {label}
      </label>
      {children}
    </div>
  )
}

const inputStyle = {
  width: '100%',
  background: 'rgba(201,169,110,0.05)',
  border: '1px solid rgba(201,169,110,0.25)',
  padding: '0.75rem 1rem',
  fontFamily: 'EB Garamond, serif',
  fontSize: '1rem',
  color: DARK,
  outline: 'none',
  transition: 'border-color 0.3s',
}

export default function RSVP() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    guests: '1',
    events: [],
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function toggle(eventId) {
    setForm(f => ({
      ...f,
      events: f.events.includes(eventId)
        ? f.events.filter(e => e !== eventId)
        : [...f.events, eventId],
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // Build mailto
    const subject = encodeURIComponent(`RSVP: ${form.name} — Shah Zaman & Sundus Wedding`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone/WhatsApp: ${form.phone}\nGuests: ${form.guests}\nEvents: ${form.events.join(', ') || 'Not specified'}\n\nMessage:\n${form.message}`
    )
    window.location.href = `mailto:ifrahf@adverti.app?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="rsvp" style={{ background: CREAM, padding: '6rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-14"
      >
        <p style={{ fontFamily: 'Cinzel, serif', color: GOLD, letterSpacing: '0.35em', fontSize: '0.65rem', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
          Kindly Reply By May 25, 2026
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
          Will You Join Us?
        </h2>
        <div className="flex items-center justify-center gap-3 max-w-xs mx-auto">
          <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
          <span style={{ color: GOLD }}>✦</span>
          <div style={{ flex: 1, height: '1px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-lg mx-auto text-center"
            style={{
              border: `1px solid rgba(201,169,110,0.3)`,
              padding: '3rem 2rem',
              background: 'rgba(201,169,110,0.04)',
              position: 'relative',
            }}
          >
            <span style={{ position: 'absolute', top: 0, left: 0, width: 12, height: 12, borderTop: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}` }} />
            <span style={{ position: 'absolute', top: 0, right: 0, width: 12, height: 12, borderTop: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}` }} />
            <span style={{ position: 'absolute', bottom: 0, left: 0, width: 12, height: 12, borderBottom: `1px solid ${GOLD}`, borderLeft: `1px solid ${GOLD}` }} />
            <span style={{ position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderBottom: `1px solid ${GOLD}`, borderRight: `1px solid ${GOLD}` }} />

            <div style={{ color: GOLD, fontSize: '2.5rem', marginBottom: '1rem' }}>✦</div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 300, color: DARK, marginBottom: '0.75rem' }}>
              JazakAllah Khair!
            </h3>
            <p style={{ fontFamily: 'EB Garamond, serif', color: '#5A4A35', fontSize: '1.05rem', lineHeight: 1.7 }}>
              Thank you for your RSVP. We look forward to celebrating with you. Check your email client if it didn't open automatically.
            </p>
            <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', color: GOLD, letterSpacing: '0.2em', marginTop: '1.5rem' }}>
              OR REACH US ON WHATSAPP
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto"
            style={{
              border: `1px solid rgba(201,169,110,0.2)`,
              padding: 'clamp(1.5rem, 5vw, 3rem)',
              background: 'rgba(255,255,255,0.5)',
              position: 'relative',
            }}
          >
            {/* corner accents */}
            {['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'].map((c, i) => (
              <span key={i} className={`absolute ${c} w-3 h-3`} style={{ borderColor: GOLD }} />
            ))}

            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Full Name *">
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  style={inputStyle}
                  placeholder="Your name"
                  onFocus={e => (e.target.style.borderColor = GOLD)}
                  onBlur={e => (e.target.style.borderColor = 'rgba(201,169,110,0.25)')}
                />
              </Field>

              <Field label="Phone / WhatsApp *">
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  style={inputStyle}
                  placeholder="+91 ..."
                  onFocus={e => (e.target.style.borderColor = GOLD)}
                  onBlur={e => (e.target.style.borderColor = 'rgba(201,169,110,0.25)')}
                />
              </Field>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <Field label="Number of Guests">
                <div className="flex gap-2 flex-wrap">
                  {GUEST_COUNTS.map(n => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, guests: n }))}
                      style={{
                        padding: '0.5rem 1rem',
                        border: `1px solid ${form.guests === n ? GOLD : 'rgba(201,169,110,0.25)'}`,
                        background: form.guests === n ? GOLD : 'transparent',
                        color: form.guests === n ? '#111' : '#5A4A35',
                        fontFamily: 'Cinzel, serif',
                        fontSize: '0.65rem',
                        letterSpacing: '0.1em',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </Field>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <Field label="Attending Events">
                <div className="flex flex-col gap-2">
                  {EVENTS.map(ev => (
                    <label key={ev.id} className="flex items-center gap-3 cursor-pointer">
                      <div
                        onClick={() => toggle(ev.id)}
                        style={{
                          width: 18,
                          height: 18,
                          border: `1px solid ${form.events.includes(ev.id) ? GOLD : 'rgba(201,169,110,0.4)'}`,
                          background: form.events.includes(ev.id) ? GOLD : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          flexShrink: 0,
                          transition: 'all 0.2s',
                        }}
                      >
                        {form.events.includes(ev.id) && (
                          <svg viewBox="0 0 12 12" width="10" height="10">
                            <path d="M2 6l3 3 5-5" stroke="#111" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                          </svg>
                        )}
                      </div>
                      <span
                        onClick={() => toggle(ev.id)}
                        style={{ fontFamily: 'EB Garamond, serif', fontSize: '1rem', color: '#2C2417' }}
                      >
                        {ev.label}
                      </span>
                    </label>
                  ))}
                </div>
              </Field>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <Field label="Message for the Couple (Optional)">
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  style={{ ...inputStyle, resize: 'vertical' }}
                  placeholder="Share your wishes..."
                  onFocus={e => (e.target.style.borderColor = GOLD)}
                  onBlur={e => (e.target.style.borderColor = 'rgba(201,169,110,0.25)')}
                />
              </Field>
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                style={{
                  background: DARK,
                  color: GOLD,
                  border: `1px solid ${GOLD}`,
                  padding: '0.9rem 3rem',
                  fontFamily: 'Cinzel, serif',
                  fontSize: '0.7rem',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'background 0.3s',
                }}
              >
                Send RSVP
              </motion.button>
              <p style={{ fontFamily: 'EB Garamond, serif', color: '#9A8070', fontSize: '0.85rem', marginTop: '0.75rem' }}>
                If email doesn't open, WhatsApp us directly.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  )
}
