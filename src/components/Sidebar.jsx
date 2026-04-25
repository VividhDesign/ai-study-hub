import { modules } from '../data/courseData';

const navItems = [
  { id: 'module',  icon: '📚', label: 'Module Learning Hub', badge: '5' },
  { id: 'theory', icon: '🔬', label: 'Theory & Numericals', badge: '11' },
  { id: 'qbank',  icon: '🗂️', label: 'Question Bank',       badge: '90+' },
  { id: 'mock',   icon: '📝', label: 'Mock Papers (50M)',   badge: '3' },
];

const moduleColors = ['#7c3aed','#06b6d4','#ec4899','#10b981','#f59e0b'];

export default function Sidebar({ activeTab, activeModule, onNavigate, isOpen, isDark, onToggleTheme }) {
  return (
    <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Header */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon float-anim">🧠</div>
          <div>
            <div className="logo-text">AI Study Hub</div>
          </div>
        </div>
        <div className="logo-sub">Modern Artificial Intelligence</div>
        <div className="course-badge">
          <span>🎓</span>
          <span>AI307 — B.Tech CSE/IT/AIML</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="nav-section">
        <div className="nav-section-label">Navigation</div>
        {navItems.map(item => (
          <div key={item.id}>
            <div
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              <span className="nav-badge">{item.badge}</span>
            </div>

            {/* Sub-items for Module Hub */}
            {item.id === 'module' && activeTab === 'module' && (
              <div className="nav-sub-items">
                {modules.map((mod, idx) => (
                  <div
                    key={mod.id}
                    className={`nav-sub-item ${activeModule === mod.id ? 'active' : ''}`}
                    onClick={() => onNavigate('module', mod.id)}
                  >
                    <div
                      className="module-dot"
                      style={{ background: moduleColors[idx] }}
                    />
                    <span>Module {mod.id}</span>
                    <span style={{ marginLeft: 'auto', fontSize: '10px', opacity: 0.6 }}>
                      {mod.lectures}L
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Theme Toggle */}
      <div className="theme-toggle-wrap">
        <span className="theme-toggle-label">
          {isDark ? '🌙' : '☀️'}
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </span>
        <label className="theme-toggle-switch" title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
          <input
            type="checkbox"
            checked={!isDark}
            onChange={onToggleTheme}
          />
          <span className="theme-toggle-slider" />
        </label>
      </div>

      {/* Quick Stats */}
      <div className="nav-section" style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
        <div className="nav-section-label">Course Stats</div>
        <div style={{ padding: '0 8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px' }}>
            <span style={{ color: 'var(--text-muted)' }}>Total Lectures</span>
            <span style={{ color: 'var(--accent-purple-light)', fontWeight: 700 }}>40</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px' }}>
            <span style={{ color: 'var(--text-muted)' }}>Modules</span>
            <span style={{ color: 'var(--accent-cyan-light)', fontWeight: 700 }}>5</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '12px' }}>
            <span style={{ color: 'var(--text-muted)' }}>Credits</span>
            <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>L:3 T:0 P:0</span>
          </div>
          <div className="progress-bar-wrapper">
            <div className="progress-bar-fill" style={{ width: '100%' }} />
          </div>
          <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px', textAlign: 'center' }}>
            All content loaded ✓
          </div>
        </div>
      </div>
    </nav>
  );
}
