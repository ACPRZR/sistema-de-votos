import { useState } from 'react'
import VoterPage from './pages/VoterPage'
import AdminPage from './pages/AdminPage'

function App() {
  // Simple routing for demo
  const [path] = useState(window.location.pathname)

  if (path === '/admin') {
    return <AdminPage />
  }

  return <VoterPage />
}

export default App
