import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Events from './components/Events'
import Venue from './components/Venue'
import RSVP from './components/RSVP'
import Footer from './components/Footer'

export default function App() {
  return (
    <main style={{ background: '#FAF6EE', minHeight: '100vh' }}>
      <Hero />
      <Countdown />
      <Events />
      <Venue />
      <RSVP />
      <Footer />
    </main>
  )
}
