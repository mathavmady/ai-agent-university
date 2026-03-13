import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Sparkles, Bot, Zap, Shield } from 'lucide-react'
import AgentForm from '../components/agents/AgentForm'

const highlights = [
  { icon: Zap, title: 'Instant Setup', desc: 'AI generates name, domain, and capabilities automatically' },
  { icon: Shield, title: 'Domain Scoped', desc: 'Each agent operates strictly within its assigned domain' },
  { icon: Bot, title: 'Natural Language', desc: 'Chat in plain English — no structured queries needed' },
]

export default function CreateAgentPage() {
  const navigate = useNavigate()

  return (
    <div style={{ padding: '32px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Header */}
      <div className="animate-fade-up" style={{ marginBottom: 32 }}>
        <button onClick={() => navigate('/agents')} style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--text-muted)', fontSize: 13, marginBottom: 20,
          transition: 'var(--transition)',
        }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          <ArrowLeft size={14} /> Back to Agents
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 13,
            background: 'var(--gradient-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 24px rgba(99,179,237,0.3)',
          }}>
            <Sparkles size={20} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, letterSpacing: '-0.03em' }}>
              Create New Agent
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 3 }}>
              Describe your agent's purpose and AI will configure it automatically
            </p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24, alignItems: 'start' }}>
        {/* Form */}
        <div className="animate-fade-up stagger-1 card" style={{ padding: 28 }}>
          <AgentForm />
        </div>

        {/* Info panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {highlights.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className={`animate-fade-up stagger-${i + 2} card`} style={{ padding: 18 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 9, flexShrink: 0,
                  background: 'rgba(99,179,237,0.1)', border: '1px solid rgba(99,179,237,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={15} color="var(--accent-primary)" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 4, fontFamily: 'var(--font-display)' }}>{title}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{desc}</div>
                </div>
              </div>
            </div>
          ))}

          {/* Note */}
          <div style={{
            padding: 16, borderRadius: 'var(--radius-md)',
            background: 'rgba(246,173,85,0.06)', border: '1px solid rgba(246,173,85,0.2)',
          }}>
            <p style={{ fontSize: 12, color: 'var(--accent-gold)', lineHeight: 1.6 }}>
              <strong>Tip:</strong> Be specific about your agent's purpose for better AI-generated configuration. Include the domain (students, exams, etc.) and key tasks.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
