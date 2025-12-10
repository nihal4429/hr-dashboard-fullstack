import React, { useState } from 'react';
import NavSidebar, { type NavKey } from './components/NavSidebar';
import PerformancePanel from './components/PerformancePanel';
import WorkflowCanvas from './components/WorkflowCanvas';
import { WorkflowProvider } from './context/workflow-context';

const AppInner: React.FC = () => {
  const [active, setActive] = useState<NavKey>('Dashboard');

  const title = (() => {
    switch (active) {
      case 'Dashboard':
        return 'User Automation';
      case 'Compliance':
        return 'Compliance overview';
      case 'Scheduler':
        return 'Automation scheduler';
      case 'Analytics':
        return 'Automation analytics';
      default:
        return active;
    }
  })();

  const subtitle =
    active === 'Dashboard'
      ? 'Overview of user workflows'
      : 'Experiment-only prototype – dashboard is the most complete view.';

  return (
    <div className="app-root">
      <NavSidebar active={active} onChange={setActive} />
      <main className="app-main">
        <header className="top-header">
          <div className="top-header-left">
            <div className="top-header-icon-btn">≡</div>
          </div>
          <div className="top-header-title">
            <div className="top-header-main">{title}</div>
            <div className="top-header-sub">{subtitle}</div>
          </div>
          <div className="top-header-right">
            <div className="top-header-icon-btn">▶</div>
            <div className="top-header-icon-btn">⋯</div>
          </div>
        </header>

        <section className="app-content">
          <WorkflowCanvas />
          <PerformancePanel />
        </section>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <WorkflowProvider>
      <AppInner />
    </WorkflowProvider>
  );
};

export default App;