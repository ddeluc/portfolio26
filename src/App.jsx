import { motion } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Experience } from './sections/Experience'
import { Contact } from './sections/Contact'

export default function App() {
  const bg = 'radial-gradient(ellipse 75% 65% at 18% 15%, rgba(59, 130, 246, 0.12) 0%, rgba(59, 130, 246, 0.04) 40%, transparent 70%)'

  return (
    <div style={{ position: 'relative' }}>
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          backgroundImage: bg,
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Contact />
        </main>
        <footer
          style={{
            borderTop: '1px solid var(--color-border)',
            padding: '2rem 0',
            textAlign: 'center',
          }}
        >
          <div className="container">
            <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>
              &copy; {new Date().getFullYear()} Dante Deluca - Built with React & Vite
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}
