export function Tag({ children }) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '0.35rem 0.85rem',
        fontSize: '0.875rem',
        fontWeight: 500,
        color: 'var(--color-accent-hover)',
        background: 'var(--color-accent-dim)',
        border: '1px solid rgba(59, 130, 246, 0.25)',
        borderRadius: 'var(--radius-sm)',
        letterSpacing: '0.01em',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  )
}
