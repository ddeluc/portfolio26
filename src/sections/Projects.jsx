import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import { Card } from '../components/Card'
import { Tag } from '../components/Tag'
import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="section anchor-offset">
      <div className="container">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          Projects
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Things I've built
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
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                {/* Header */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '1rem',
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        color: 'var(--color-text)',
                        marginBottom: '0.15rem',
                      }}
                    >
                      {project.title}
                    </h3>
                    <p style={{ fontSize: '0.775rem', color: 'var(--color-accent)', fontWeight: 500 }}>
                      {project.subtitle}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        style={{
                          color: 'var(--color-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          transition: 'color var(--transition)',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted)')}
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live site`}
                        style={{
                          color: 'var(--color-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          transition: 'color var(--transition)',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-muted)')}
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--color-muted-light)',
                    lineHeight: 1.7,
                    marginBottom: '1.25rem',
                    flexGrow: 1,
                  }}
                >
                  {project.description}
                </p>

                {/* Highlights */}
                <ul
                  style={{
                    listStyle: 'none',
                    marginBottom: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                  }}
                >
                  {project.highlights.map((h, j) => (
                    <li
                      key={j}
                      style={{ fontSize: '0.8rem', color: 'var(--color-muted)', lineHeight: 1.5 }}
                    >
                      <span style={{ color: 'var(--color-accent)', marginRight: '0.4rem' }}>✓</span>
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Stack tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {project.stack.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
