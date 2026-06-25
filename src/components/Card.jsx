import { useState } from 'react'

export function Card({ children, style: extraStyle = {} }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--color-surface)',
        border: `1px solid ${hovered ? 'var(--color-accent)' : 'var(--color-border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '1.75rem',
        transition: 'border-color var(--transition), box-shadow var(--transition)',
        boxShadow: hovered ? '0 8px 16px rgba(59, 130, 246, 0.12)' : 'none',
        ...extraStyle,
      }}
    >
      {children}
    </div>
  )
}
