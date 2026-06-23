import { motion } from 'framer-motion'
import { ResumeChat } from '../components/ResumeChat'

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '25%', label: 'Automation Coverage Lift' },
  { value: '65%', label: 'Speech Accuracy Improvement' },
  { value: '22%', label: 'Customer Engagement Increase' },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

export function About() {
  return (
    <section id="about" className="section anchor-offset">
      <div className="container">
        <motion.p className="section-label" {...fadeInUp}>About</motion.p>
        <motion.h2 className="section-title" {...fadeInUp} transition={{ delay: 0.05, duration: 0.55 }}>
          Turning AI capabilities into real business outcomes
        </motion.h2>
        <motion.div className="section-divider" {...fadeInUp} transition={{ delay: 0.1, duration: 0.55 }} />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
            alignItems: 'start',
          }}
        >
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--color-muted-light)',
                lineHeight: 1.8,
                marginBottom: '1.25rem',
              }}
            >
              I'm an AI Solutions Engineer with 3 years of hands-on experience designing and deploying
              AI-driven automation solutions for enterprise clients. My work spans the full
              lifecycle — from technical discovery and proof-of-concept to production deployments
              that operate at scale.
            </p>
            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--color-muted-light)',
                lineHeight: 1.8,
                marginBottom: '1.25rem',
              }}
            >
              I specialize in building <strong style={{ color: 'var(--color-text)' }}>NLU-based Intelligent Virtual Agents</strong> with
              Dialogflow CX, fine-tuning <strong style={{ color: 'var(--color-text)' }}>speech recognition models</strong> on Google Cloud,
              and constructing <strong style={{ color: 'var(--color-text)' }}>RAG pipelines</strong> with LangChain and Python. I translate
              complex AI capabilities into measurable outcomes — automation rates, CSAT scores,
              and KPI dashboards that executives can act on.
            </p>
            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--color-muted-light)',
                lineHeight: 1.8,
              }}
            >
              I hold a <strong style={{ color: 'var(--color-text)' }}>Bachelor of Engineering in Computer Software</strong> from the
              University of Western Ontario, and a certification in{' '}
              <strong style={{ color: 'var(--color-text)' }}>Building RAG Agents with LLMs</strong> from NVIDIA's Deep Learning Institute.
            </p>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1px',
                background: 'var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
              }}
            >
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  style={{
                    padding: '1.75rem 1.5rem',
                    background: 'var(--color-surface)',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontSize: '2.25rem',
                      fontWeight: 700,
                      color: 'var(--color-accent-hover)',
                      letterSpacing: '-0.02em',
                      lineHeight: 1,
                      marginBottom: '0.4rem',
                    }}
                  >
                    {value}
                  </div>
                  <div
                    style={{
                      fontSize: '0.775rem',
                      color: 'var(--color-muted)',
                      lineHeight: 1.4,
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Cert badge */}
            <div
              style={{
                marginTop: '1.25rem',
                padding: '1rem 1.25rem',
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'var(--color-accent-dim)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: '1rem',
                }}
              >
                🎓
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text)' }}>
                  NVIDIA Deep Learning Institute
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>
                  Building RAG Agents with LLMs
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* AI Resume Assistant */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.2, duration: 0.55 }}
          style={{ marginTop: '3rem' }}
        >
          <p
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
              marginBottom: '0.75rem',
            }}
          >
            Portfolio Assistant
          </p>
          <ResumeChat />
        </motion.div>
      </div>
    </section>
  )
}
