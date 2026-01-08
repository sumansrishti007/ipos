import React from 'react'
import StatCard from '../components/StatCard'

function Dashboard({ stats, streak, recentApplications, onNavigate }) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="animate-fade-in">
      <div style={{
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.12) 0%, rgba(139, 92, 246, 0.12) 100%)',
        border: '1px solid rgba(59, 130, 246, 0.15)',
        borderRadius: '1.5rem',
        padding: '48px',
        marginBottom: '48px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          fontSize: '0.85rem',
          color: '#64748b',
          fontFamily: "'JetBrains Mono', monospace",
          marginBottom: '16px',
        }}>
          {today}
        </div>
        <h1 style={{
          fontSize: '2.25rem',
          fontWeight: 700,
          marginBottom: '10px',
        }}>
          {getGreeting()} 👋
        </h1>
        <p style={{
          color: '#94a3b8',
          fontSize: '1.05rem',
          marginBottom: '28px',
        }}>
          {streak > 0
            ? `${streak} day streak and counting. Keep building momentum.`
            : "Every journey starts with day one. Let's go."}
        </p>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => onNavigate('applications')}>
            + New Application
          </button>
          <button className="btn btn-secondary" onClick={() => onNavigate('log')}>
            📝 Log Today
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '48px' }}>
        <h2 style={{
          fontSize: '0.8rem',
          fontWeight: 600,
          color: '#64748b',
          marginBottom: '20px',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}>
          ◎ Overview
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
        }}>
          <StatCard icon="🔥" value={streak} label="Day Streak" color="violet" />
          <StatCard icon="📄" value={stats.total || 0} label="Applications" color="blue" />
          <StatCard icon="💬" value={stats.interview || 0} label="Interviews" color="cyan" />
          <StatCard icon="✓" value={stats.offer || 0} label="Offers" color="green" />
        </div>
      </div>

      <div style={{ marginBottom: '48px' }}>
        <h2 style={{
          fontSize: '0.8rem',
          fontWeight: 600,
          color: '#64748b',
          marginBottom: '20px',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}>
          ◈ Status Breakdown
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
        }}>
          <StatCard icon="📨" value={stats.applied || 0} label="Applied" color="blue" />
          <StatCard icon="👻" value={stats.ghosted || 0} label="Ghosted" color="yellow" />
          <StatCard icon="✗" value={stats.rejected || 0} label="Rejected" color="red" />
        </div>
      </div>

      {recentApplications && recentApplications.length > 0 && (
        <div>
          <h2 style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: '#64748b',
            marginBottom: '20px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}>
            ◇ Recent Applications
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentApplications.slice(0, 5).map((app) => (
              <div
                key={app.id}
                style={{
                  background: 'rgba(15, 23, 42, 0.8)',
                  border: '1px solid rgba(148, 163, 184, 0.15)',
                  borderRadius: '1rem',
                  padding: '18px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transition: 'all 150ms ease-out',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{app.company}</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{app.role}</div>
                </div>
                <span className={`badge badge-${app.status}`}>{app.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard