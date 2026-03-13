import React from 'react'
import { Bot } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      marginLeft: 'var(--sidebar-width)',
      borderTop: '1px solid var(--border)',
      padding: '16px 32px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: 'var(--bg-secondary)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Bot size={14} color="var(--text-muted)" />
        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          UniAgent Platform v1.0
        </span>
      </div>
      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        © 2026 University AI Management System
      </span>
    </footer>
  )
}
