import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Modal from '../components/Modal'
import { API_URL } from '../config'

function Applications() {
  const [applications, setApplications] = useState([])
  const [filter, setFilter] = useState('all')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingApp, setEditingApp] = useState(null)
  const [form, setForm] = useState({
    company: '', role: '', status: 'applied', job_link: '', notes: ''
  })

  useEffect(() => {
    fetchApplications()
  }, [])

  const fetchApplications = async () => {
    try {
      const res = await axios.get(`${API_URL}/applications`)
      setApplications(res.data)
    } catch (err) {
      console.error('Error fetching applications:', err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingApp) {
        await axios.put(`${API_URL}/applications/${editingApp.id}`, form)
      } else {
        await axios.post(`${API_URL}/applications`, form)
      }
      setForm({ company: '', role: '', status: 'applied', job_link: '', notes: '' })
      setIsModalOpen(false)
      setEditingApp(null)
      fetchApplications()
    } catch (err) {
      console.error('Error saving application:', err)
    }
  }

  const handleEdit = (app) => {
    setEditingApp(app)
    setForm(app)
    setIsModalOpen(true)
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this application?')) {
      await axios.delete(`${API_URL}/applications/${id}`)
      fetchApplications()
    }
  }

  const filteredApps = filter === 'all' 
    ? applications 
    : applications.filter(app => app.status === filter)

  const statusOptions = ['all', 'applied', 'interview', 'offer', 'rejected', 'ghosted']

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Applications</h1>
        <p className="page-subtitle">Track every opportunity. Leave nothing to chance.</p>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '32px',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {statusOptions.map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              style={{
                padding: '8px 16px',
                background: filter === status ? 'rgba(59, 130, 246, 0.15)' : 'rgba(15, 23, 42, 0.8)',
                border: `1px solid ${filter === status ? 'rgba(59, 130, 246, 0.3)' : 'rgba(148, 163, 184, 0.15)'}`,
                borderRadius: '20px',
                color: filter === status ? '#60a5fa' : '#94a3b8',
                fontSize: '0.85rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 150ms ease-out',
              }}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingApp(null)
            setForm({ company: '', role: '', status: 'applied', job_link: '', notes: '' })
            setIsModalOpen(true)
          }}
        >
          + Add Application
        </button>
      </div>

      {filteredApps.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <div className="empty-state-title">No applications yet</div>
          <div className="empty-state-text">
            Start adding applications to track your job search progress.
          </div>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '20px',
        }}>
          {filteredApps.map((app) => (
            <div key={app.id} className="card">
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                marginBottom: '16px',
              }}>
                <div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '4px' }}>
                    {app.company}
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{app.role}</div>
                </div>
                <span className={`badge badge-${app.status}`}>{app.status}</span>
              </div>
              
              {app.notes && (
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
                  {app.notes}
                </p>
              )}
              
              <div style={{
                display: 'flex',
                gap: '16px',
                fontSize: '0.8rem',
                color: '#64748b',
                marginTop: '16px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(148, 163, 184, 0.1)',
              }}>
                {app.applied_date && (
                  <span>Applied: {new Date(app.applied_date).toLocaleDateString()}</span>
                )}
                {app.job_link && (
                  <a href={app.job_link} target="_blank" rel="noopener noreferrer" className="link">
                    View Job ↗
                  </a>
                )}
              </div>
              
              <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(app)}>
                  Edit
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(app.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingApp(null); }}
        title={editingApp ? 'Edit Application' : 'New Application'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Company *</label>
            <input
              className="form-input"
              placeholder="e.g., Google"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Role *</label>
            <input
              className="form-input"
              placeholder="e.g., Software Engineer Intern"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              className="form-select"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
              <option value="ghosted">Ghosted</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Job Link</label>
            <input
              className="form-input"
              placeholder="https://..."
              value={form.job_link}
              onChange={(e) => setForm({ ...form, job_link: e.target.value })}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea
              className="form-textarea"
              placeholder="Any notes..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            {editingApp ? 'Save Changes' : 'Add Application'}
          </button>
        </form>
      </Modal>
    </div>
  )
}

export default Applications