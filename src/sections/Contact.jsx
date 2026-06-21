import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Send } from 'lucide-react'
import { Button } from '../components/Button'

const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/danterdeluca',
    icon: <Linkedin size={18} />,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/danterdeluca',
    icon: <Github size={18} />,
  },
  {
    label: 'Email',
    href: 'mailto:dante.deluca.dev@gmail.com',
    icon: <Mail size={18} />,
  },
]

export function Contact() {
  return (
    <section id="contact" className="section anchor-offset">
      <div className="container">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          Contact
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Let's work together
        </motion.h2>
        <motion.div
          className="section-divider"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
            alignItems: 'start',
          }}
        >
          {/* Left — intro */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
          >
            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--color-muted-light)',
                lineHeight: 1.8,
                marginBottom: '2rem',
              }}
            >
              I'm open to new opportunities — whether it's a full-time role, a consulting
              engagement, or a collaborative project. If you're building something with AI
              and need an engineer who can bridge the gap between research and production,
              let's talk.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    fontSize: '0.9rem',
                    color: 'var(--color-muted-light)',
                    textDecoration: 'none',
                    transition: 'color var(--transition)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-accent-hover)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted-light)')}
                >
                  <span style={{ color: 'var(--color-accent)' }}>{icon}</span>
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
          >
            <form
              action="https://formspree.io/f/YOUR_FORM_ID"
              method="POST"
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <div>
                <label
                  htmlFor="name"
                  style={{
                    display: 'block',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'var(--color-muted-light)',
                    marginBottom: '0.4rem',
                    letterSpacing: '0.03em',
                  }}
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.9rem',
                    fontSize: '0.9rem',
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius)',
                    color: 'var(--color-text)',
                    outline: 'none',
                    transition: 'border-color var(--transition)',
                    fontFamily: 'var(--font-sans)',
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-accent)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  style={{
                    display: 'block',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'var(--color-muted-light)',
                    marginBottom: '0.4rem',
                    letterSpacing: '0.03em',
                  }}
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.9rem',
                    fontSize: '0.9rem',
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius)',
                    color: 'var(--color-text)',
                    outline: 'none',
                    transition: 'border-color var(--transition)',
                    fontFamily: 'var(--font-sans)',
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-accent)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  style={{
                    display: 'block',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'var(--color-muted-light)',
                    marginBottom: '0.4rem',
                    letterSpacing: '0.03em',
                  }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project..."
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.9rem',
                    fontSize: '0.9rem',
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius)',
                    color: 'var(--color-text)',
                    outline: 'none',
                    transition: 'border-color var(--transition)',
                    resize: 'vertical',
                    fontFamily: 'var(--font-sans)',
                    lineHeight: 1.6,
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-accent)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                />
              </div>

              <Button type="submit">
                Send message <Send size={15} />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
