import { useState, useCallback } from 'react'
import { chatService } from '../services/chatService'
import { generateId } from '../utils/helpers'

export function useChat(agentId) {
  const [messages, setMessages] = useState([])
  const [sending, setSending] = useState(false)

  const addMessage = (role, content, extra = {}) => {
    setMessages((prev) => [
      ...prev,
      {
        id: generateId(),
        role,
        content,
        timestamp: new Date().toISOString(),
        ...extra
      }
    ])
  }

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || !agentId) return

    addMessage('user', text)
    setSending(true)

    try {
      const data = await chatService.sendMessage(agentId, text)

      const reply =
        data?.response ||
        data?.message ||
        JSON.stringify(data)

      addMessage('assistant', reply, {
        actionExecuted: data?.actionExecuted,
        tableData: data?.data
      })

    } catch (error) {

      addMessage('assistant', `Error: ${error.message}`, {
        isError: true
      })

    } finally {
      setSending(false)
    }

  }, [agentId])

  const clearMessages = () => {
    setMessages([])
  }

  return {
    messages,
    sending,
    sendMessage,
    clearMessages
  }
}