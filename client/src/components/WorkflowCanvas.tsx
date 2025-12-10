import React, { useMemo } from 'react';
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow';
import { useWorkflow } from '../context/workflow-context';
import { nodeTypes } from '../nodes';
import NodeDetailsPanel from './NodeDetailsPanel';

const WorkflowCanvas: React.FC = () => {
  const {
    nodes,
    edges,
    loading,
    onNodesChange,
    onEdgesChange,
    onConnect,
    selectedNodeId,
    setSelectedNodeId,
    ensureStart,
    ensureEnd,
    runSimulation,
    simulation,
    simulating,
    save,
    saving,
    lastSavedAt,
  } = useWorkflow();

  const counts = useMemo(
    () => ({
      nodes: nodes.length,
      edges: edges.length,
    }),
    [nodes.length, edges.length],
  );

  const simLog = useMemo(() => {
    if (!simulation) return 'Run the sandbox to see a textual walkthrough of this workflow.';
    const lines: string[] = [];
    simulation.steps.forEach((step, idx) => {
      lines.push(`${idx + 1}. ${step.label} – ${step.message || 'No subtitle'}`);
    });
    if (simulation.issues.length) {
      lines.push('');
      lines.push('Issues / suggestions:');
      simulation.issues.forEach((issue, idx) => {
        lines.push(`• ${issue}`);
      });
    }
    return lines.join('\n');
  }, [simulation]);

  return (
    <div className="workspace-card">
      <div className="workspace-header">
        <div className="workspace-header-left">
          <span className="workspace-badge">User onboarding · HR</span>
          <span style={{ fontSize: 11, color: '#9ca3af' }}>
            Nodes: {counts.nodes} · Edges: {counts.edges}
          </span>
        </div>
        <div className="workspace-header-right">
          <span
            className="workspace-badge workspace-badge-button"
            onClick={ensureStart}
            style={{ borderColor: '#d1fae5', background: '#ecfdf5', color: '#059669' }}
          >
            Start present
          </span>
          <span
            className="workspace-badge workspace-badge-button"
            onClick={ensureEnd}
            style={{ borderColor: '#fee2e2', background: '#fef2f2', color: '#b91c1c' }}
          >
            End present
          </span>
          <button
            type="button"
            className="small-button secondary"
            onClick={save}
            disabled={saving}
          >
            {saving ? 'Saving…' : lastSavedAt ? `Saved · ${lastSavedAt}` : 'Save'}
          </button>
        </div>
      </div>

      <div className="workspace-canvas-wrapper">
        {loading ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 40,
              fontSize: 12,
              color: '#6b7280',
            }}
          >
            Loading workflow…
          </div>
        ) : (
          <ReactFlow
            nodes={nodes.map((n) => ({
              ...n,
              selected: n.id === selectedNodeId,
            }))}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            fitView
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
          >
            <MiniMap />
            <Controls />
            <Background gap={16} />
          </ReactFlow>
        )}
      </div>

      <div className="workspace-bottom">
        <div className="simulator-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <div style={{ fontSize: 12, fontWeight: 600 }}>Sandbox simulator</div>
            <button
              type="button"
              className="small-button"
              onClick={runSimulation}
              disabled={simulating}
            >
              {simulating ? 'Running…' : 'Run'}
            </button>
          </div>
          <div style={{ fontSize: 11, color: '#6b7280' }}>
            Run the sandbox to see a textual walkthrough of this workflow.
          </div>
          <pre className="simulator-log">{simLog}</pre>
        </div>

        <NodeDetailsPanel />
      </div>
    </div>
  );
};

export default WorkflowCanvas;