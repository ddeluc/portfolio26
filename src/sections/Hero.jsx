import { motion } from 'framer-motion'
import { ArrowDown, FileText } from 'lucide-react'
import { Button } from '../components/Button'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

export function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '96px',
        paddingBottom: '80px',
        position: 'relative',
      }}
    >
      <div className="container">
        <motion.p
          {...fadeUp(0.1)}
          style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
            marginBottom: '1.25rem',
          }}
        >
          AI Solutions Engineer
        </motion.p>

        <motion.h1
          {...fadeUp(0.2)}
          style={{
            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            color: 'var(--color-text)',
            marginBottom: '1.5rem',
          }}
        >
          Dante
          <br />
          <span style={{ color: 'var(--color-accent)' }}>Deluca</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.35)}
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
            color: 'var(--color-muted-light)',
            maxWidth: '520px',
            lineHeight: 1.7,
            marginBottom: '2.5rem',
          }}
        >
          Building intelligent, enterprise-grade AI systems that turn
          complexity into clarity — from NLP pipelines to production-ready
          virtual agents.
        </motion.p>

        <motion.div
          {...fadeUp(0.5)}
          style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}
        >
          <Button href="#projects">
            View My Work <ArrowDown size={15} />
          </Button>
          <Button href="/DanteDelucaResume2026.pdf" variant="ghost" target="_blank" rel="noopener noreferrer">
            Resume <FileText size={15} />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          style={{
            position: 'absolute',
            bottom: '2.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            style={{ color: 'var(--color-muted)', display: 'block' }}
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            >
              <ArrowDown size={20} />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
