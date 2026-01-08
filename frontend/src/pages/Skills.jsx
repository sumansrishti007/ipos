import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Modal from '../components/Modal'
import { API_URL } from '../config'

const categoryIcons = {
  frontend: '🎨',
  backend: '⚙️',
  database: '🗄️',
  devops: '🚀',
  mobile: '📱',
  design: '✨',
  other: '💡',
}

function Skills() {
  const [skills, setSkills] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState({ name: '', level: 'beginner', category: 'other' })

  useEffect(() => {
    fetchSkills()
  }, [])

  const fetchSkills = async () => {
    try {
      const res = await axios.get(`${API_URL}/skills`)
      setSkills(res.data)
    } catch (err) {
      console.error('Error:', err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await axios.post(`${API_URL}/skills`, form)
    setForm({ name: '', level: 'beginner', category: 'other' })
    setIsModalOpen(false)
    fetchSkills()
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this skill?')) {
      await axios.delete(`${API_URL}/skills/${id}`)
      fetchSkills()
    }
  }

  const levelMap = { beginner: 1, intermediate: 2, advanced: 3 }

  const groupedSkills = skills.reduce((acc, skill) => {
    const cat = skill.category || 'other'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(skill)
    return acc
  }, {})

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Skills</h1>
        <p className="page-subtitle">Know what you have. Know what you need.</p>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '32px',
      }}>
        <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          {skills.length} skills tracked
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          + Add Skill
        </button>
      </div>

      {skills.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎯</div>
          <div className="empty-state-title">No skills added</div>
          <div className="empty-state-text">
            Add your skills to track your growth.
          </div>
        </div>
      ) : (
        Object.entries(groupedSkills).map(([category, categorySkills]) => (
          <div key={category} style={{ marginBottom: '32px' }}>
            <h3 style={{ 
              fontSize: '0.9rem', 
              color: '#64748b', 
              marginBottom: '16px',
              textTransform: 'capitalize',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span>{categoryIcons[category] || '💡'}</span>
              {category}
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '16px',
            }}>
              {categorySkills.map((skill) => (
                <div key={skill.id} className="card" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      background: 'rgba(59, 130, 246, 0.15)',
                    }}>
                      {categoryIcons[skill.category] || '💡'}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, marginBottom: '4px' }}>{skill.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          {[1, 2, 3].map((i) => (
                            <div
                              key={i}
                              style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: i <= (levelMap[skill.level] || 1) ? '#3b82f6' : '#334155',
                              }}
                            />
                          ))}
                        </div>
                        <span>{skill.level}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleDelete(skill.id)}
                    style={{ color: '#ef4444' }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Skill">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Skill Name *</label>
            <input
              className="form-input"
              placeholder="e.g., React, Python"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Level</label>
            <select
              className="form-select"
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="database">Database</option>
              <option value="devops">DevOps</option>
              <option value="mobile">Mobile</option>
              <option value="design">Design</option>
              <option value="other">Other</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Add Skill
          </button>
        </form>
      </Modal>
    </div>
  )
}

export default Skills