import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Bot, PlusCircle, MessageSquare,
  GraduationCap, FileText, CalendarCheck, BarChart3,
  Settings, HelpCircle, ChevronRight,
} from 'lucide-react'
import { useAgentContext } from '../../context/AgentContext'
import { getDomainConfig } from '../../utils/helpers'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/agents', icon: Bot, label: 'My Agents' },
  { to: '/agents/create', icon: PlusCircle, label: 'Create Agent' },
  { to: '/chat', icon: MessageSquare, label: 'Chat' },
]

const domainIcons = { student: GraduationCap, exam: FileText, attendance: CalendarCheck, analytics: BarChart3 }

export default function Sidebar() {
  const { agents, setActiveAgent } = useAgentContext()
  const navigate = useNavigate()

  const handleAgentClick = (agent) => {
    setActiveAgent(agent)
    navigate('/chat')
  }

  return (
    <aside style={{
      position: 'fixed',
      left: 0, top: 'var(--nav-height)', bottom: 0,
      width: 'var(--sidebar-width)',
      background: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
      zIndex: 90,
    }}>
      {/* Navigation */}
      <nav style={{ padding: '16px 12px', borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0 8px', marginBottom: 8 }}>Navigation</p>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 10px', borderRadius: 8, marginBottom: 2,
              textDecoration: 'none', fontSize: 13.5, fontWeight: 500,
              color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
              background: isActive ? 'rgba(99,179,237,0.1)' : 'transparent',
              border: `1px solid ${isActive ? 'rgba(99,179,237,0.2)' : 'transparent'}`,
              transition: 'var(--transition)',
            })}
            onMouseEnter={e => {
              if (!e.currentTarget.style.background.includes('0.1')) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                e.currentTarget.style.color = 'var(--text-primary)'
              }
            }}
            onMouseLeave={e => {
              if (!e.currentTarget.className.includes('active')) {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'var(--text-secondary)'
              }
            }}
          >
            <Icon size={15} strokeWidth={2} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Active Agents */}
      <div style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
        <p style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0 8px', marginBottom: 8 }}>
          Active Agents ({agents.length})
        </p>
        {agents.length === 0 && (
          <div style={{ padding: '12px 8px', fontSize: 12, color: 'var(--text-muted)', fontStyle: 'italic' }}>
            No agents yet. Create one to get started.
          </div>
        )}
        {agents.map((agent) => {
          const id = agent.id || agent.agentId
          const cfg = getDomainConfig(agent.domain)
          const Icon = domainIcons[agent.domain?.toLowerCase()] || Bot
          return (
            <button key={id} onClick={() => handleAgentClick(agent)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 10px', borderRadius: 8, marginBottom: 4,
                background: 'transparent', border: '1px solid transparent',
                cursor: 'pointer', width: '100%', textAlign: 'left',
                transition: 'var(--transition)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'var(--border)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent' }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: 7, flexShrink: 0,
                background: cfg.bg, border: `1px solid ${cfg.color}33`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={13} color={cfg.color} />
              </div>
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {agent.name || agent.agentName}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
                  {cfg.label}
                </div>
              </div>
              <ChevronRight size={12} color="var(--text-muted)" />
            </button>
          )
        })}
      </div>

      {/* Bottom */}
      <div style={{ padding: '12px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
        {[{ Icon: Settings, label: 'Settings' }, { Icon: HelpCircle, label: 'Help' }].map(({ Icon, label }) => (
          <button key={label} title={label} style={{
            flex: 1, padding: '8px', borderRadius: 8,
            background: 'transparent', border: '1px solid var(--border)',
            cursor: 'pointer', color: 'var(--text-muted)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'var(--transition)',
          }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--border-bright)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            <Icon size={15} />
          </button>
        ))}
      </div>
    </aside>
  )
}
