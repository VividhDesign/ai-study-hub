import { useState } from 'react';
import { mockPapers } from '../data/courseData';

function ExamQuestion({ question, qIndex }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="exam-question">
      <div className="exam-q-header" onClick={() => setRevealed(!revealed)}>
        <div className="exam-q-text">{question.q}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <span className="marks-badge">[{question.marks} marks]</span>
          <button
            className={`reveal-btn ${revealed ? 'revealed' : ''}`}
            onClick={(e) => { e.stopPropagation(); setRevealed(!revealed); }}
          >
            {revealed ? '✓ Revealed' : '👁 Reveal Answer'}
          </button>
        </div>
      </div>
      {revealed && (
        <div className="answer-box">
          <div className="answer-label">✅ Model Answer</div>
          <div className="answer-text">{question.answer}</div>
        </div>
      )}
    </div>
  );
}

function PaperView({ paper }) {
  const [revealAll, setRevealAll] = useState(false);

  return (
    <div>
      {/* Paper Header */}
      <div className="paper-header">
        <div className="paper-title">{paper.title}</div>
        <div className="paper-meta">
          <span className="meta-pill">📝 {paper.totalMarks} Marks</span>
          <span className="meta-pill">⏱️ {paper.duration}</span>
          <span className="meta-pill">📋 {paper.sections.length} Sections</span>
          <span className="meta-pill">
            ❓ {paper.sections.reduce((acc, s) => acc + s.questions.length, 0)} Questions
          </span>
        </div>

        <div style={{ marginTop: '14px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setRevealAll(!revealAll)}
            style={{
              padding: '8px 18px',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
              border: '1px solid rgba(16,185,129,0.4)',
              background: revealAll ? 'rgba(16,185,129,0.2)' : 'rgba(16,185,129,0.08)',
              color: 'var(--accent-green)',
              transition: 'all 0.2s',
            }}
          >
            {revealAll ? '🙈 Hide All Answers' : '👁 Reveal All Answers'}
          </button>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
            💡 Click individual questions or use Reveal All above
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div
        style={{
          background: 'rgba(245,158,11,0.08)',
          border: '1px solid rgba(245,158,11,0.25)',
          borderRadius: '10px',
          padding: '12px 16px',
          marginBottom: '24px',
          fontSize: '13px',
          color: 'var(--accent-orange)',
        }}
      >
        📌 <strong>General Instructions:</strong> Attempt all sections. Read questions carefully before answering. 
        Draw diagrams wherever necessary. Write answers in clean, organized format.
      </div>

      {/* Sections */}
      {paper.sections.map((section, sIdx) => (
        <div key={sIdx} className="paper-section">
          <div className="section-header">
            <div className="section-name">{section.name}</div>
            <div className="section-instruction">📌 {section.instruction}</div>
          </div>

          {section.questions.map((q, qIdx) => (
            <RevealQuestion
              key={qIdx}
              question={q}
              qIndex={qIdx}
              forceReveal={revealAll}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// This version respects the forceReveal prop
function RevealQuestion({ question, qIndex, forceReveal }) {
  const [localRevealed, setLocalRevealed] = useState(false);
  const revealed = forceReveal || localRevealed;

  return (
    <div className="exam-question">
      <div className="exam-q-header">
        <div className="exam-q-text">{question.q}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <span className="marks-badge">[{question.marks} marks]</span>
          {!forceReveal && (
            <button
              className={`reveal-btn ${localRevealed ? 'revealed' : ''}`}
              onClick={() => setLocalRevealed(!localRevealed)}
            >
              {localRevealed ? '✓ Revealed' : '👁 Reveal'}
            </button>
          )}
        </div>
      </div>
      {revealed && (
        <div className="answer-box">
          <div className="answer-label">✅ Model Answer</div>
          <div className="answer-text">{question.answer}</div>
        </div>
      )}
    </div>
  );
}

export default function MockPapers() {
  const [activePaper, setActivePaper] = useState(0);

  const totalQuestions = mockPapers.reduce(
    (acc, p) => acc + p.sections.reduce((s, sec) => s + sec.questions.length, 0),
    0
  );

  return (
    <div>
      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-value">{mockPapers.length}</div>
          <div className="stat-label">Mock Papers</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalQuestions}</div>
          <div className="stat-label">Total Questions</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">50</div>
          <div className="stat-label">Marks Each</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">3h</div>
          <div className="stat-label">Duration</div>
        </div>
      </div>

      {/* Info banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(6,182,212,0.06))',
          border: '1px solid rgba(124,58,237,0.2)',
          borderRadius: '12px',
          padding: '14px 18px',
          marginBottom: '20px',
          fontSize: '13px',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
        }}
      >
        🎯 <strong style={{ color: 'var(--accent-purple-light)' }}>Exam Pattern:</strong> Each paper follows college exam pattern with Section A (Short: 2m each), Section B (Medium: 5m each), and Section C (Long: 10m each). 
        All answers are derived directly from your Unit PDFs.
        <br />
        👁 <strong style={{ color: 'var(--accent-cyan-light)' }}>Tap to Reveal:</strong> Click any question or use "Reveal All Answers" button to see the complete model answer.
      </div>

      {/* Paper selector */}
      <div className="paper-selector">
        {mockPapers.map((paper, i) => (
          <button
            key={i}
            className={`paper-tab ${activePaper === i ? 'active' : ''}`}
            onClick={() => setActivePaper(i)}
          >
            📝 {paper.title}
          </button>
        ))}
      </div>

      {/* Active Paper */}
      <PaperView paper={mockPapers[activePaper]} />
    </div>
  );
}
