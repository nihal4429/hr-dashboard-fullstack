# HR Workflow Automation Dashboard – Fullstack (Advanced)

- Frontend: React + Vite + TypeScript + React Flow
- Backend: Node + Express (mock APIs)

### Major features

- Workflow canvas with custom Start / Task / Approval / Automated / End nodes
- Per-node configuration forms (different fields per node type)
- Mock API:
  - `GET /api/workflow` / `POST /api/workflow` – load & save workflow
  - `GET /api/automations` – available automated actions + parameter schemas
  - `POST /api/simulate` – run workflow simulation, return trace + structural issues
- Sandbox panel that calls `/api/simulate`
- Node delete button, Start/End presence helpers, Flow Objectives to add nodes

## How to run

```bash
npm install       # installs root + client + server deps
npm run dev       # runs client (5173) and server (4000)
```