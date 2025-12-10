import React from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { AutomatedStepNodeData } from '../types/workflow';

const AutomatedStepNode: React.FC<NodeProps<AutomatedStepNodeData>> = ({ data }) => {
  return (
    <div className="node-card automated">
      <div className="node-card-header">
        <div>
          <div className="node-title">{data.label}</div>
          <div className="node-subtitle">{data.subtitle}</div>
        </div>
        <div className="node-meta-chip">Automation</div>
      </div>
      <div className="node-metrics">
        <span className="metric-pill neutral">
          <span className="metric-pill-dot" /> 11
        </span>
        <span className="metric-pill positive">
          <span className="metric-pill-dot" /> 27
        </span>
        <span className="metric-pill positive">
          <span className="metric-pill-dot" /> 41
        </span>
        <span className="metric-pill purple">
          <span className="metric-pill-dot" /> 72
        </span>
      </div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default AutomatedStepNode;