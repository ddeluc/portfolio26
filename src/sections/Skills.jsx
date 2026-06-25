import { motion } from 'framer-motion'
import { Card } from '../components/Card'
import { Tag } from '../components/Tag'
import { skillGroups } from '../data/skills'

export function Skills() {
  return (
    <section id="skills" className="section anchor-offset">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          Technical expertise
        </motion.h2>
        <motion.div
          className="section-divider"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2rem',
            maxWidth: '1100px',
          }}
        >
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                paddingBottom: '2rem',
                borderBottom: '1px solid var(--color-border-subtle)',
              }}
            >
              <h3
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  color: 'var(--color-text)',
                  marginBottom: '0.5rem',
                }}
              >
                {group.area}
              </h3>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--color-muted)',
                  lineHeight: 1.6,
                  marginBottom: '1rem',
                }}
              >
                {group.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {group.tools.map((tool) => (
                  <Tag key={tool}>{tool}</Tag>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
