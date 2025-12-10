import React from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { StartNodeData } from '../types/workflow';

const StartNode: React.FC<NodeProps<StartNodeData>> = ({ data }) => {
  return (
    <div className="node-card start">
      <div className="node-card-header">
        <div>
          <div className="node-title">{data.label}</div>
          <div className="node-subtitle">{data.subtitle}</div>
        </div>
        <div className="node-meta-chip">Entry</div>
      </div>
      <div className="node-metrics">
        <span className="metric-pill neutral">
          <span className="metric-pill-dot" /> 11
        </span>
        <span className="metric-pill positive">
          <span className="metric-pill-dot" /> 27
        </span>
        <span className="metric-pill warning">
          <span className="metric-pill-dot" /> 41
        </span>
        <span className="metric-pill purple">
          <span className="metric-pill-dot" /> 72
        </span>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default StartNode;