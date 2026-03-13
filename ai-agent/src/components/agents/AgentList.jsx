import React from 'react'
import AgentCard from './AgentCard'
import Loader from '../common/Loader'
import { Bot, PlusCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function AgentList({ agents, loading, error }) {

  const navigate = useNavigate()

  if (loading)
    return (
      <div style={{
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        gap:20,
        padding:'70px'
      }}>
        <Loader size={42}/>
        <p style={{color:'var(--text-muted)'}}>
          Loading AI agents...
        </p>
      </div>
    )

  if (error)
    return (
      <div style={{
        padding:30,
        borderRadius:14,
        background:'rgba(252,129,129,0.08)',
        border:'1px solid rgba(252,129,129,0.25)',
        textAlign:'center'
      }}>
        Failed to load agents: {error}
      </div>
    )

  if (agents.length === 0)
    return (
      <div style={{
        textAlign:'center',
        padding:'70px 20px'
      }}>
        <Bot size={42}/>
        <h3>No agents yet</h3>

        <button
          onClick={()=>navigate('/agents/create')}
          style={{
            marginTop:16,
            padding:'12px 22px',
            borderRadius:10,
            border:'none',
            background:'linear-gradient(90deg,#63b3ed,#7f9cf5)',
            color:'#fff',
            fontWeight:600,
            cursor:'pointer'
          }}
        >
          <PlusCircle size={16}/>
          Create Agent
        </button>
      </div>
    )

  return (
    <div style={{
      display:'grid',
      gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',
      gap:20
    }}>
      {agents.map((agent,i)=>(
        <AgentCard key={agent.id || agent.agentId} agent={agent} index={i}/>
      ))}
    </div>
  )

}