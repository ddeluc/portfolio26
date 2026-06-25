import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import { Button } from '../components/Button'

const slideUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

export function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '80px',
        paddingBottom: '60px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{ position: 'relative' }}>
        <motion.p
          {...slideUp(0.05)}
          style={{
            fontSize: '0.85rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
            marginBottom: '1rem',
            fontFamily: 'var(--font-mono)',
          }}
        >
          AI Solutions Engineer
        </motion.p>

        <motion.h1
          {...slideUp(0.1)}
          style={{
            fontSize: 'clamp(3rem, 12vw, 7rem)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            color: 'var(--color-text)',
            marginBottom: '1.5rem',
            fontFamily: 'var(--font-display)',
            maxWidth: '90%',
          }}
        >
          Dante Deluca
        </motion.h1>

        <motion.p
          {...slideUp(0.15)}
          style={{
            fontSize: 'clamp(1rem, 2.2vw, 1.15rem)',
            color: 'var(--color-muted-light)',
            maxWidth: '580px',
            lineHeight: 1.65,
            marginBottom: '2rem',
            fontWeight: 400,
            letterSpacing: '-0.01em',
          }}
        >
          Building enterprise conversational AI systems, RAG pipelines, and analytics platforms. Currently at Amplix.
        </motion.p>

        <motion.div
          {...slideUp(0.2)}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
        >
          <Button href="#projects">
            View My Work
          </Button>
          <Button href="/DanteDelucaResume2026.pdf" variant="ghost" target="_blank" rel="noopener noreferrer">
            Resume <FileText size={15} />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
