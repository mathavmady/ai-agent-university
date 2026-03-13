import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlusCircle, RefreshCw, Search, SlidersHorizontal } from 'lucide-react'
import { useAgents } from '../hooks/useAgents'
import AgentList from '../components/agents/AgentList'
import Button from '../components/common/Button'
import { getDomainConfig } from '../utils/helpers'

const domains = ['all', 'student', 'exam', 'attendance', 'analytics', 'faculty']

export default function AgentsPage() {
  const { agents, loading, error, fetchAgents } = useAgents()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [selectedDomain, setSelectedDomain] = useState('all')

  const filtered = agents.filter((a) => {
    const name = (a.name || a.agentName || '').toLowerCase()
    const desc = (a.description || '').toLowerCase()
    const matchSearch = name.includes(search.toLowerCase()) || desc.includes(search.toLowerCase())
    const matchDomain = selectedDomain === 'all' || a.domain?.toLowerCase() === selectedDomain
    return matchSearch && matchDomain
  })

  return (
    <div style={{ padding: '32px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div className="animate-fade-up" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, letterSpacing: '-0.03em', marginBottom: 6 }}>
            My Agents
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
            {agents.length} agent{agents.length !== 1 ? 's' : ''} configured · {filtered.length} shown
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Button variant="ghost" size="sm" icon={<RefreshCw size={13} />} onClick={fetchAgents}>Refresh</Button>
          <Button size="sm" icon={<PlusCircle size={13} />} onClick={() => navigate('/agents/create')}>
            New Agent
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="animate-fade-up stagger-1" style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: '1', minWidth: 200, maxWidth: 340 }}>
          <Search size={13} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search agents…"
            style={{
              width: '100%', background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '7px 12px 7px 32px',
              color: 'var(--text-primary)', fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none',
              transition: 'var(--transition)',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--border-accent)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </div>

        {/* Domain filter */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {domains.map(d => {
            const cfg = getDomainConfig(d === 'all' ? 'default' : d)
            const isActive = selectedDomain === d
            return (
              <button key={d} onClick={() => setSelectedDomain(d)} style={{
                padding: '5px 12px', borderRadius: 20, cursor: 'pointer',
                background: isActive ? (d === 'all' ? 'rgba(99,179,237,0.15)' : cfg.bg) : 'var(--bg-card)',
                border: `1px solid ${isActive ? (d === 'all' ? 'rgba(99,179,237,0.3)' : cfg.color + '44') : 'var(--border)'}`,
                color: isActive ? (d === 'all' ? 'var(--accent-primary)' : cfg.color) : 'var(--text-secondary)',
                fontSize: 12, fontWeight: 500, textTransform: 'capitalize',
                transition: 'var(--transition)',
              }}>
                {d === 'all' ? 'All Domains' : cfg.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* List */}
      <div className="animate-fade-up stagger-2">
        <AgentList agents={filtered} loading={loading} error={error} />
      </div>
    </div>
  )
}
