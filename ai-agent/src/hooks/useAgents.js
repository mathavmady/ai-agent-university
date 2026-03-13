import { useEffect, useRef } from 'react'
import { useAgentContext } from '../context/AgentContext'

export function useAgents() {
  const ctx = useAgentContext()
  const fetched = useRef(false)

  useEffect(() => {
    if (!fetched.current) {
      ctx.fetchAgents()
      fetched.current = true
    }
  }, [ctx])

  return ctx
}