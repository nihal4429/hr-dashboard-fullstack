const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

let workflow = null;

function defaultWorkflow() {
  return {
    nodes: [
      {
        id: 'start-1',
        type: 'startNode',
        position: { x: 420, y: 40 },
        data: {
          id: 'start-1',
          kind: 'start',
          label: 'User Initializing',
          subtitle: 'Initializing for automation',
          metadata: [
            { key: 'segment', value: 'HR onboarding' },
            { key: 'priority', value: 'P1' },
          ],
        },
      },
      {
        id: 'task-1',
        type: 'taskNode',
        position: { x: 320, y: 160 },
        data: {
          id: 'task-1',
          kind: 'task',
          label: 'Data Collection',
          subtitle: 'Gathering data connected',
          description: 'Collect basic employee details and documents.',
          assignee: 'HR Ops',
          dueDate: 'T+1 day',
          customFields: [{ key: 'channel', value: 'Email' }],
        },
      },
      {
        id: 'auto-1',
        type: 'automatedNode',
        position: { x: 520, y: 160 },
        data: {
          id: 'auto-1',
          kind: 'automated',
          label: 'Trigger Automation',
          subtitle: 'Workflows on triggers',
          actionId: 'send_welcome_email',
          params: {
            templateId: 'welcome_v2',
            trackOpens: 'true',
          },
        },
      },
      {
        id: 'approval-1',
        type: 'approvalNode',
        position: { x: 420, y: 280 },
        data: {
          id: 'approval-1',
          kind: 'approval',
          label: 'Data Validation',
          subtitle: 'Ensuring data accuracy',
          approverRole: 'HR Manager',
          autoApproveThreshold: 0.9,
        },
      },
      {
        id: 'task-2',
        type: 'taskNode',
        position: { x: 420, y: 400 },
        data: {
          id: 'task-2',
          kind: 'task',
          label: 'Action Trigger',
          subtitle: 'Performing tasks conditions',
          description: 'Create assets tickets if approved.',
          assignee: 'IT Ops',
        },
      },
      {
        id: 'task-3',
        type: 'taskNode',
        position: { x: 420, y: 520 },
        data: {
          id: 'task-3',
          kind: 'task',
          label: 'Output Generation',
          subtitle: 'Compiling delivering outputs',
          description: 'Generate final onboarding summary.',
        },
      },
      {
        id: 'end-1',
        type: 'endNode',
        position: { x: 420, y: 640 },
        data: {
          id: 'end-1',
          kind: 'end',
          label: 'Action Completion',
          subtitle: 'Automation complete',
          endMessage: 'Onboarding completed',
          includeSummary: true,
        },
      },
    ],
    edges: [
      { id: 'e1', source: 'start-1', target: 'task-1' },
      { id: 'e2', source: 'start-1', target: 'auto-1' },
      { id: 'e3', source: 'task-1', target: 'approval-1' },
      { id: 'e4', source: 'auto-1', target: 'approval-1' },
      { id: 'e5', source: 'approval-1', target: 'task-2' },
      { id: 'e6', source: 'task-2', target: 'task-3' },
      { id: 'e7', source: 'task-3', target: 'end-1' },
    ],
  };
}

const automations = [
  {
    id: 'send_welcome_email',
    label: 'Send Welcome Email',
    description: 'Trigger a templated welcome email to the new employee.',
    params: [
      { id: 'templateId', label: 'Template ID', type: 'string', required: true },
      { id: 'fromAddress', label: 'From Address', type: 'string' },
      { id: 'trackOpens', label: 'Track Opens', type: 'boolean' },
    ],
  },
  {
    id: 'create_jira_ticket',
    label: 'Create JIRA Ticket',
    description: 'Open a ticket in the IT service desk project.',
    params: [
      { id: 'projectKey', label: 'Project Key', type: 'string', required: true },
      { id: 'issueType', label: 'Issue Type', type: 'string' },
      { id: 'priority', label: 'Priority', type: 'string' },
    ],
  },
  {
    id: 'generate_pdf_doc',
    label: 'Generate PDF Document',
    description: 'Create a PDF summary of the workflow execution.',
    params: [
      { id: 'template', label: 'Template Name', type: 'string', required: true },
      { id: 'includeTimeline', label: 'Include Timeline', type: 'boolean' },
    ],
  },
];

app.get('/api/workflow', (req, res) => {
  if (!workflow) workflow = defaultWorkflow();
  res.json(workflow);
});

app.post('/api/workflow', (req, res) => {
  const body = req.body;
  if (!body || !Array.isArray(body.nodes) || !Array.isArray(body.edges)) {
    return res.status(400).json({ ok: false, error: 'Invalid payload' });
  }
  workflow = body;
  res.json({ ok: true });
});

app.get('/api/automations', (req, res) => {
  res.json(automations);
});

app.post('/api/simulate', (req, res) => {
  const body = req.body || {};
  const nodes = body.nodes || (workflow && workflow.nodes) || [];
  const edges = body.edges || (workflow && workflow.edges) || [];
  const result = runSimulation(nodes, edges);
  res.json(result);
});

function runSimulation(nodes, edges) {
  const steps = [];
  const issues = [];

  const startNodes = nodes.filter((n) => n.data && n.data.kind === 'start');
  if (startNodes.length === 0) {
    issues.push('No Start node found.');
    return { steps, issues, hasStart: false, hasEnd: false };
  }
  if (startNodes.length > 1) {
    issues.push('More than one Start node found, using the first one.');
  }

  const start = startNodes[0];
  const visited = new Set();
  let current = start;
  let safety = 0;

  const outgoing = (id) => edges.filter((e) => e.source === id);

  while (current && safety < 200) {
    safety += 1;
    if (visited.has(current.id)) {
      issues.push(`Cycle detected at "${current.data.label}".`);
      break;
    }
    visited.add(current.id);

    steps.push({
      nodeId: current.id,
      label: current.data.label,
      message: current.data.subtitle || '',
    });

    if (current.data.kind === 'end') break;

    const out = outgoing(current.id);
    if (out.length === 0) {
      issues.push(`"${current.data.label}" has no outgoing edge.`);
      break;
    }
    if (out.length > 1) {
      issues.push(
        `"${current.data.label}" has multiple outgoing edges. Simulator follows the first.`,
      );
    }

    const nextId = out[0].target;
    const next = nodes.find((n) => n.id === nextId);
    if (!next) {
      issues.push(`Edge from "${current.data.label}" points to missing node.`);
      break;
    }
    current = next;
  }

  const unreachable = nodes.filter((n) => !visited.has(n.id));
  unreachable.forEach((n) =>
    issues.push(`"${n.data.label}" is unreachable from Start.`),
  );

  const hasStart = nodes.some((n) => n.data && n.data.kind === 'start');
  const hasEnd = nodes.some((n) => n.data && n.data.kind === 'end');
  if (!hasEnd) issues.push('No End node found.');

  return { steps, issues, hasStart, hasEnd };
}

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});