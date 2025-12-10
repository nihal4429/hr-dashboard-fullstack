import React from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { EndNodeData } from '../types/workflow';

const EndNode: React.FC<NodeProps<EndNodeData>> = ({ data }) => {
  return (
    <div className="node-card end">
      <div className="node-card-header">
        <div>
          <div className="node-title">{data.label}</div>
          <div className="node-subtitle">{data.subtitle}</div>
        </div>
        <div className="node-meta-chip">End</div>
      </div>
      <div className="node-metrics">
        <span className="metric-pill neutral">
          <span className="metric-pill-dot" /> 15
        </span>
        <span className="metric-pill positive">
          <span className="metric-pill-dot" /> 55
        </span>
        <span className="metric-pill positive">
          <span className="metric-pill-dot" /> 41
        </span>
        <span className="metric-pill purple">
          <span className="metric-pill-dot" /> 69
        </span>
      </div>
      <Handle type="target" position={Position.Top} />
    </div>
  );
};

export default EndNode;