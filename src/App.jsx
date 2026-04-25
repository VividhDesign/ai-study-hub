import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ModuleHub from './components/ModuleHub';
import TheoryTab from './components/TheoryTab';
import QuestionBank from './components/QuestionBank';
import MockPapers from './components/MockPapers';

export default function App() {
  const [activeTab, setActiveTab] = useState('module');
  const [activeModule, setActiveModule] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('ai-hub-theme');
    return saved ? saved === 'dark' : true; // default: dark
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('ai-hub-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  const handleNavigation = (tab, module = null) => {
    setActiveTab(tab);
    if (module) setActiveModule(module);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'module': return <ModuleHub activeModule={activeModule} setActiveModule={setActiveModule} />;
      case 'theory': return <TheoryTab />;
      case 'qbank': return <QuestionBank />;
      case 'mock': return <MockPapers />;
      default: return <ModuleHub activeModule={activeModule} setActiveModule={setActiveModule} />;
    }
  };

  const tabHeaders = {
    module: { title: '📚 Module Learning Hub', desc: 'Step-by-step learning path — AI307 Modern Artificial Intelligence' },
    theory: { title: '🔬 Deep Dive: Theory & Numericals', desc: 'Detailed explanations of complex theories, algorithms, and solved numerical problems' },
    qbank: { title: '🗂️ Master Question Bank', desc: 'Exhaustive question bank categorized by module and type — short answer, long answer, numericals' },
    mock: { title: '📝 Mock College Papers', desc: 'Simulated 50-mark exam papers with Tap-to-Reveal answers — practice like the real exam' },
  };

  return (
    <div className="app-layout">
      {/* Mobile menu button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >☰</button>

      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
            zIndex: 40, backdropFilter: 'blur(4px)'
          }}
        />
      )}

      <Sidebar
        activeTab={activeTab}
        activeModule={activeModule}
        onNavigate={handleNavigation}
        isOpen={sidebarOpen}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="main-content">
        <div className="content-header">
          <h1>{tabHeaders[activeTab]?.title}</h1>
          <p>{tabHeaders[activeTab]?.desc}</p>
        </div>
        <div className="content-body">
          {renderContent()}
        </div>
      </main>

      <button
        className="scroll-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Scroll to top"
      >↑</button>
    </div>
  );
}
