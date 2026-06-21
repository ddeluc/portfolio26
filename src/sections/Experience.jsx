import { motion } from 'framer-motion'
import { experiences } from '../data/experience'

export function Experience() {
  return (
    <section id="experience" className="section anchor-offset">
      <div className="container">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Work history
        </motion.h2>
        <motion.div
          className="section-divider"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        />

        <div style={{ maxWidth: '780px' }}>
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '160px 1fr',
                gap: '2rem',
                marginBottom: i < experiences.length - 1 ? '3.5rem' : 0,
              }}
            >
              {/* Timeline left */}
              <div style={{ paddingTop: '0.25rem' }}>
                <div
                  style={{
                    fontSize: '0.775rem',
                    color: 'var(--color-muted)',
                    lineHeight: 1.5,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {exp.period}
                </div>
                {exp.current && (
                  <span
                    style={{
                      display: 'inline-block',
                      marginTop: '0.4rem',
                      padding: '0.15rem 0.5rem',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: 'var(--color-accent-hover)',
                      background: 'var(--color-accent-dim)',
                      borderRadius: 'var(--radius-sm)',
                    }}
                  >
                    Current
                  </span>
                )}
              </div>

              {/* Content right */}
              <div>
                {/* Connector line */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      marginTop: '0.35rem',
                    }}
                  >
                    <div
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: exp.current ? 'var(--color-accent)' : 'var(--color-border)',
                        border: '2px solid var(--color-bg)',
                        outline: `2px solid ${exp.current ? 'var(--color-accent)' : 'var(--color-border)'}`,
                        flexShrink: 0,
                      }}
                    />
                    {i < experiences.length - 1 && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '14px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: '1px',
                          height: 'calc(100% + 3.5rem + 1.35rem)',
                          background: 'var(--color-border)',
                        }}
                      />
                    )}
                  </div>

                  <div>
                    <h3
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: 'var(--color-text)',
                        marginBottom: '0.15rem',
                      }}
                    >
                      {exp.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.875rem',
                        color: 'var(--color-muted-light)',
                      }}
                    >
                      {exp.company} &middot; {exp.location}
                    </p>
                  </div>
                </div>

                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem',
                    paddingLeft: '1.625rem',
                  }}
                >
                  {exp.achievements.map((item, j) => (
                    <li
                      key={j}
                      style={{
                        fontSize: '0.9rem',
                        color: 'var(--color-muted-light)',
                        lineHeight: 1.7,
                        position: 'relative',
                        paddingLeft: '0',
                      }}
                    >
                      <span
                        style={{
                          color: 'var(--color-accent)',
                          marginRight: '0.6rem',
                          fontWeight: 700,
                        }}
                      >
                        –
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
