import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlusCircle, Bot, Trash2, MessageSquare } from 'lucide-react'
import { useAgentContext } from '../context/AgentContext'
import { useAgents } from '../hooks/useAgents'
import { useChat } from '../hooks/useChat'
import ChatWindow from '../components/chat/ChatWindow'
import { getDomainConfig } from '../utils/helpers'

export default function ChatPage() {
  const { agents, loading } = useAgents()
  const { activeAgent, setActiveAgent } = useAgentContext()
  const [chatHistory, setChatHistory] = useState({})
  const navigate = useNavigate()

  const agentId = activeAgent?.id || activeAgent?.agentId
  const { messages, sending, sendMessage, clearMessages } = useChat(agentId)

  const handleSelect = (agent) => {
    setActiveAgent(agent)
  }

  const handleClear = () => {
    clearMessages()
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - var(--nav-height))', overflow: 'hidden' }}>
      {/* Agent selector panel */}
      <div style={{
        width: 260, flexShrink: 0,
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ padding: '16px 14px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13.5 }}>Conversations</span>
            <button onClick={() => navigate('/agents/create')} style={{
              background: 'rgba(99,179,237,0.1)', border: '1px solid rgba(99,179,237,0.2)',
              borderRadius: 7, padding: '4px 8px', cursor: 'pointer',
              color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: 4,
              fontSize: 11.5, fontWeight: 600, transition: 'var(--transition)',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,179,237,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(99,179,237,0.1)'}
            >
              <PlusCircle size={11} /> New
            </button>
          </div>
        </div>

        {/* Agent list */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 8 }}>
          {loading && (
            <div style={{ padding: '20px 8px', textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
              Loading agents…
            </div>
          )}
          {!loading && agents.length === 0 && (
            <div style={{ padding: '20px 8px', textAlign: 'center' }}>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 12 }}>
                No agents yet. Create one first.
              </p>
              <button onClick={() => navigate('/agents/create')} style={{
                fontSize: 12, color: 'var(--accent-primary)',
                background: 'none', border: 'none', cursor: 'pointer',
                textDecoration: 'underline',
              }}>Create Agent</button>
            </div>
          )}
          {agents.map((agent) => {
            const id = agent.id || agent.agentId
            const isActive = (activeAgent?.id || activeAgent?.agentId) === id
            const cfg = getDomainConfig(agent.domain)
            return (
              <button key={id} onClick={() => handleSelect(agent)} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                width: '100%', padding: '10px 10px', borderRadius: 9, marginBottom: 2,
                background: isActive ? cfg.bg : 'transparent',
                border: `1px solid ${isActive ? cfg.color + '33' : 'transparent'}`,
                cursor: 'pointer', textAlign: 'left',
                transition: 'var(--transition)',
              }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
              >
                <div style={{
                  width: 34, height: 34, borderRadius: 9, flexShrink: 0,
                  background: cfg.bg, border: `1px solid ${cfg.color}33`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative',
                }}>
                  <Bot size={14} color={cfg.color} />
                  {isActive && (
                    <span style={{
                      position: 'absolute', bottom: -2, right: -2,
                      width: 8, height: 8, borderRadius: '50%',
                      background: '#4fd1c5', border: '2px solid var(--bg-secondary)',
                    }} />
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: 12.5, fontWeight: isActive ? 700 : 500,
                    color: isActive ? cfg.color : 'var(--text-primary)',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>
                    {agent.name || agent.agentName}
                  </div>
                  <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 1 }}>
                    {cfg.label}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Active agent actions */}
        {activeAgent && (
          <div style={{ padding: '10px 12px', borderTop: '1px solid var(--border)' }}>
            <button onClick={handleClear} style={{
              display: 'flex', alignItems: 'center', gap: 7, width: '100%',
              padding: '7px 10px', borderRadius: 7, cursor: 'pointer',
              background: 'transparent', border: '1px solid var(--border)',
              color: 'var(--text-muted)', fontSize: 12, transition: 'var(--transition)',
            }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent-rose)'; e.currentTarget.style.borderColor = 'rgba(252,129,129,0.3)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)' }}
            >
              <Trash2 size={12} /> Clear conversation
            </button>
          </div>
        )}
      </div>

      {/* Chat window */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <ChatWindow
          agent={activeAgent}
          messages={messages}
          sending={sending}
          onSend={sendMessage}
        />
      </div>
    </div>
  )
}
