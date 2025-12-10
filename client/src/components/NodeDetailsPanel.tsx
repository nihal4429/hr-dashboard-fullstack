import React, { useEffect, useMemo, useState } from 'react';
import { useWorkflow } from '../context/workflow-context';
import type {
  AutomationAction,
  AutomationParam,
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedStepNodeData,
  EndNodeData,
  WorkflowNodeData,
} from '../types/workflow';
import { fetchAutomations } from '../api';

const NodeDetailsPanel: React.FC = () => {
  const {
    nodes,
    selectedNodeId,
    updateLabel,
    updateSubtitle,
    updateNodeData,
    deleteNode,
  } = useWorkflow();
  const [actions, setActions] = useState<AutomationAction[]>([]);
  const [loadingActions, setLoadingActions] = useState(false);

  useEffect(() => {
    setLoadingActions(true);
    fetchAutomations()
      .then(setActions)
      .catch((err) => console.error('Failed to load automations', err))
      .finally(() => setLoadingActions(false));
  }, []);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId),
    [nodes, selectedNodeId],
  );

  const data = selectedNode?.data as WorkflowNodeData | undefined;

  if (!selectedNode || !data) {
    return (
      <div className="details-card">
        <div className="details-title">Node details</div>
        <div style={{ fontSize: 11, color: '#6b7280' }}>
          Click any node on the canvas to edit its configuration.
        </div>
      </div>
    );
  }

  const handleKVChange = (
    field: 'metadata' | 'customFields',
    index: number,
    key: 'key' | 'value',
    value: string,
  ) => {
    const arr = [...((data as any)[field] || [])];
    arr[index] = { ...arr[index], [key]: value };
    updateNodeData(data.id, { [field]: arr } as Partial<WorkflowNodeData>);
  };

  const handleKVAdd = (field: 'metadata' | 'customFields') => {
    const arr = [...(((data as any)[field] as any[]) || [])];
    arr.push({ key: '', value: '' });
    updateNodeData(data.id, { [field]: arr } as Partial<WorkflowNodeData>);
  };

  const handleKVRemove = (field: 'metadata' | 'customFields', index: number) => {
    const arr = [...(((data as any)[field] as any[]) || [])];
    arr.splice(index, 1);
    updateNodeData(data.id, { [field]: arr } as Partial<WorkflowNodeData>);
  };

  const handleAutomationParamChange = (param: AutomationParam, rawValue: string | boolean) => {
    const currentParams = (data as AutomatedStepNodeData).params || {};
    let value = String(rawValue);
    const next = { ...currentParams, [param.id]: value };
    updateNodeData(data.id, { params: next } as Partial<AutomatedStepNodeData>);
  };

  const selectedAction =
    data.kind === 'automated'
      ? actions.find((a) => a.id === (data as AutomatedStepNodeData).actionId)
      : undefined;

  const headerLabel = (() => {
    switch (data.kind) {
      case 'start':
        return 'Start node';
      case 'task':
        return 'Task node';
      case 'approval':
        return 'Approval node';
      case 'automated':
        return 'Automated step';
      case 'end':
        return 'End node';
      default:
        return 'Node details';
    }
  })();

  return (
    <div className="details-card">
      <div className="details-title">
        {headerLabel}
        <span style={{ fontSize: 10, color: '#9ca3af', marginLeft: 6 }}>#{selectedNode.id}</span>
      </div>

      <div className="details-row">
        <label>Title</label>
        <input
          value={data.label}
          onChange={(e) => updateLabel(data.id, e.target.value)}
          placeholder="Node title"
        />
      </div>

      <div className="details-row">
        <label>Subtitle</label>
        <input
          value={data.subtitle || ''}
          onChange={(e) => updateSubtitle(data.id, e.target.value)}
          placeholder="Short description"
        />
      </div>

      {data.kind === 'start' && (
        <>
          <div className="details-row">
            <label>Metadata (key / value)</label>
            <div>
              {(((data as StartNodeData).metadata as any[]) || []).map((row, idx) => (
                <div className="kv-row" key={idx}>
                  <input
                    placeholder="Key"
                    value={row.key}
                    onChange={(e) => handleKVChange('metadata', idx, 'key', e.target.value)}
                  />
                  <input
                    placeholder="Value"
                    value={row.value}
                    onChange={(e) => handleKVChange('metadata', idx, 'value', e.target.value)}
                  />
                  <button
                    type="button"
                    className="small-button secondary"
                    onClick={() => handleKVRemove('metadata', idx)}
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="small-button secondary"
                onClick={() => handleKVAdd('metadata')}
              >
                + Add metadata
              </button>
            </div>
          </div>
        </>
      )}

      {data.kind === 'task' && (
        <>
          <div className="details-row">
            <label>Description</label>
            <textarea
              value={(data as TaskNodeData).description || ''}
              onChange={(e) =>
                updateNodeData(data.id, {
                  description: e.target.value,
                } as Partial<TaskNodeData>)
              }
              placeholder="What needs to be done in this step?"
            />
          </div>

          <div className="details-row details-row-inline">
            <div>
              <label>Assignee</label>
              <input
                value={(data as TaskNodeData).assignee || ''}
                onChange={(e) =>
                  updateNodeData(data.id, {
                    assignee: e.target.value,
                  } as Partial<TaskNodeData>)
                }
                placeholder="e.g. HR Ops"
              />
            </div>
            <div>
              <label>Due date</label>
              <input
                value={(data as TaskNodeData).dueDate || ''}
                onChange={(e) =>
                  updateNodeData(data.id, {
                    dueDate: e.target.value,
                  } as Partial<TaskNodeData>)
                }
                placeholder="e.g. T+1 day"
              />
            </div>
          </div>

          <div className="details-row">
            <label>Custom fields</label>
            <div>
              {(((data as TaskNodeData).customFields as any[]) || []).map((row, idx) => (
                <div className="kv-row" key={idx}>
                  <input
                    placeholder="Field name"
                    value={row.key}
                    onChange={(e) =>
                      handleKVChange('customFields', idx, 'key', e.target.value)
                    }
                  />
                  <input
                    placeholder="Value / placeholder"
                    value={row.value}
                    onChange={(e) =>
                      handleKVChange('customFields', idx, 'value', e.target.value)
                    }
                  />
                  <button
                    type="button"
                    className="small-button secondary"
                    onClick={() => handleKVRemove('customFields', idx)}
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="small-button secondary"
                onClick={() => handleKVAdd('customFields')}
              >
                + Add field
              </button>
            </div>
          </div>
        </>
      )}

      {data.kind === 'approval' && (
        <>
          <div className="details-row">
            <label>Approver role</label>
            <input
              value={(data as ApprovalNodeData).approverRole || ''}
              onChange={(e) =>
                updateNodeData(data.id, {
                  approverRole: e.target.value,
                } as Partial<ApprovalNodeData>)
              }
              placeholder="e.g. HR Manager"
            />
          </div>
          <div className="details-row">
            <label>Auto-approve threshold</label>
            <input
              type="number"
              min={0}
              max={1}
              step={0.01}
              value={(data as ApprovalNodeData).autoApproveThreshold ?? ''}
              onChange={(e) =>
                updateNodeData(data.id, {
                  autoApproveThreshold:
                    e.target.value === '' ? undefined : Number(e.target.value),
                } as Partial<ApprovalNodeData>)
              }
              placeholder="0.9"
            />
          </div>
        </>
      )}

      {data.kind === 'automated' && (
        <>
          <div className="details-row">
            <label>Action</label>
            <select
              value={(data as AutomatedStepNodeData).actionId || ''}
              onChange={(e) =>
                updateNodeData(data.id, {
                  actionId: e.target.value || undefined,
                  params: {},
                } as Partial<AutomatedStepNodeData>)
              }
            >
              <option value="">Select an automated action</option>
              {loadingActions && <option>Loading...</option>}
              {!loadingActions &&
                actions.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
            </select>
            {selectedAction && (
              <div style={{ marginTop: 4, fontSize: 11, color: '#6b7280' }}>
                {selectedAction.description}
              </div>
            )}
          </div>

          {selectedAction && (
            <div className="details-row">
              <label>Action parameters</label>
              <div>
                {selectedAction.params.map((p) => {
                  const value = (data as AutomatedStepNodeData).params?.[p.id] ?? '';
                  if (p.type === 'boolean') {
                    const boolVal = value === 'true';
                    return (
                      <div className="toggle-row" key={p.id}>
                        <input
                          type="checkbox"
                          checked={boolVal}
                          onChange={(e) => handleAutomationParamChange(p, e.target.checked)}
                        />
                        <span>
                          {p.label}
                          {p.required && <span style={{ color: '#ef4444' }}> *</span>}
                        </span>
                      </div>
                    );
                  }
                  return (
                    <div className="details-row" key={p.id}>
                      <label>
                        {p.label}
                        {p.required && <span style={{ color: '#ef4444' }}> *</span>}
                      </label>
                      <input
                        type={p.type === 'number' ? 'number' : 'text'}
                        value={value}
                        onChange={(e) => handleAutomationParamChange(p, e.target.value)}
                        placeholder={p.type === 'number' ? 'Number' : 'Text value'}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {data.kind === 'end' && (
        <>
          <div className="details-row">
            <label>End message</label>
            <input
              value={(data as EndNodeData).endMessage || ''}
              onChange={(e) =>
                updateNodeData(data.id, {
                  endMessage: e.target.value,
                } as Partial<EndNodeData>)
              }
              placeholder="What should the workflow say when it finishes?"
            />
          </div>
          <div className="toggle-row">
            <input
              type="checkbox"
              checked={(data as EndNodeData).includeSummary ?? false}
              onChange={(e) =>
                updateNodeData(data.id, {
                  includeSummary: e.target.checked,
                } as Partial<EndNodeData>)
              }
            />
            <span>Include summary in completion message</span>
          </div>
        </>
      )}

      <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 11, color: '#9ca3af' }}>
          Type: <span style={{ textTransform: 'capitalize' }}>{data.kind}</span>
        </span>
        <button
          type="button"
          className="small-button danger"
          onClick={() => deleteNode(selectedNode.id)}
        >
          Delete node
        </button>
      </div>
    </div>
  );
};

export default NodeDetailsPanel;