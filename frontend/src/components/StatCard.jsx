import React, { useState } from 'react'

const colorMap = {
  blue: { bg: 'rgba(59, 130, 246, 0.12)', color: '#60a5fa' },
  cyan: { bg: 'rgba(6, 182, 212, 0.12)', color: '#22d3ee' },
  violet: { bg: 'rgba(139, 92, 246, 0.12)', color: '#a78bfa' },
  green: { bg: 'rgba(34, 197, 94, 0.12)', color: '#4ade80' },
  yellow: { bg: 'rgba(250, 204, 21, 0.12)', color: '#fde047' },
  red: { bg: 'rgba(239, 68, 68, 0.12)', color: '#f87171' },
}

function StatCard({ icon, value, label, color = 'blue' }) {
  const [isHovered, setIsHovered] = useState(false)
  const colors = colorMap[color] || colorMap.blue

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(148, 163, 184, 0.15)',
        borderRadius: '1.25rem',
        padding: '24px',
        transition: 'all 220ms ease-out',
        transform: isHovered ? 'translateY(-4px)' : 'none',
        boxShadow: isHovered ? '0 20px 40px rgba(0, 0, 0, 0.2)' : 'none',
      }}
    >
      <div style={{
        width: '52px',
        height: '52px',
        borderRadius: '1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem',
        marginBottom: '18px',
        background: colors.bg,
      }}>
        {icon}
      </div>
      <div style={{
        fontSize: '2.75rem',
        fontWeight: 700,
        letterSpacing: '-0.03em',
        lineHeight: 1,
        marginBottom: '6px',
        color: colors.color,
      }}>
        {value}
      </div>
      <div style={{
        fontSize: '0.875rem',
        color: '#94a3b8',
        fontWeight: 500,
      }}>
        {label}
      </div>
    </div>
  )
}

export default StatCard