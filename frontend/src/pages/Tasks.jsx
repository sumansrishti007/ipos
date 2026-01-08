import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Modal from '../components/Modal'
import { API_URL } from '../config'

function Tasks() {
  const [tasks, setTasks] = useState([])
  const [tab, setTab] = useState('pending')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium', due_date: '' })

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    const res = await axios.get(`${API_URL}/tasks`)
    setTasks(res.data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await axios.post(`${API_URL}/tasks`, form)
    setForm({ title: '', description: '', priority: 'medium', due_date: '' })
    setIsModalOpen(false)
    fetchTasks()
  }

  const handleComplete = async (id) => {
    await axios.patch(`${API_URL}/tasks/${id}/complete`)
    fetchTasks()
  }

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/tasks/${id}`)
    fetchTasks()
  }

  const filteredTasks = tasks.filter((t) =>
    tab === 'pending' ? t.status === 'pending' : t.status === 'completed'
  )

  const pendingCount = tasks.filter((t) => t.status === 'pending').length
  const completedCount = tasks.filter((t) => t.status === 'completed').length

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Tasks</h1>
        <p className="page-subtitle">Break it down. Get it done.</p>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '32px',
      }}>
        <div style={{
          display: 'flex',
          gap: '4px',
          background: 'rgba(15, 23, 42, 0.8)',
          padding: '4px',
          borderRadius: '0.75rem',
        }}>
          {['pending', 'completed'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '10px 20px',
                background: tab === t ? '#334155' : 'transparent',
                border: 'none',
                borderRadius: '0.5rem',
                color: tab === t ? '#e5e7eb' : '#94a3b8',
                fontSize: '0.9rem',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              {t === 'pending' ? `Pending (${pendingCount})` : `Completed (${completedCount})`}
            </button>
          ))}
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          + Add Task
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">{tab === 'pending' ? '✅' : '📋'}</div>
          <div className="empty-state-title">
            {tab === 'pending' ? 'All caught up!' : 'No completed tasks yet'}
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                opacity: task.status === 'completed' ? 0.5 : 1,
              }}
            >
              <div
                onClick={() => task.status !== 'completed' && handleComplete(task.id)}
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  border: `2px solid ${task.status === 'completed' ? '#22c55e' : '#334155'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  background: task.status === 'completed' ? '#22c55e' : 'transparent',
                  color: '#fff',
                  flexShrink: 0,
                }}
              >
                {task.status === 'completed' && '✓'}
              </div>
              
              <div style={{ flex: 1 }}>
                <div style={{
                  fontWeight: 600,
                  marginBottom: '4px',
                  textDecoration: task.status === 'completed' ? 'line-through' : 'none',
                }}>
                  {task.title}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'flex', gap: '12px' }}>
                  <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                  {task.due_date && <span>📅 {new Date(task.due_date).toLocaleDateString()}</span>}
                </div>
              </div>

              <button
                className="btn btn-ghost btn-sm"
                onClick={() => handleDelete(task.id)}
                style={{ color: '#ef4444' }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Task">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Task Title *</label>
            <input
              className="form-input"
              placeholder="What needs to be done?"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Priority</label>
            <select
              className="form-select"
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input
              className="form-input"
              type="date"
              value={form.due_date}
              onChange={(e) => setForm({ ...form, due_date: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Add Task
          </button>
        </form>
      </Modal>
    </div>
  )
}

export default Tasks