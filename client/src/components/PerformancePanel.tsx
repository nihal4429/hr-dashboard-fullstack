import React from 'react';
import { useWorkflow } from '../context/workflow-context';
import type { NodeKind } from '../types/workflow';

const FlowObjectivesCard: React.FC<{
  title: string;
  subtitle: string;
  metrics: [number, number, number, number];
  onClick?: () => void;
}> = ({ title, subtitle, metrics, onClick }) => {
  const [m1, m2, m3, m4] = metrics;
  return (
    <div className="flow-objective-card" onClick={onClick}>
      <div className="flow-objective-title">{title}</div>
      <div className="flow-objective-sub">{subtitle}</div>
      <div className="flow-objective-metrics">
        <span className="pill">⚙ {m1}</span>
        <span className="pill">✔ {m2}</span>
        <span className="pill">🕒 {m3}</span>
        <span className="pill">📊 {m4}</span>
      </div>
    </div>
  );
};

const PerformancePanel: React.FC = () => {
  const { createNode } = useWorkflow();

  const add = (kind: NodeKind) => () => createNode(kind);

  return (
    <aside className="performance-panel">
      <div>
        <div className="performance-header">Performance Overview</div>
        <div className="performance-sub">Overview of performance time</div>
      </div>

      <div className="performance-section">
        <div className="performance-header">Insight Metrics</div>
        <input className="search-input" placeholder="Search here..." />
      </div>

      <div className="performance-section">
        <div className="performance-header">Automation Coverage</div>
        <div className="performance-sub">Your last week is better 72%</div>
        <div className="progress-bar">
          <div className="progress-bar-inner" />
        </div>
      </div>

      <div className="performance-section">
        <div className="performance-header">Workflow A</div>
        <div className="workflow-row">
          <span>Triggered by user actions</span>
        </div>
        <div className="workflow-row">
          <span>
            <span className="pill">Tasks: 19</span>
            <span className="pill">Exec: 33</span>
            <span className="pill">Done: 13</span>
          </span>
        </div>
      </div>

      <div className="performance-section">
        <div className="performance-header">Workflow B</div>
        <div className="workflow-row">
          <span>Scheduled automation</span>
        </div>
        <div className="workflow-row">
          <span>
            <span className="pill">Tasks: 6</span>
            <span className="pill">Exec: 33</span>
            <span className="pill">Done: 17</span>
          </span>
        </div>
      </div>

      <div className="performance-section">
        <div className="performance-header">Flow Objectives</div>
        <div className="flow-objectives-list">
          <FlowObjectivesCard
            title="Output Generation"
            subtitle="Compiling delivering outputs"
            metrics={[15, 55, 41, 69]}
            onClick={add('task')}
          />
          <FlowObjectivesCard
            title="Data Validation"
            subtitle="Ensuring data accuracy"
            metrics={[91, 18, 20, 21]}
            onClick={add('approval')}
          />
          <FlowObjectivesCard
            title="Action Trigger"
            subtitle="Performing tasks conditions"
            metrics={[87, 34, 17, 18]}
            onClick={add('task')}
          />
          <FlowObjectivesCard
            title="Registration Form"
            subtitle="User registration process"
            metrics={[11, 27, 41, 72]}
            onClick={add('start')}
          />
        </div>
      </div>
    </aside>
  );
};

export default PerformancePanel;