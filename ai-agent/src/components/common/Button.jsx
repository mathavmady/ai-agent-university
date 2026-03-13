import React from 'react'
import Loader from './Loader'

const variants = {
  primary: {
    background: 'var(--gradient-primary)',
    color: '#fff',
    border: 'none',
    boxShadow: '0 0 24px rgba(99,179,237,0.25)',
  },
  secondary: {
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-bright)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
  },
  danger: {
    background: 'rgba(252,129,129,0.1)',
    color: 'var(--accent-rose)',
    border: '1px solid rgba(252,129,129,0.2)',
  },
  gold: {
    background: 'var(--gradient-gold)',
    color: '#fff',
    border: 'none',
    boxShadow: '0 0 24px rgba(246,173,85,0.2)',
  },
}

export default function Button({
  children, variant = 'primary', size = 'md',
  loading = false, disabled = false,
  icon, style: extraStyle = {}, ...props
}) {
  const vStyles = variants[variant] || variants.primary
  const padding = size === 'sm' ? '6px 14px' : size === 'lg' ? '12px 28px' : '9px 20px'
  const fontSize = size === 'sm' ? 12.5 : size === 'lg' ? 15 : 13.5

  return (
    <button
      disabled={disabled || loading}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        padding, fontSize, fontWeight: 600,
        fontFamily: 'var(--font-body)',
        borderRadius: 'var(--radius-sm)',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'var(--transition)',
        letterSpacing: '-0.01em',
        ...vStyles,
        ...extraStyle,
      }}
      onMouseEnter={e => {
        if (!disabled && !loading) e.currentTarget.style.opacity = '0.88'
      }}
      onMouseLeave={e => {
        if (!disabled && !loading) e.currentTarget.style.opacity = '1'
      }}
      {...props}
    >
      {loading ? <Loader size={14} /> : icon}
      {children}
    </button>
  )
}
