import React from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { ApprovalNodeData } from '../types/workflow';

const ApprovalNode: React.FC<NodeProps<ApprovalNodeData>> = ({ data }) => {
  return (
    <div className="node-card approval">
      <div className="node-card-header">
        <div>
          <div className="node-title">{data.label}</div>
          <div className="node-subtitle">{data.subtitle}</div>
        </div>
        <div className="node-meta-chip">Approval</div>
      </div>
      <div className="node-metrics">
        <span className="metric-pill neutral">
          <span className="metric-pill-dot" /> 91
        </span>
        <span className="metric-pill warning">
          <span className="metric-pill-dot" /> 18
        </span>
        <span className="metric-pill neutral">
          <span className="metric-pill-dot" /> 20
        </span>
        <span className="metric-pill purple">
          <span className="metric-pill-dot" /> 21
        </span>
      </div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default ApprovalNode;