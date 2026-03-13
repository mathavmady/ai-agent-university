import api from './api'

export const chatService = {
  sendMessage: (agentId, message) =>
    api.post('/chat', { agentId, message }),
}
