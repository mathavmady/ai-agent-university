import api from './api'

export const agentService = {
  getAll: () => api.get('/agents'),
  create: (purpose) => api.post('/agents', { purpose }),
  update: (id, data) => api.put(`/agents/${id}`, data),
  delete: (id) => api.delete(`/agents/${id}`),
}
