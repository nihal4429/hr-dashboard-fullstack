import type { Node, Edge } from 'reactflow';

export type NodeKind = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface KeyValue {
  key: string;
  value: string;
}

export interface BaseNodeData {
  id: string;
  kind: NodeKind;
  label: string;
  subtitle?: string;
}

export interface StartNodeData extends BaseNodeData {
  kind: 'start';
  metadata?: KeyValue[];
}

export interface TaskNodeData extends BaseNodeData {
  kind: 'task';
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields?: KeyValue[];
}

export interface ApprovalNodeData extends BaseNodeData {
  kind: 'approval';
  approverRole?: string;
  autoApproveThreshold?: number;
}

export interface AutomatedStepNodeData extends BaseNodeData {
  kind: 'automated';
  actionId?: string;
  params?: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  kind: 'end';
  endMessage?: string;
  includeSummary?: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

export interface SimulationStep {
  nodeId: string;
  label: string;
  message: string;
}

export interface SimulationResult {
  steps: SimulationStep[];
  issues: string[];
  hasStart?: boolean;
  hasEnd?: boolean;
}

export type AutomationParamType = 'string' | 'number' | 'boolean';

export interface AutomationParam {
  id: string;
  label: string;
  type: AutomationParamType;
  required?: boolean;
}

export interface AutomationAction {
  id: string;
  label: string;
  description?: string;
  params: AutomationParam[];
}