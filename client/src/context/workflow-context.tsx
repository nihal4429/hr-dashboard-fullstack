import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  useNodesState,
  useEdgesState,
  addEdge,
  type NodeChange,
  type EdgeChange,
  type Connection,
} from 'reactflow';
import type {
  WorkflowNode,
  WorkflowEdge,
  WorkflowNodeData,
  NodeKind,
  SimulationResult,
} from '../types/workflow';
import { fetchWorkflow, saveWorkflow, simulateWorkflow } from '../api';

interface WorkflowContextValue {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  loading: boolean;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  selectedNodeId: string | null;
  setSelectedNodeId: (id: string | null) => void;

  updateLabel: (id: string, label: string) => void;
  updateSubtitle: (id: string, subtitle: string) => void;
  updateNodeData: (id: string, patch: Partial<WorkflowNodeData>) => void;

  createNode: (kind: NodeKind) => void;
  deleteNode: (id: string) => void;

  ensureStart: () => void;
  ensureEnd: () => void;

  runSimulation: () => Promise<void>;
  simulation: SimulationResult | null;
  simulating: boolean;

  save: () => Promise<void>;
  saving: boolean;
  lastSavedAt: string | null;
}

const WorkflowContext = createContext<WorkflowContextValue | undefined>(undefined);

function useInitialWorkflow() {
  const [nodes, setNodes, onNodesChange] = useNodesState<WorkflowNodeData>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<WorkflowEdge>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchWorkflow();
        setNodes(data.nodes);
        setEdges(data.edges);
      } catch (err) {
        console.error('Failed to load workflow', err);
      } finally {
        setLoading(false);
      }
    })();
  }, [setNodes, setEdges]);

  return { nodes, setNodes, edges, setEdges, onNodesChange, onEdgesChange, loading };
}

export const WorkflowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { nodes, setNodes, edges, setEdges, onNodesChange, onEdgesChange, loading } =
    useInitialWorkflow();

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [simulation, setSimulation] = useState<SimulationResult | null>(null);
  const [simulating, setSimulating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge(connection, eds));
    },
    [setEdges],
  );

  const updateNodeData = useCallback(
    (id: string, patch: Partial<WorkflowNodeData>) => {
      setNodes((nodes) =>
        nodes.map((n) =>
          n.id === id
            ? {
                ...n,
                data: {
                  ...n.data,
                  ...patch,
                } as WorkflowNodeData,
              }
            : n,
        ),
      );
    },
    [setNodes],
  );

  const updateLabel = useCallback(
    (id: string, label: string) => {
      updateNodeData(id, { label });
    },
    [updateNodeData],
  );

  const updateSubtitle = useCallback(
    (id: string, subtitle: string) => {
      updateNodeData(id, { subtitle });
    },
    [updateNodeData],
  );

  const createNode = useCallback(
    (kind: NodeKind) => {
      const defaults: Record<NodeKind, { label: string; subtitle: string; type: string }> = {
        start: {
          label: 'User Initializing',
          subtitle: 'Initializing for automation',
          type: 'startNode',
        },
        task: {
          label: 'New Task',
          subtitle: 'Describe the work',
          type: 'taskNode',
        },
        approval: {
          label: 'New Approval',
          subtitle: 'Approver & conditions',
          type: 'approvalNode',
        },
        automated: {
          label: 'New Automation',
          subtitle: 'Email, ticket, docs',
          type: 'automatedNode',
        },
        end: {
          label: 'End',
          subtitle: 'Workflow complete',
          type: 'endNode',
        },
      };

      const cfg = defaults[kind];
      const id = `${kind}-${Math.random().toString(36).slice(2, 7)}`;
      const node: WorkflowNode = {
        id,
        type: cfg.type,
        position: { x: 260, y: 140 },
        data: {
          id,
          kind,
          label: cfg.label,
          subtitle: cfg.subtitle,
        } as WorkflowNodeData,
      };
      setNodes((nds) => nds.concat(node));
      setSelectedNodeId(id);
    },
    [setNodes],
  );

  const deleteNode = useCallback(
    (id: string) => {
      setNodes((nodes) => nodes.filter((n) => n.id !== id));
      setEdges((edges) => edges.filter((e) => e.source !== id && e.target !== id));
      setSelectedNodeId((cur) => (cur === id ? null : cur));
    },
    [setNodes, setEdges],
  );

  const ensureStart = useCallback(() => {
    const hasStart = nodes.some((n) => n.data.kind === 'start');
    if (!hasStart) {
      createNode('start');
    } else {
      const startNode = nodes.find((n) => n.data.kind === 'start');
      if (startNode) setSelectedNodeId(startNode.id);
    }
  }, [nodes, createNode]);

  const ensureEnd = useCallback(() => {
    const hasEnd = nodes.some((n) => n.data.kind === 'end');
    if (!hasEnd) {
      createNode('end');
    } else {
      const endNode = nodes.find((n) => n.data.kind === 'end');
      if (endNode) setSelectedNodeId(endNode.id);
    }
  }, [nodes, createNode]);

  const runSimulation = useCallback(async () => {
    setSimulating(true);
    try {
      const result = await simulateWorkflow({ nodes, edges });
      setSimulation(result);
    } finally {
      setSimulating(false);
    }
  }, [nodes, edges]);

  const save = useCallback(async () => {
    setSaving(true);
    try {
      await saveWorkflow({ nodes, edges });
      const now = new Date();
      setLastSavedAt(
        now.toLocaleTimeString(undefined, {
          hour: '2-digit',
          minute: '2-digit',
        }),
      );
    } finally {
      setSaving(false);
    }
  }, [nodes, edges]);

  const value: WorkflowContextValue = useMemo(
    () => ({
      nodes,
      edges,
      loading,
      onNodesChange,
      onEdgesChange,
      onConnect,
      selectedNodeId,
      setSelectedNodeId,
      updateLabel,
      updateSubtitle,
      updateNodeData,
      createNode,
      deleteNode,
      ensureStart,
      ensureEnd,
      runSimulation,
      simulation,
      simulating,
      save,
      saving,
      lastSavedAt,
    }),
    [
      nodes,
      edges,
      loading,
      onNodesChange,
      onEdgesChange,
      onConnect,
      selectedNodeId,
      updateLabel,
      updateSubtitle,
      updateNodeData,
      createNode,
      deleteNode,
      ensureStart,
      ensureEnd,
      runSimulation,
      simulation,
      simulating,
      save,
      saving,
      lastSavedAt,
    ],
  );

  return <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>;
};

export function useWorkflow() {
  const ctx = useContext(WorkflowContext);
  if (!ctx) throw new Error('useWorkflow must be used within WorkflowProvider');
  return ctx;
}