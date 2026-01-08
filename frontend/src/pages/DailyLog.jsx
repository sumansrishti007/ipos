import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { API_URL } from '../config'

const moods = [
  { id: 'great', emoji: '😊', label: 'Great' },
  { id: 'okay', emoji: '😐', label: 'Okay' },
  { id: 'tired', emoji: '😴', label: 'Tired' },
  { id: 'stressed', emoji: '😰', label: 'Stressed' },
]

function DailyLog() {
  const [logs, setLogs] = useState([])
  const [todayLog, setTodayLog] = useState(null)
  const [form, setForm] = useState({ hours_spent: '', tasks_completed: '', notes: '', mood: 'okay' })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetchLogs()
    fetchTodayLog()
  }, [])

  const fetchLogs = async () => {
    const res = await axios.get(`${API_URL}/logs`)
    setLogs(res.data)
  }

  const fetchTodayLog = async () => {
    const res = await axios.get(`${API_URL}/logs/today`)
    if (res.data) {
      setTodayLog(res.data)
      setForm({
        hours_spent: res.data.hours_spent || '',
        tasks_completed: res.data.tasks_completed || '',
        notes: res.data.notes || '',
        mood: res.data.mood || 'okay',
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await axios.post(`${API_URL}/logs`, form)
    setSaved(true)
    fetchLogs()
    fetchTodayLog()
    setTimeout(() => setSaved(false), 3000)
  }

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  const moodEmojis = { great: '😊', okay: '😐', tired: '😴', stressed: '😰' }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Daily Log</h1>
        <p className="page-subtitle">Reflection builds momentum.</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px',
      }}>
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '24px' }}>
            📅 {today}
          </h3>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '24px' }}>
              <label className="form-label">How are you feeling?</label>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '12px',
              }}>
                {moods.map((mood) => (
                  <div
                    key={mood.id}
                    onClick={() => setForm({ ...form, mood: mood.id })}
                    style={{
                      padding: '16px',
                      background: form.mood === mood.id ? 'rgba(59, 130, 246, 0.15)' : '#1e293b',
                      border: `2px solid ${form.mood === mood.id ? '#3b82f6' : 'rgba(148, 163, 184, 0.1)'}`,
                      borderRadius: '0.75rem',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 150ms ease-out',
                    }}
                  >
                    <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{mood.emoji}</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{mood.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
              <div style={{ flex: 1 }}>
                <label className="form-label">Hours worked</label>
                <input
                  className="form-input"
                  type="number"
                  step="0.5"
                  min="0"
                  placeholder="0"
                  value={form.hours_spent}
                  onChange={(e) => setForm({ ...form, hours_spent: e.target.value })}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label className="form-label">Tasks completed</label>
                <input
                  className="form-input"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={form.tasks_completed}
                  onChange={(e) => setForm({ ...form, tasks_completed: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">What did you work on?</label>
              <textarea
                className="form-textarea"
                placeholder="Summarize your day..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {todayLog ? 'Update Log' : 'Save Log'}
            </button>

            {saved && (
              <div style={{
                padding: '16px',
                background: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.2)',
                borderRadius: '0.75rem',
                color: '#22c55e',
                textAlign: 'center',
                marginTop: '16px',
              }}>
                ✓ Log saved!
              </div>
            )}
          </form>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '24px' }}>
            📊 History
          </h3>

          {logs.length === 0 ? (
            <div className="empty-state" style={{ padding: '40px 20px' }}>
              <div className="empty-state-icon">📝</div>
              <div className="empty-state-title">No logs yet</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '400px', overflowY: 'auto' }}>
              {logs.slice(0, 14).map((log) => (
                <div key={log.id} style={{
                  background: '#1e293b',
                  borderRadius: '0.75rem',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                      {new Date(log.log_date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.85rem', color: '#94a3b8' }}>
                    <span>{log.hours_spent || 0}h</span>
                    <span>{log.tasks_completed || 0} tasks</span>
                    <span style={{ fontSize: '1.2rem' }}>{moodEmojis[log.mood] || '😐'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DailyLog