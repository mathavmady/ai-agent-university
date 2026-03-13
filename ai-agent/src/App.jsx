import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AgentProvider } from './context/AgentContext'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <BrowserRouter>
      <AgentProvider>
        <AppRoutes />
      </AgentProvider>
    </BrowserRouter>
  )
}
