import { useState } from 'react';
import { theoryAndNumericals } from '../data/courseData';

function TheoryCard({ item, index }) {
  const [open, setOpen] = useState(false);
  const isNumerical = item.category.toLowerCase().includes('numerical');

  return (
    <div
      className="theory-card"
      style={{ borderColor: open ? (isNumerical ? 'rgba(16,185,129,0.35)' : 'rgba(236,72,153,0.35)') : '' }}
    >
      <div
        className="theory-card-header"
        onClick={() => setOpen(!open)}
        style={{
          background: open
            ? (isNumerical ? 'linear-gradient(90deg, rgba(16,185,129,0.08), transparent)' : 'linear-gradient(90deg, rgba(236,72,153,0.08), transparent)')
            : ''
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
            <span
              className="theory-category"
              style={isNumerical ? {
                background: 'rgba(16,185,129,0.15)',
                borderColor: 'rgba(16,185,129,0.3)',
                color: 'var(--accent-green)'
              } : {}}
            >
              {isNumerical ? '🔢' : '⚡'} {item.category}
            </span>
          </div>
          <div className="theory-problem">{item.problem}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '12px' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
            {open ? '▲ Hide' : '▼ Show Solution'}
          </span>
        </div>
      </div>

      {open && (
        <div className="theory-body">
          <div className="section-divider" style={{ marginTop: 0 }} />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '12px',
              fontSize: '11px',
              fontWeight: 700,
              color: isNumerical ? 'var(--accent-green)' : 'var(--accent-pink)',
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
          >
            {isNumerical ? '📊 STEP-BY-STEP SOLUTION' : '📖 DETAILED EXPLANATION'}
          </div>
          {item.solution.map((line, i) => {
            if (!line) return <div key={i} style={{ height: '8px' }} />;

            // Code / formula lines
            if (
              line.includes('←') || line.includes('→') ||
              /^[A-Z0-9=\+\-\*\/\(\)\[\]\{\}\.]+\s*[=:]/.test(line.trim()) ||
              line.includes('∧') || line.includes('∨') || line.includes('¬') ||
              line.includes('∀') || line.includes('∃') ||
              line.trim().startsWith('Step ') ||
              /^\d+\s*[×\*]\s*\d+/.test(line.trim()) ||
              line.includes('= 0.') || line.includes('= 0.') ||
              (line.includes('=') && line.includes('×'))
            ) {
              return (
                <div
                  key={i}
                  className="code-block"
                  style={{ fontSize: '12px', marginBottom: '4px', padding: '8px 14px' }}
                >
                  {line}
                </div>
              );
            }

            // Step labels
            if (line.trim().startsWith('Step') || line.trim().startsWith('STEP')) {
              return (
                <div
                  key={i}
                  style={{ color: isNumerical ? 'var(--accent-green)' : 'var(--accent-pink)', fontWeight: 700, fontSize: '13px', marginTop: '10px', marginBottom: '2px' }}
                >
                  {line}
                </div>
              );
            }

            return (
              <div
                key={i}
                className="solution-step"
                style={{ fontFamily: 'inherit' }}
              >
                {line}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function TheoryTab() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const categories = ['all', 'numerical', 'theory'];

  const filtered = theoryAndNumericals.filter(item => {
    const matchFilter =
      filter === 'all' ||
      (filter === 'numerical' && item.category.toLowerCase().includes('numerical')) ||
      (filter === 'theory' && !item.category.toLowerCase().includes('numerical'));
    const matchSearch =
      !search ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.problem.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div>
      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-value">{theoryAndNumericals.length}</div>
          <div className="stat-label">Total Items</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--accent-green)' }}>
            {theoryAndNumericals.filter(i => i.category.toLowerCase().includes('numerical')).length}
          </div>
          <div className="stat-label">Numericals</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--accent-pink)' }}>
            {theoryAndNumericals.filter(i => !i.category.toLowerCase().includes('numerical')).length}
          </div>
          <div className="stat-label">Theory</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{filtered.length}</div>
          <div className="stat-label">Showing</div>
        </div>
      </div>

      {/* Search */}
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search theory topics, algorithms, numericals..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '14px' }}
          >✕</button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="filter-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-tab ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat === 'all' ? '🌐 All' : cat === 'numerical' ? '🔢 Numericals' : '⚡ Theory'}
          </button>
        ))}
      </div>

      {/* Info box */}
      <div
        style={{
          background: 'rgba(124,58,237,0.08)',
          border: '1px solid rgba(124,58,237,0.2)',
          borderRadius: '10px',
          padding: '12px 16px',
          marginBottom: '20px',
          fontSize: '13px',
          color: 'var(--accent-purple-light)',
        }}
      >
        💡 Click any card to reveal the <strong>complete step-by-step solution</strong>. 
        All problems are extracted directly from your Unit PDFs (Unit1–Unit5).
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🔍</div>
          <h3>No results found</h3>
          <p>Try a different search term or filter</p>
        </div>
      ) : (
        filtered.map((item, i) => (
          <TheoryCard key={i} item={item} index={i} />
        ))
      )}
    </div>
  );
}
