import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { API_URL } from './config'

import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Applications from './pages/Applications'
import Skills from './pages/Skills'
import Tasks from './pages/Tasks'
import DailyLog from './pages/DailyLog'

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [stats, setStats] = useState({})
  const [streak, setStreak] = useState(0)
  const [recentApplications, setRecentApplications] = useState([])

  useEffect(() => {
    fetchData()
  }, [activePage])

  const fetchData = async () => {
    try {
      const [statsRes, streakRes, appsRes] = await Promise.all([
        axios.get(`${API_URL}/applications/stats/summary`),
        axios.get(`${API_URL}/logs/streak`),
        axios.get(`${API_URL}/applications`),
      ])
      setStats(statsRes.data)
      setStreak(streakRes.data.streak)
      setRecentApplications(appsRes.data)
    } catch (err) {
      console.log('Error fetching data:', err)
    }
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard stats={stats} streak={streak} recentApplications={recentApplications} onNavigate={setActivePage} />
      case 'applications':
        return <Applications />
      case 'skills':
        return <Skills />
      case 'tasks':
        return <Tasks />
      case 'log':
        return <DailyLog />
      default:
        return <Dashboard stats={stats} streak={streak} onNavigate={setActivePage} />
    }
  }

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} setActivePage={setActivePage} streak={streak} />
      <main className="main-content">{renderPage()}</main>
    </div>
  )
}

export default App