import Hero from './sections/Hero.jsx'
import Etapes from './sections/Etapes.jsx'
import Destinations from './sections/Destinations.jsx'
import Devis from './sections/Devis.jsx'
import Contact from './sections/Contact.jsx'
import { useReveal } from './useReveal.js'

export default function App() {
  useReveal()
  return (
    <>
      <Hero />
      <main>
        <Etapes />
        <Destinations />
        <Devis />
      </main>
      <Contact />
    </>
  )
}
