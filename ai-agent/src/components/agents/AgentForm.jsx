import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, GraduationCap, FileText, CalendarCheck, BarChart3, Users } from 'lucide-react'
import { useAgentContext } from '../../context/AgentContext'
import Button from '../common/Button'

const templates = [
  { icon: GraduationCap, label: 'Student Management', color: '#63b3ed', purpose: 'Manage student records, enrollment, GPA tracking, and academic data for university students' },
  { icon: FileText, label: 'Exam & Results', color: '#f6ad55', purpose: 'Schedule examinations, record marks, generate results, and track top-performing students' },
  { icon: CalendarCheck, label: 'Attendance Tracking', color: '#4fd1c5', purpose: 'Monitor student attendance, generate reports, and identify students below the 75% threshold' },
  { icon: BarChart3, label: 'Analytics & Insights', color: '#b794f4', purpose: 'Provide academic analytics, department performance comparison, and enrollment trend analysis' },
  { icon: Users, label: 'Faculty Management', color: '#fc8181', purpose: 'Manage faculty profiles, course assignments, and department staffing information' },
]

export default function AgentForm() {
  const { createAgent } = useAgentContext()
  const navigate = useNavigate()
  const [purpose, setPurpose] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!purpose.trim()) return
    setLoading(true)
    setError('')
    try {
      await createAgent(purpose)
      navigate('/agents')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Templates */}
      <div>
        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 12 }}>
          Quick Templates
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 10 }}>
          {templates.map(({ icon: Icon, label, color, purpose: p }) => (
            <button key={label} type="button" onClick={() => setPurpose(p)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', borderRadius: 10, cursor: 'pointer',
                background: purpose === p ? `${color}15` : 'var(--bg-secondary)',
                border: `1px solid ${purpose === p ? color + '44' : 'var(--border)'}`,
                color: purpose === p ? color : 'var(--text-secondary)',
                fontSize: 13, fontWeight: 500, textAlign: 'left',
                transition: 'var(--transition)',
              }}
              onMouseEnter={e => { if (purpose !== p) { e.currentTarget.style.borderColor = color + '30'; e.currentTarget.style.color = 'var(--text-primary)' } }}
              onMouseLeave={e => { if (purpose !== p) { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' } }}
            >
              <div style={{
                width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                background: `${color}18`, border: `1px solid ${color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={14} color={color} />
              </div>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Textarea */}
      <div>
        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
          Agent Purpose
        </label>
        <textarea
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="Describe what this agent should do. Be specific about the domain and tasks it will handle..."
          rows={5}
          required
          style={{
            width: '100%',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 16px',
            color: 'var(--text-primary)',
            fontSize: 14, lineHeight: 1.6,
            fontFamily: 'var(--font-body)',
            outline: 'none', resize: 'vertical',
            transition: 'var(--transition)',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--border-accent)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
        <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 6, fontStyle: 'italic' }}>
          The AI will automatically generate the agent name, domain, description, and capabilities.
        </p>
      </div>

      {error && (
        <div style={{
          padding: '12px 16px', borderRadius: 8,
          background: 'rgba(252,129,129,0.08)',
          border: '1px solid rgba(252,129,129,0.2)',
          color: 'var(--accent-rose)', fontSize: 13,
        }}>{error}</div>
      )}

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <Button variant="ghost" type="button" onClick={() => navigate('/agents')}>Cancel</Button>
        <Button
          type="submit" loading={loading}
          icon={<Sparkles size={14} />}
          disabled={!purpose.trim()}
        >
          Generate Agent
        </Button>
      </div>
    </form>
  )
}
