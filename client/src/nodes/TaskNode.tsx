import React from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { TaskNodeData } from '../types/workflow';

const TaskNode: React.FC<NodeProps<TaskNodeData>> = ({ data }) => {
  return (
    <div className="node-card task">
      <div className="node-card-header">
        <div>
          <div className="node-title">{data.label}</div>
          <div className="node-subtitle">{data.subtitle}</div>
        </div>
        <div className="node-meta-chip">Task</div>
      </div>
      <div className="node-metrics">
        <span className="metric-pill neutral">
          <span className="metric-pill-dot" /> 87
        </span>
        <span className="metric-pill warning">
          <span className="metric-pill-dot" /> 34
        </span>
        <span className="metric-pill warning">
          <span className="metric-pill-dot" /> 17
        </span>
        <span className="metric-pill purple">
          <span className="metric-pill-dot" /> 18
        </span>
      </div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default TaskNode;