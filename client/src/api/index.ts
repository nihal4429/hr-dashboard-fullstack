import type {
  WorkflowNode,
  WorkflowEdge,
  SimulationResult,
  AutomationAction,
} from '../types/workflow';

async function jsonFetch<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    ...init,
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchWorkflow(): Promise<{ nodes: WorkflowNode[]; edges: WorkflowEdge[] }> {
  return jsonFetch('/api/workflow');
}

export async function saveWorkflow(payload: {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}): Promise<{ ok: boolean }> {
  return jsonFetch('/api/workflow', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function simulateWorkflow(payload: {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}): Promise<SimulationResult> {
  return jsonFetch('/api/simulate', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchAutomations(): Promise<AutomationAction[]> {
  return jsonFetch('/api/automations');
}