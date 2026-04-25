import { useState } from 'react';
import { questionBank } from '../data/courseData';

const moduleLabels = {
  module1: 'Module 1: Preliminaries',
  module2: 'Module 2: Problem Solving',
  module3: 'Module 3: Knowledge Representation',
  module4: 'Module 4: Planning & Probability',
  module5: 'Module 5: Learning',
};

const moduleIcons = {
  module1: '🤖',
  module2: '🔍',
  module3: '🧠',
  module4: '📊',
  module5: '📈',
};

const questionTypeColors = {
  shortAnswer: { label: 'Short Answer (2–5 marks)', color: 'var(--accent-cyan-light)', bg: 'rgba(6,182,212,0.1)', border: 'rgba(6,182,212,0.25)' },
  longAnswer: { label: 'Long Answer (8–10 marks)', color: 'var(--accent-purple-light)', bg: 'rgba(124,58,237,0.1)', border: 'rgba(124,58,237,0.25)' },
  numerical: { label: 'Numerical Problems', color: 'var(--accent-green)', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' },
};

export default function QuestionBank() {
  const [activeModule, setActiveModule] = useState('all');
  const [activeType, setActiveType] = useState('all');
  const [search, setSearch] = useState('');

  const modules = Object.keys(questionBank);

  const totalQuestions = modules.reduce((acc, modKey) => {
    const mod = questionBank[modKey];
    return acc + (mod.shortAnswer?.length || 0) + (mod.longAnswer?.length || 0) + (mod.numerical?.length || 0);
  }, 0);

  const getModuleStats = (modKey) => {
    const mod = questionBank[modKey];
    return {
      short: mod.shortAnswer?.length || 0,
      long: mod.longAnswer?.length || 0,
      num: mod.numerical?.length || 0,
    };
  };

  const renderQuestions = (questions, typeKey, modLabel) => {
    if (!questions || questions.length === 0) return null;
    const typeInfo = questionTypeColors[typeKey];
    const filtered = questions.filter(q =>
      !search || q.toLowerCase().includes(search.toLowerCase())
    );
    if (filtered.length === 0) return null;

    return (
      <div className="question-type-section">
        <div
          className="type-label"
          style={{ background: typeInfo.bg, color: typeInfo.color, border: `1px solid ${typeInfo.border}` }}
        >
          {typeInfo.label} ({filtered.length})
        </div>
        {filtered.map((q, i) => (
          <div key={i} className="question-item">
            <span className="q-num" style={{ color: typeInfo.color }}>Q{i + 1}.</span>
            <span>{q}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-value">{totalQuestions}</div>
          <div className="stat-label">Total Questions</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--accent-cyan-light)' }}>
            {modules.reduce((acc, m) => acc + (questionBank[m].shortAnswer?.length || 0), 0)}
          </div>
          <div className="stat-label">Short Answer</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--accent-purple-light)' }}>
            {modules.reduce((acc, m) => acc + (questionBank[m].longAnswer?.length || 0), 0)}
          </div>
          <div className="stat-label">Long Answer</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--accent-green)' }}>
            {modules.reduce((acc, m) => acc + (questionBank[m].numerical?.length || 0), 0)}
          </div>
          <div className="stat-label">Numericals</div>
        </div>
      </div>

      {/* Search */}
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search questions..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {search && (
          <button onClick={() => setSearch('')} style={{ background:'none',border:'none',color:'var(--text-muted)',cursor:'pointer',fontSize:'14px'}}>✕</button>
        )}
      </div>

      {/* Module Filter */}
      <div style={{ marginBottom: '8px' }}>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
          Filter by Module
        </div>
        <div className="filter-tabs">
          <button
            className={`filter-tab ${activeModule === 'all' ? 'active' : ''}`}
            onClick={() => setActiveModule('all')}
          >🌐 All Modules</button>
          {modules.map(m => (
            <button
              key={m}
              className={`filter-tab ${activeModule === m ? 'active' : ''}`}
              onClick={() => setActiveModule(m)}
            >
              {moduleIcons[m]} {m.replace('module', 'M')}
            </button>
          ))}
        </div>
      </div>

      {/* Type Filter */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
          Filter by Type
        </div>
        <div className="filter-tabs">
          <button className={`filter-tab ${activeType === 'all' ? 'active' : ''}`} onClick={() => setActiveType('all')}>All Types</button>
          <button className={`filter-tab ${activeType === 'shortAnswer' ? 'active' : ''}`} onClick={() => setActiveType('shortAnswer')}>Short Answer</button>
          <button className={`filter-tab ${activeType === 'longAnswer' ? 'active' : ''}`} onClick={() => setActiveType('longAnswer')}>Long Answer</button>
          <button className={`filter-tab ${activeType === 'numerical' ? 'active' : ''}`} onClick={() => setActiveType('numerical')}>Numericals</button>
        </div>
      </div>

      {/* Questions */}
      {(activeModule === 'all' ? modules : [activeModule]).map(modKey => {
        const mod = questionBank[modKey];
        const stats = getModuleStats(modKey);
        const hasContent =
          (activeType === 'all' || activeType === 'shortAnswer') && mod.shortAnswer?.length > 0 ||
          (activeType === 'all' || activeType === 'longAnswer') && mod.longAnswer?.length > 0 ||
          (activeType === 'all' || activeType === 'numerical') && mod.numerical?.length > 0;

        if (!hasContent) return null;

        return (
          <div key={modKey} className="qbank-module">
            <div className="qbank-module-title">
              <span>{moduleIcons[modKey]}</span>
              <span>{moduleLabels[modKey]}</span>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '6px' }}>
                <span className="tag tag-cyan">{stats.short} Short</span>
                <span className="tag tag-purple">{stats.long} Long</span>
                <span className="tag tag-green">{stats.num} Num</span>
              </div>
            </div>

            {(activeType === 'all' || activeType === 'shortAnswer') &&
              renderQuestions(mod.shortAnswer, 'shortAnswer', modKey)}
            {(activeType === 'all' || activeType === 'longAnswer') &&
              renderQuestions(mod.longAnswer, 'longAnswer', modKey)}
            {(activeType === 'all' || activeType === 'numerical') &&
              renderQuestions(mod.numerical, 'numerical', modKey)}
          </div>
        );
      })}
    </div>
  );
}
