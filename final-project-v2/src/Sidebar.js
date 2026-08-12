import React from 'react';
import './layout.css';

const NAV_ITEMS = [
  { key: 'report', label: 'Report', icon: '🚩' },
  { key: 'review', label: 'Case Review', icon: '📋' },
];

export default function Sidebar({ active, onNavigate, onLogout }) {
  return (
    <div className="sidebar">
      <p className="sidebar-title">Child Rights Platform</p>

      <div className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <div
            key={item.key}
            className={
              'sidebar-item' + (active === item.key ? ' active' : '')
            }
            onClick={() => onNavigate(item.key)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>

      <div className="sidebar-footer" onClick={onLogout}>
        <span className="sidebar-icon">↩</span>
        Sign out
      </div>
    </div>
  );
}
