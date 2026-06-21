export function Button({ children, href, variant = 'primary', onClick, ...props }) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.65rem 1.4rem',
    fontSize: '0.9rem',
    fontWeight: 600,
    borderRadius: 'var(--radius)',
    cursor: 'pointer',
    transition: 'all var(--transition)',
    textDecoration: 'none',
    border: '1px solid transparent',
    fontFamily: 'var(--font-sans)',
    letterSpacing: '0.01em',
  }

  const styles = {
    primary: {
      ...base,
      background: 'var(--color-accent)',
      color: '#fff',
      borderColor: 'var(--color-accent)',
    },
    ghost: {
      ...base,
      background: 'transparent',
      color: 'var(--color-text)',
      borderColor: 'var(--color-border)',
    },
  }

  const style = styles[variant]

  const handleMouseEnter = (e) => {
    if (variant === 'primary') {
      e.currentTarget.style.background = 'var(--color-accent-hover)'
      e.currentTarget.style.borderColor = 'var(--color-accent-hover)'
    } else {
      e.currentTarget.style.borderColor = 'var(--color-accent)'
      e.currentTarget.style.color = 'var(--color-accent-hover)'
    }
  }

  const handleMouseLeave = (e) => {
    if (variant === 'primary') {
      e.currentTarget.style.background = 'var(--color-accent)'
      e.currentTarget.style.borderColor = 'var(--color-accent)'
    } else {
      e.currentTarget.style.borderColor = 'var(--color-border)'
      e.currentTarget.style.color = 'var(--color-text)'
    }
  }

  if (href) {
    return (
      <a
        href={href}
        style={style}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      onClick={onClick}
      style={style}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </button>
  )
}
