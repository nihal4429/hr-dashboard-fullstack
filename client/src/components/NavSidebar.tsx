import React from 'react';

export type NavKey =
  | 'Dashboard'
  | 'Compliance'
  | 'Scheduler'
  | 'Analytics'
  | 'Integrations'
  | 'Repository'
  | 'Workflows'
  | 'Member'
  | 'Inbox'
  | 'Messages';

interface NavSidebarProps {
  active: NavKey;
  onChange: (key: NavKey) => void;
}

const NavSidebar: React.FC<NavSidebarProps> = ({ active, onChange }) => {
  const renderItem = (label: NavKey, badge?: string) => {
    const isActive = active === label;
    return (
      <div
        className={isActive ? 'nav-item active' : 'nav-item'}
        onClick={() => onChange(label)}
      >
        <div className="nav-item-label">
          <span className="nav-item-dot" />
          <span>{label}</span>
        </div>
        {badge && <span style={{ fontSize: 11, color: '#9ca3af' }}>{badge}</span>}
      </div>
    );
  };

  return (
    <nav className="nav-sidebar">
      <div className="nav-logo">
        <div className="nav-logo-badge">C</div>
        <div className="nav-logo-text">CodeAuto</div>
      </div>

      <div>
        <div className="nav-section-title">General</div>
        {renderItem('Dashboard')}
        {renderItem('Compliance', '11')}
        {renderItem('Scheduler', '3')}
        {renderItem('Analytics')}
      </div>

      <div>
        <div className="nav-section-title">Automation</div>
        {renderItem('Integrations')}
        {renderItem('Repository')}
        {renderItem('Workflows')}
      </div>

      <div>
        <div className="nav-section-title">Resources</div>
        {renderItem('Member')}
        {renderItem('Inbox', '12')}
        {renderItem('Messages')}
      </div>

      <div className="nav-footer">
        <div className="nav-footer-item">
          <span>⚙️</span>
          <span>Settings</span>
        </div>
        <div className="nav-footer-item">
          <span>❔</span>
          <span>Help &amp; Support</span>
        </div>
      </div>
    </nav>
  );
};

export default NavSidebar;