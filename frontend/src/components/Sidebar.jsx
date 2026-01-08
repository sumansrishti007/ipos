import React, { useState } from 'react'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '◎' },
  { id: 'applications', label: 'Applications', icon: '◈' },
  { id: 'skills', label: 'Skills', icon: '◇' },
  { id: 'tasks', label: 'Tasks', icon: '☐' },
  { id: 'log', label: 'Daily Log', icon: '◉' },
]

const styles = {
  sidebar: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '280px',
    height: '100vh',
    background: 'rgba(15, 23, 42, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRight: '1px solid rgba(148, 163, 184, 0.1)',
    padding: '32px 20px',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 100,
  },
  logo: {
    marginBottom: '48px',
    paddingLeft: '12px',
  },
  logoText: {
    fontSize: '1.75rem',
    fontWeight: 800,
    letterSpacing: '-0.03em',
    background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 50%, #8b5cf6 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  logoSubtext: {
    fontSize: '0.7rem',
    color: '#64748b',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    marginTop: '6px',
    fontWeight: 500,
  },
  nav: {
    flex: 1,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '14px 16px',
    marginBottom: '4px',
    borderRadius: '0.75rem',
    cursor: 'pointer',
    transition: 'all 150ms ease-out',
    color: '#94a3b8',
    fontSize: '0.925rem',
    fontWeight: 500,
    border: '1px solid transparent',
    position: 'relative',
  },
  navItemActive: {
    background: 'rgba(59, 130, 246, 0.1)',
    color: '#60a5fa',
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  navItemHover: {
    background: 'rgba(148, 163, 184, 0.08)',
    color: '#e5e7eb',
  },
  navIcon: {
    fontSize: '1.1rem',
    width: '24px',
    textAlign: 'center',
  },
  footer: {
    padding: '20px 12px',
    borderTop: '1px solid rgba(148, 163, 184, 0.1)',
  },
  streak: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    padding: '18px',
    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
    border: '1px solid rgba(59, 130, 246, 0.15)',
    borderRadius: '1rem',
    marginBottom: '16px',
  },
  streakNumber: {
    fontSize: '1.75rem',
    fontWeight: 700,
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  streakLabel: {
    fontSize: '0.75rem',
    color: '#94a3b8',
  },
  footerText: {
    fontSize: '0.7rem',
    color: '#64748b',
    textAlign: 'center',
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    top: '50%',
    transform: 'translateY(-50%)',
    width: '3px',
    height: '24px',
    background: 'linear-gradient(180deg, #3b82f6, #8b5cf6)',
    borderRadius: '0 4px 4px 0',
  },
}

function Sidebar({ activePage, setActivePage, streak }) {
  const [hoveredItem, setHoveredItem] = useState(null)

  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>
        <div style={styles.logoText}>IPOS</div>
        <div style={styles.logoSubtext}>Career Command Center</div>
      </div>

      <nav style={styles.nav}>
        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActivePage(item.id)}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
            style={{
              ...styles.navItem,
              ...(activePage === item.id ? styles.navItemActive : {}),
              ...(hoveredItem === item.id && activePage !== item.id ? styles.navItemHover : {}),
            }}
          >
            {activePage === item.id && <div style={styles.activeIndicator} />}
            <span style={styles.navIcon}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </nav>

      <div style={styles.footer}>
        <div style={styles.streak}>
          <span style={{ fontSize: '1.75rem' }}>🔥</span>
          <div>
            <div style={styles.streakNumber}>{streak}</div>
            <div style={styles.streakLabel}>Day Streak</div>
          </div>
        </div>
        <div style={styles.footerText}>
          Consistency beats intensity.
        </div>
      </div>
    </aside>
  )
}

export default Sidebar