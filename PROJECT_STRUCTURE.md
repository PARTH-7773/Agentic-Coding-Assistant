# Agentic Coding Assistant

## Project Structure & Architecture Guide

**Version:** 1.0.0  
**Purpose:** Reference for maintaining project folders, files, responsibilities and architecture.

---

# 1. Project Overview

This project is a multi-agent AI coding assistant that helps developers understand, modify, test and manage local code repositories.

The system contains three main applications:

1. **CLI:** Developer-facing terminal interface built with Bun, TypeScript and Ink.
2. **API:** Backend application built with NestJS and TypeScript.
3. **AI Engine:** Independent AI orchestration service built with Python, FastAPI and LangGraph.

The system follows a modular architecture with Harness Engineering as a foundational security and reliability layer.

## Technology Stack

| Component               | Technology                        |
| ----------------------- | --------------------------------- |
| CLI                     | Bun + TypeScript + Ink            |
| Backend API             | NestJS + TypeScript               |
| Backend runtime         | Node.js 26.15.1                   |
| AI Engine               | Python + FastAPI                  |
| Python package manager  | uv                                |
| Agent orchestration     | LangGraph                         |
| Primary database        | PostgreSQL                        |
| ORM                     | Prisma                            |
| Workflow persistence    | LangGraph PostgreSQL Checkpointer |
| Real-time communication | Socket.IO                         |
| Event distribution      | Redis                             |
| Vector database         | Qdrant                            |
| Command isolation       | Docker                            |
| Monorepo management     | Bun Workspaces                    |

---

# 2. Root Project Structure

```text
Agentic-Coding-Assistant/
│
├── apps/
│   ├── cli/
│   ├── api/
│   └── ai-engine/
│
├── packages/
│   ├── contracts/
│   ├── config/
│   └── typescript-config/
│
├── infrastructure/
│   ├── docker/
│   └── scripts/
│
├── docs/
├── scripts/
│
├── package.json
├── bun.lock
├── .env
├── .env.example
├── .gitignore
├── README.md
└── PROJECT_STRUCTURE.md
```

## Root-level responsibilities

### `apps/`

Contains independently running applications.

Each application has its own source code, configuration, dependencies and execution lifecycle.

### `packages/`

Contains reusable packages shared by multiple TypeScript applications.

Examples include shared contracts and TypeScript configurations.

### `infrastructure/`

Contains infrastructure configuration, Docker files and deployment resources.

### `docs/`

Contains architecture documentation, system design, technical decisions, API documentation and development guides.

### `scripts/`

Contains root-level development automation scripts.

Examples:

- Start development services.
- Run workspace checks.
- Validate project configuration.
- Execute development utilities.

---

# 3. Root Configuration Files

## `package.json`

**Purpose:** Root Bun workspace configuration.

Responsibilities:

- Defines project metadata.
- Declares workspace directories.
- Defines root-level dependencies and scripts.
- Declares expected runtime versions.
- Coordinates package management across TypeScript workspaces.

Example:

```json
{
  "name": "agentic-coding-assistant",
  "version": "0.1.0",
  "private": true,
  "packageManager": "bun@1.4.0",
  "engines": {
    "node": "26.15.1",
    "bun": "1.4.0"
  },
  "workspaces": ["apps/*", "packages/*"]
}
```

**Important:** The root package does not contain the dependencies of every application. Each application owns its dependencies.

## `bun.lock`

**Purpose:** Dependency lockfile.

Responsibilities:

- Records exact dependency resolutions.
- Ensures reproducible installations.
- Helps keep dependency versions consistent across development environments.

Do not manually edit this file.

## `.env`

**Purpose:** Local environment variables and development secrets.

Examples:

- Database connection strings.
- Redis connection string.
- Qdrant URL.
- LLM provider API keys.
- Internal service configuration.

Never commit this file to Git.

## `.env.example`

**Purpose:** Documents the environment variables required to run the project.

Contains placeholder values, not real credentials.

## `.gitignore`

**Purpose:** Prevents unnecessary and sensitive files from entering Git.

Examples:

```gitignore
.env
.env.*
!.env.example

node_modules/
dist/
coverage/

.venv/
__pycache__/
.pytest_cache/

*.log
.DS_Store
```

## `README.md`

**Purpose:** Main project introduction.

Should contain:

- Project description.
- Technology stack.
- Prerequisites.
- Installation instructions.
- Development commands.
- Architecture overview.
- Contribution guidelines.

## `PROJECT_STRUCTURE.md`

**Purpose:** Folder and file architecture reference.

This document explains where code belongs and why each folder exists.

Update it whenever important architectural changes are made.

---

# 4. Applications — `apps/`

# 4.1 CLI Application — `apps/cli/`

**Technology:** Bun + TypeScript + Ink + React.

The CLI is the interface through which developers interact with the coding assistant.

Expected structure:

```text
apps/cli/
│
├── src/
│   ├── commands/
│   ├── components/
│   ├── screens/
│   ├── hooks/
│   ├── services/
│   ├── socket/
│   ├── store/
│   ├── utils/
│   ├── types/
│   └── index.tsx
│
├── package.json
├── tsconfig.json
└── README.md
```

## Folder responsibilities

### `commands/`

Contains CLI commands and their handlers.

Examples:

- Start a coding session.
- Change execution mode.
- Resume a task.
- Cancel a running task.
- View task history.
- Manage permissions.

### `components/`

Reusable Ink components.

Examples:

- Header.
- Status indicator.
- Progress indicator.
- Agent activity display.
- Approval dialog.
- Diff viewer.
- Command output viewer.

### `screens/`

Larger terminal interface screens.

Examples:

- Main screen.
- Session screen.
- Task details.
- Settings screen.

### `hooks/`

Reusable React hooks.

Examples:

- Session lifecycle.
- Socket connection.
- Streaming task output.
- Keyboard interaction.

### `services/`

Application-level services.

Examples:

- API client.
- Authentication client.
- Workspace discovery.
- Session management.

### `socket/`

Socket.IO client integration.

Responsibilities:

- Connect to NestJS.
- Subscribe to task events.
- Reconnect after disconnection.
- Resume event streaming.
- Handle approval notifications.

### `store/`

Global client-side state.

Responsibilities:

- Active session.
- Current task.
- Agent activity.
- Connection status.
- Execution mode.
- Approval state.

### `utils/`

Small reusable utility functions.

### `types/`

CLI-specific types that are not shared contracts.

## Important files

### `index.tsx`

CLI application entry point.

Responsibilities:

- Bootstrap the terminal interface.
- Parse startup arguments through the command layer.
- Initialize the application.
- Render the main Ink interface.

### `package.json`

Contains CLI-specific dependencies and scripts.

---

# 4.2 Backend API — `apps/api/`

**Technology:** NestJS + TypeScript + Node.js.

The backend is responsible for application management, security, authorization, session management, task coordination and real-time communication.

Expected structure:

```text
apps/api/
│
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   │
│   ├── common/
│   ├── config/
│   ├── database/
│   ├── auth/
│   ├── users/
│   ├── workspaces/
│   ├── sessions/
│   ├── tasks/
│   ├── agents/
│   ├── events/
│   ├── gateway/
│   │
│   ├── harness/
│   │   ├── context/
│   │   ├── validation/
│   │   ├── tools/
│   │   ├── permissions/
│   │   ├── approvals/
│   │   ├── execution/
│   │   ├── verification/
│   │   ├── audit/
│   │   └── recovery/
│   │
│   ├── ai-engine/
│   └── mcp/
│
├── test/
├── package.json
├── tsconfig.json
├── nest-cli.json
└── README.md
```

This is the planned target structure, not a requirement to create every module immediately.

## Main backend files

### `main.ts`

NestJS application entry point.

Responsibilities:

- Create the NestJS application.
- Configure global validation.
- Configure middleware.
- Set global API prefixes.
- Configure CORS.
- Start the HTTP server.

### `app.module.ts`

Root NestJS module.

Responsibilities:

- Import feature modules.
- Configure application-wide dependencies.
- Establish the root dependency-injection structure.

## Backend module responsibilities

### `common/`

Reusable backend utilities.

Examples:

- Custom decorators.
- Guards.
- Interceptors.
- Filters.
- Pipes.
- Shared exceptions.

Avoid putting business logic here.

### `config/`

Centralized application configuration.

Examples:

- Environment validation.
- Database configuration.
- Redis configuration.
- AI Engine URL.
- Security settings.

### `database/`

Database integration.

Responsibilities:

- Prisma service.
- Prisma module.
- Database connection lifecycle.
- Database access configuration.

### `auth/`

Authentication and authorization identity.

Responsibilities:

- Login.
- Registration.
- Token management.
- Authentication guards.
- Current-user handling.

### `users/`

User management.

### `workspaces/`

Repository and workspace metadata.

Responsibilities:

- Register workspaces.
- Store workspace metadata.
- Manage workspace settings.
- Track workspace ownership.

The Local Runtime must independently validate actual filesystem access. A database workspace record is not sufficient authorization.

### `sessions/`

Coding assistant sessions.

Responsibilities:

- Create sessions.
- Manage session state.
- Store conversation references.
- Resume previous sessions.

### `tasks/`

Task lifecycle management.

Responsibilities:

- Create tasks.
- Manage task status.
- Handle cancellation.
- Track task execution.
- Prevent duplicate task execution.

### `agents/`

Agent execution metadata and coordination records.

Responsibilities:

- Track agent executions.
- Record agent lifecycle.
- Store execution metadata.
- Coordinate agent status.

Actual agent reasoning and orchestration belong in the Python AI Engine.

### `events/`

Durable task event management.

Responsibilities:

- Persist events.
- Allocate event sequence numbers.
- Replay missed events.
- Track event history.

### `gateway/`

Socket.IO communication.

Responsibilities:

- Handle CLI connections.
- Authenticate clients.
- Receive client events.
- Send real-time task updates.
- Handle reconnection and event replay.

---

# 5. Harness Engineering — `apps/api/src/harness/`

**Purpose:** Establish a controlled boundary between AI-generated actions and actual system operations.

This is one of the most important parts of the project.

The AI must never directly authorize or execute arbitrary operations.

## `context/`

Builds the context supplied to agents.

Responsibilities:

- Select relevant repository information.
- Apply context limits.
- Separate trusted instructions from untrusted repository content.
- Provide relevant file information.

## `validation/`

Validates agent-generated output.

Responsibilities:

- Validate structured responses.
- Validate tool arguments.
- Reject malformed output.
- Enforce strict schemas.

## `tools/`

Central Tool Registry.

Responsibilities:

- Register available tools.
- Define tool schemas.
- Describe tool capabilities.
- Define required permissions.
- Track tool versions.

## `permissions/`

Permission Policy Engine.

Responsibilities:

- Evaluate action permissions.
- Apply execution modes.
- Apply global, workspace and session policies.
- Enforce security restrictions.

Supported decisions:

- ALLOW
- ASK
- DENY

## `approvals/`

Human-in-the-Loop approval management.

Responsibilities:

- Request approval.
- Store approval records.
- Handle approval and rejection.
- Expire pending approvals.
- Prevent duplicate approval responses.
- Bind approvals to exact operations.

## `execution/`

Coordinates controlled execution through the Local Runtime.

Agents must request operations through this layer rather than executing shell commands themselves.

## `verification/`

Independently verifies operation results.

Examples:

- Confirm a file exists.
- Check file content.
- Inspect command exit codes.
- Run tests.
- Verify dependency changes.
- Inspect actual Git state.

## `audit/`

Records security-relevant activity.

Examples:

- Agent action proposals.
- Permission decisions.
- Human approvals.
- Tool executions.
- Verification results.

## `recovery/`

Handles interrupted and failed workflows.

Responsibilities:

- Retry safe operations.
- Recover task state.
- Handle execution timeouts.
- Prevent duplicate operations.
- Coordinate recovery with LangGraph checkpoints.

---

# 6. AI Engine — `apps/ai-engine/`

**Technology:** Python + FastAPI + LangGraph.

The AI Engine manages agent reasoning, workflow orchestration, model communication and repository intelligence.

Expected structure:

```text
apps/ai-engine/
│
├── app/
│   ├── main.py
│   ├── api/
│   ├── core/
│   ├── orchestration/
│   ├── agents/
│   ├── graph/
│   ├── prompts/
│   ├── llm/
│   ├── tools/
│   ├── context/
│   ├── memory/
│   ├── indexing/
│   ├── schemas/
│   └── services/
│
├── tests/
├── pyproject.toml
├── uv.lock
└── README.md
```

## Folder responsibilities

### `main.py`

FastAPI entry point.

Responsibilities:

- Initialize FastAPI.
- Register API routes.
- Configure application lifecycle.
- Initialize service dependencies.

### `api/`

HTTP endpoints exposed by the AI Engine.

### `core/`

Core application configuration.

Examples:

- Settings.
- Logging.
- Error handling.
- Service initialization.

### `orchestration/`

Coordinates AI workflows.

Responsibilities:

- Start workflows.
- Coordinate agents.
- Handle workflow execution.
- Manage interruptions and resumptions.

### `agents/`

Specialized AI agents.

Planned agents:

- Orchestrator Agent.
- Planner Agent.
- Research Agent.
- Coding Agent.
- Debugging Agent.
- Testing Agent.
- Review Agent.

Each agent should have clearly defined responsibilities and output contracts.

### `graph/`

LangGraph workflow definitions.

Responsibilities:

- Define graph nodes.
- Define transitions.
- Manage shared state.
- Configure checkpoints.
- Implement interrupts and resumptions.

### `prompts/`

System and agent prompt templates.

Prompts should be versioned and tested.

### `llm/`

LLM provider integrations.

Responsibilities:

- Model configuration.
- Provider clients.
- Model selection.
- Retry policies.
- Response normalization.

### `tools/`

AI-side tool interfaces.

These are action proposals or clients to approved tool capabilities, not unrestricted local execution implementations.

### `context/`

Prepares information for agents.

### `memory/`

Manages conversation and workflow memory.

### `indexing/`

Repository indexing and retrieval.

Responsibilities:

- File discovery.
- Code chunking.
- Embedding generation.
- Qdrant integration.
- Incremental indexing.

### `schemas/`

Pydantic models for runtime validation.

Python schemas must remain compatible with the shared TypeScript contract definitions through contract tests or generated schemas.

### `services/`

AI Engine application services.

Examples:

- Repository analysis.
- Context retrieval.
- Agent execution coordination.

---

# 7. Shared Packages — `packages/`

Shared packages contain reusable code across the TypeScript applications.

## 7.1 `packages/contracts/`

**Purpose:** Shared data contracts between TypeScript applications.

Expected structure:

```text
contracts/
├── package.json
└── src/
    ├── index.ts
    ├── common/
    ├── tasks/
    ├── sessions/
    ├── agents/
    ├── tools/
    └── events/
```

### `common/`

Common identifiers, enums and shared structures.

### `tasks/`

Task request and task status contracts.

### `sessions/`

Session-related contracts.

### `agents/`

Agent identity and execution contracts.

### `tools/`

Tool input and output contracts.

### `events/`

Socket.IO event payload contracts.

### `index.ts`

Central export entry point.

Example:

```typescript
export * from "./common/index.js";
export * from "./tasks/index.js";
export * from "./sessions/index.js";
export * from "./agents/index.js";
export * from "./tools/index.js";
export * from "./events/index.js";
```

**Important:** TypeScript contracts provide compile-time guarantees. Runtime schemas are also necessary for untrusted AI-generated data.

Python uses equivalent Pydantic schemas rather than importing TypeScript files directly.

## 7.2 `packages/config/`

**Purpose:** Reusable TypeScript application configuration.

Potential responsibilities:

- Shared environment configuration helpers.
- Logger configuration.
- Common application constants.
- Reusable configuration utilities.

Only place code here when multiple applications genuinely need it.

## 7.3 `packages/typescript-config/`

**Purpose:** Shared TypeScript compiler configuration.

Current structure:

```text
typescript-config/
├── package.json
├── base.json
├── node.json
└── react.json
```

### `base.json`

Common TypeScript compiler rules.

### `node.json`

Node.js application configuration.

Used by NestJS and other Node.js applications.

### `react.json`

React JSX configuration.

Used by the Ink CLI.

### `package.json`

Exposes the shared configurations through package exports.

---

# 8. Infrastructure — `infrastructure/`

## 8.1 `infrastructure/docker/`

Contains Docker-related configuration.

Planned structure:

```text
infrastructure/docker/
├── compose.yaml
├── redis/
├── qdrant/
└── sandbox/
```

### `compose.yaml`

Defines local infrastructure services.

Initial services:

- Redis.
- Qdrant.
- PostgreSQL.

PostgreSQL runs locally in Docker during development. The database will move to Neon PostgreSQL when preparing deployment.

### `redis/`

Redis configuration if customization becomes necessary.

### `qdrant/`

Qdrant configuration and initialization resources.

### `sandbox/`

Docker sandbox images and execution restrictions.

The sandbox should enforce:

- Workspace boundaries.
- Resource limits.
- Network restrictions.
- Process restrictions.
- Execution timeouts.

Docker isolation is one layer of security, not a complete security guarantee.

## 8.2 `infrastructure/scripts/`

Infrastructure management scripts.

Examples:

- Start infrastructure.
- Stop infrastructure.
- Reset local development services.
- Check infrastructure health.

---

# 9. Documentation — `docs/`

Documentation is organized by architectural subject.

Recommended structure:

```text
docs/
│
├── architecture/
│   ├── HLD.md
│   ├── LLD.md
│   └── system-context.md
│
├── harness/
│   ├── architecture.md
│   ├── security.md
│   ├── permissions.md
│   └── verification.md
│
├── database/
│   └── database-design.md
│
├── api/
│   └── api-design.md
│
├── events/
│   └── socket-events.md
│
├── development/
│   └── setup-guide.md
│
└── decisions/
    └── ADR-001-modular-monolith.md
```

### Architecture documentation

Contains High-Level Design (HLD), Low-Level Design (LLD), system context and component relationships.

### Harness documentation

Contains trust boundaries, permission architecture, security controls and verification policies.

### Database documentation

Contains entity relationships, database decisions and migration strategy.

### API documentation

Contains backend API contracts and endpoint design.

### Events documentation

Contains Socket.IO event contracts, sequence handling and replay behavior.

### Development documentation

Contains local environment setup and development workflows.

### Decisions documentation

Stores Architecture Decision Records (ADRs).

An ADR explains:

- The problem.
- Available alternatives.
- The selected decision.
- Why the decision was made.
- Consequences of the decision.

---

# 10. Root Scripts — `scripts/`

Contains scripts that coordinate the entire monorepo.

Examples:

```text
scripts/
├── check-env.ps1
├── dev.ps1
├── build.ps1
└── test.ps1
```

Scripts should automate repetitive development tasks rather than contain application business logic.

---

# 11. Important Architecture Rules

## Rule 1 — Keep applications independent

The CLI, NestJS API and Python AI Engine must have independent application lifecycles.

They communicate through defined APIs and event contracts.

## Rule 2 — Keep business logic inside its module

For example:

- Task business logic belongs in `tasks/`.
- Approval logic belongs in `harness/approvals/`.
- Permission decisions belong in `harness/permissions/`.

Avoid putting unrelated logic in `app.module.ts` or `common/`.

## Rule 3 — AI agents are untrusted

Never treat an agent's generated information as verified truth.

All agent-generated actions must pass through:

1. Runtime schema validation.
2. Tool capability validation.
3. Permission evaluation.
4. Human approval when required.
5. Controlled execution.
6. Independent verification.

## Rule 4 — The AI cannot authorize itself

An AI agent may propose an operation or request approval.

Only the trusted permission and approval system can authorize it.

## Rule 5 — Keep source-of-truth boundaries clear

| Information            | Source of truth                   |
| ---------------------- | --------------------------------- |
| Application records    | PostgreSQL                        |
| Workflow checkpoints   | LangGraph PostgreSQL Checkpointer |
| Actual project files   | Local filesystem                  |
| Actual command results | Execution runtime                 |
| Git state              | Git                               |
| Authorization          | Permission Engine                 |
| Task completion        | Verification Engine               |

## Rule 6 — Do not create unnecessary modules

Create a folder or module when it has a clear responsibility.

Do not create empty modules just because they appear in an architecture diagram.

## Rule 7 — Keep shared contracts small and explicit

Only share structures that multiple applications need.

Application-specific implementation types should remain inside their respective applications.

## Rule 8 — Document important architectural changes

Update this file when:

- A module is added or removed.
- Folder responsibilities change.
- A new application is introduced.
- Infrastructure changes.
- Shared package boundaries change.

---

# 12. Development Workflow

Recommended development sequence:

1. Establish the monorepo and shared configuration.
2. Initialize the NestJS API.
3. Initialize the CLI.
4. Initialize the Python AI Engine.
5. Configure local PostgreSQL, Redis and Qdrant.
6. Implement shared runtime contracts and validation.
7. Implement Harness Tool Registry and Output Validator.
8. Implement Permission Engine and Approval Manager.
9. Implement controlled Local Runtime.
10. Implement independent Verification Engine.
11. Integrate LangGraph orchestration.
12. Implement specialized agents.
13. Add repository indexing and semantic retrieval.
14. Implement long-running sessions and event recovery.
15. Add MCP integrations and future GitHub support.
16. Build evaluation and security test suites.

Do not give the Coding Agent unrestricted access to the repository before the Harness execution and permission boundaries are implemented and tested.

---

# 13. How to Maintain This Document

Whenever adding a new file or folder, answer these questions:

1. What responsibility does it have?
2. Which application or module owns it?
3. Why does it need to exist separately?
4. Which other modules depend on it?
5. Is it an application implementation, shared package, infrastructure resource or documentation?

Then update the relevant section of this document.

**Golden rule: A folder should represent a clear responsibility, not simply provide another place to put files.**

---

# Final Note

This is the planned architectural structure, not a requirement to create every listed directory immediately.

Some folders are already created; others will be introduced as their implementation phase begins.

Keep this document as the project's architectural reference and update it as the codebase evolves.

**The goal is not to have the most folders. The goal is to have clear ownership, low coupling, high maintainability and reliable system boundaries.**
