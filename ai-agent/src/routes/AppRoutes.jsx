import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Sidebar from '../components/layout/Sidebar'
import Footer from '../components/layout/Footer'
import Dashboard from '../pages/Dashboard'
import AgentsPage from '../pages/AgentsPage'
import CreateAgentPage from '../pages/CreateAgentPage'
import ChatPage from '../pages/ChatPage'

function Layout({ children, noFooter = false }) {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <Sidebar />
      <main style={{
        marginLeft: 'var(--sidebar-width)',
        marginTop: 'var(--nav-height)',
        minHeight: `calc(100vh - var(--nav-height))`,
      }}>
        {children}
      </main>
      {!noFooter && <Footer />}
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout><Dashboard /></Layout>} />
      <Route path="/agents" element={<Layout><AgentsPage /></Layout>} />
      <Route path="/agents/create" element={<Layout><CreateAgentPage /></Layout>} />
      <Route path="/chat" element={
        <div style={{ minHeight: '100vh' }}>
          <Navbar />
          <Sidebar />
          <main style={{
            marginLeft: 'var(--sidebar-width)',
            marginTop: 'var(--nav-height)',
            height: `calc(100vh - var(--nav-height))`,
            overflow: 'hidden',
          }}>
            <ChatPage />
          </main>
        </div>
      } />
    </Routes>
  )
}
//main