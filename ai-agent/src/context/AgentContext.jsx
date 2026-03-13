import React, { createContext, useContext, useState, useCallback } from 'react'
import { agentService } from '../services/agentService'

const AgentContext = createContext(null)

export function AgentProvider({ children }) {
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [activeAgent, setActiveAgent] = useState(null)

  const fetchAgents = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await agentService.getAll()
      const list = Array.isArray(data) ? data : data.agents || []
      setAgents(list)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const createAgent = useCallback(async (purpose) => {
    const data = await agentService.create(purpose)
    const agent = data.agent || data
    setAgents((prev) => [...prev, agent])
    return agent
  }, [])

  const deleteAgent = useCallback(async (id) => {
    await agentService.delete(id)
    setAgents((prev) => prev.filter((a) => (a.id || a.agentId) !== id))
    if ((activeAgent?.id || activeAgent?.agentId) === id) setActiveAgent(null)
  }, [activeAgent])

  return (
    <AgentContext.Provider value={{
      agents, loading, error,
      activeAgent, setActiveAgent,
      fetchAgents, createAgent, deleteAgent,
    }}>
      {children}
    </AgentContext.Provider>
  )
}

export const useAgentContext = () => {
  const ctx = useContext(AgentContext)
  if (!ctx) throw new Error('useAgentContext must be inside AgentProvider')
  return ctx
}
