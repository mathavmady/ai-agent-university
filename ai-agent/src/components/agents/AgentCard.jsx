import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MessageSquare, Trash2, GraduationCap, FileText, CalendarCheck, BarChart3, Bot, Users } from 'lucide-react'
import { getDomainConfig } from '../../utils/helpers'
import { useAgentContext } from '../../context/AgentContext'
import Modal from '../common/Modal'
import Button from '../common/Button'

const domainIcons = {
  student: GraduationCap,
  exam: FileText,
  attendance: CalendarCheck,
  analytics: BarChart3,
  faculty: Users,
}

export default function AgentCard({ agent, index = 0 }) {

  const { deleteAgent, setActiveAgent } = useAgentContext()
  const navigate = useNavigate()

  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const id = agent.id || agent.agentId
  const name = agent.name || agent.agentName
  const cfg = getDomainConfig(agent.domain)
  const Icon = domainIcons[agent.domain?.toLowerCase()] || Bot
  const actions = agent.allowedActions || []

  const handleChat = () => {
    setActiveAgent(agent)
    navigate('/chat')
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteAgent(id)
    } finally {
      setDeleting(false)
      setConfirmDelete(false)
    }
  }

  return (
    <>
      <div
        style={{
          animation: `fadeUp 0.5s ease ${index * 0.06}s forwards`,
          opacity: 0,

          background: 'linear-gradient(145deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 16,
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          position: 'relative',
          overflow: 'hidden',
          transition: 'all .25s ease'
        }}

        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-6px)'
          e.currentTarget.style.boxShadow = `0 20px 45px ${cfg.color}20`
          e.currentTarget.style.borderColor = cfg.color + '44'
        }}

        onMouseLeave={e => {
          e.currentTarget.style.transform = 'none'
          e.currentTarget.style.boxShadow = 'none'
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
        }}
      >

        {/* Gradient glow */}
        <div style={{
          position: 'absolute',
          top: -30,
          right: -30,
          width: 120,
          height: 120,
          background: `radial-gradient(circle, ${cfg.color}20 0%, transparent 70%)`,
          pointerEvents: 'none'
        }} />

        {/* Header */}

        <div style={{ display: 'flex', gap: 12 }}>

          <div style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: cfg.bg,
            border: `1px solid ${cfg.color}33`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Icon size={18} color={cfg.color}/>
          </div>

          <div style={{ flex: 1 }}>

            <h3 style={{
              fontWeight: 700,
              fontSize: 15,
              color: 'var(--text-primary)',
              marginBottom: 4
            }}>
              {name}
            </h3>

            <span style={{
              padding: '3px 10px',
              borderRadius: 20,
              background: cfg.bg,
              border: `1px solid ${cfg.color}30`,
              fontSize: 11,
              fontWeight: 600,
              color: cfg.color
            }}>
              {cfg.label}
            </span>

          </div>

          <span style={{
            fontSize: 10,
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)'
          }}>
            #{String(id).slice(-4)}
          </span>

        </div>

        {/* Description */}

        <p style={{
          fontSize: 13,
          color: 'var(--text-secondary)',
          lineHeight: 1.6
        }}>
          {agent.description?.slice(0,100)}
        </p>

        {/* Actions chips */}

        {actions.length > 0 && (
          <div style={{
            display:'flex',
            flexWrap:'wrap',
            gap:6
          }}>
            {actions.slice(0,4).map(a=>(
              <span key={a} style={{
                padding:'4px 8px',
                borderRadius:6,
                background:'rgba(255,255,255,0.04)',
                border:'1px solid rgba(255,255,255,0.06)',
                fontSize:11,
                fontFamily:'var(--font-mono)',
                color:'var(--text-muted)'
              }}>
                {a}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}

        <div style={{display:'flex',gap:8}}>

          <button
            onClick={handleChat}
            style={{
              flex:1,
              padding:'9px 14px',
              borderRadius:10,
              border:`1px solid ${cfg.color}40`,
              background:cfg.bg,
              color:cfg.color,
              fontWeight:600,
              fontSize:13,
              display:'flex',
              justifyContent:'center',
              alignItems:'center',
              gap:6,
              cursor:'pointer',
              transition:'all .2s'
            }}
          >
            <MessageSquare size={14}/>
            Chat
          </button>

          <button
            onClick={()=>setConfirmDelete(true)}
            style={{
              width:40,
              borderRadius:10,
              border:'1px solid rgba(255,255,255,0.08)',
              background:'transparent',
              color:'var(--text-muted)',
              cursor:'pointer'
            }}
          >
            <Trash2 size={14}/>
          </button>

        </div>
      </div>

      <Modal open={confirmDelete} onClose={()=>setConfirmDelete(false)} title="Delete Agent">

        <p style={{marginBottom:20}}>
          Delete <strong>{name}</strong> ?
        </p>

        <div style={{display:'flex',gap:10,justifyContent:'flex-end'}}>
          <Button variant="ghost" onClick={()=>setConfirmDelete(false)}>
            Cancel
          </Button>

          <Button
            variant="danger"
            loading={deleting}
            onClick={handleDelete}
          >
            Delete
          </Button>
        </div>

      </Modal>
    </>
  )
}