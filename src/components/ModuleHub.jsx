import { useState } from 'react';
import { modules } from '../data/courseData';

const moduleColors = [
  { accent: '#7c3aed', light: '#a78bfa', bg: 'rgba(124,58,237,0.1)' },
  { accent: '#06b6d4', light: '#67e8f9', bg: 'rgba(6,182,212,0.1)' },
  { accent: '#ec4899', light: '#f9a8d4', bg: 'rgba(236,72,153,0.1)' },
  { accent: '#10b981', light: '#6ee7b7', bg: 'rgba(16,185,129,0.1)' },
  { accent: '#f59e0b', light: '#fcd34d', bg: 'rgba(245,158,11,0.1)' },
];

function TopicCard({ topic, index, color }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className="topic-card" style={{ borderColor: open ? `${color.accent}40` : '' }}>
      <div
        className="topic-card-header"
        onClick={() => setOpen(!open)}
      >
        <div
          className="topic-number"
          style={{ background: `linear-gradient(135deg, ${color.accent}, ${color.light})` }}
        >
          {index + 1}
        </div>
        <div className="topic-title">{topic.heading}</div>
        <div className={`collapse-icon ${open ? 'open' : ''}`}>▼</div>
      </div>

      {open && (
        <div className="topic-body">
          <div className="section-divider" style={{ marginTop: 0, marginBottom: '12px' }} />
          {topic.content.map((line, i) => {
            if (!line) return <div key={i} className="content-line blank" />;

            // Code-like patterns
            if (
              line.includes('←') || line.includes('→') ||
              line.trim().startsWith('function ') ||
              line.trim().startsWith('if ') ||
              line.trim().startsWith('return ') ||
              (line.includes('(') && line.includes(')') && (line.includes('∧') || line.includes('∨') || line.includes('¬')))
            ) {
              return (
                <div key={i} className="code-block">{line}</div>
              );
            }

            // Section headers (numbered like "1.", "2.", "3.")
            if (/^\d+\.\s/.test(line.trim()) && line.trim().length < 80) {
              return (
                <div key={i} className="content-line" style={{ color: color.light, fontWeight: 600, marginTop: '8px' }}>
                  {line}
                </div>
              );
            }

            // Highlighted box for important notes
            if (line.startsWith('  ') && (line.includes(':') || line.includes('='))) {
              return (
                <div key={i} className="content-line" style={{ paddingLeft: '16px', borderLeft: `2px solid ${color.accent}40`, marginLeft: '8px', color: 'var(--text-secondary)' }}>
                  {line.trim()}
                </div>
              );
            }

            return (
              <div key={i} className="content-line">{line}</div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ModuleHub({ activeModule, setActiveModule }) {
  const module = modules.find(m => m.id === activeModule);
  const color = moduleColors[activeModule - 1];

  if (!module) return null;

  return (
    <div>
      {/* Module Selector Tabs */}
      <div className="filter-tabs" style={{ marginBottom: '24px' }}>
        {modules.map((m, idx) => (
          <button
            key={m.id}
            className={`filter-tab ${activeModule === m.id ? 'active' : ''}`}
            style={activeModule === m.id ? {
              background: `${moduleColors[idx].bg}`,
              borderColor: `${moduleColors[idx].accent}60`,
              color: moduleColors[idx].light,
            } : {}}
            onClick={() => setActiveModule(m.id)}
          >
            Module {m.id}
          </button>
        ))}
      </div>

      {/* Stats row */}
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-value" style={{ background: `linear-gradient(135deg, ${color.accent}, ${color.light})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {module.lectures}
          </div>
          <div className="stat-label">Lectures</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ background: `linear-gradient(135deg, ${color.accent}, ${color.light})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {module.topics.length}
          </div>
          <div className="stat-label">Topics</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ background: `linear-gradient(135deg, ${color.accent}, ${color.light})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {module.topics.reduce((acc, t) => acc + t.content.filter(l => l).length, 0)}
          </div>
          <div className="stat-label">Key Points</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ background: `linear-gradient(135deg, ${color.accent}, ${color.light})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            M{module.id}
          </div>
          <div className="stat-label">Module</div>
        </div>
      </div>

      {/* Module Overview */}
      <div
        className="module-overview"
        style={{
          background: `linear-gradient(135deg, ${color.accent}18, transparent)`,
          borderColor: `${color.accent}35`,
        }}
      >
        <h2 style={{ color: color.light }}>{module.title}</h2>
        <div className="module-meta" style={{ marginTop: '10px' }}>
          <span className="meta-pill" style={{ background: `${color.bg}`, borderColor: `${color.accent}40`, color: color.light }}>
            📖 {module.lectures} Lectures
          </span>
          <span className="meta-pill" style={{ background: `${color.bg}`, borderColor: `${color.accent}40`, color: color.light }}>
            📋 Syllabus
          </span>
        </div>
        <p style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          <strong style={{ color: color.light }}>Topics Covered: </strong>{module.syllabus}
        </p>
      </div>

      {/* Topics */}
      <div>
        {module.topics.map((topic, i) => (
          <TopicCard key={i} topic={topic} index={i} color={color} />
        ))}
      </div>
    </div>
  );
}
