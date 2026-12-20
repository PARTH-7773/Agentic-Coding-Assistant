# Agentic Coding Assistant

An AI-powered coding assistant that works directly inside your local development repository. It understands codebases, plans engineering tasks, creates and modifies files, executes commands, runs tests, and verifies results through a controlled multi-agent architecture.

The project focuses on **reliable AI-assisted software development**, with security, human approval, execution verification, and recovery built into its foundation.

> The AI proposes. The Harness validates. The Permission Engine authorizes. The Runtime executes. Independent verification checks the result.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Vision](#vision)
- [Core Features](#core-features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Multi-Agent System](#multi-agent-system)
- [Harness Engineering](#harness-engineering)
- [Execution Modes](#execution-modes)
- [Permission and Approval System](#permission-and-approval-system)
- [Real-Time Communication](#real-time-communication)
- [Database Architecture](#database-architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Development Setup](#development-setup)
- [Environment Configuration](#environment-configuration)
- [Database Commands](#database-commands)
- [Running the Applications](#running-the-applications)
- [Testing](#testing)
- [Development Principles](#development-principles)
- [Development Roadmap](#development-roadmap)
- [Documentation](#documentation)
- [Current Project Status](#current-project-status)

---

# 1. Project Overview

Agentic Coding Assistant is a CLI-based AI coding system that allows developers to interact with their local repositories using natural language.

Instead of manually performing every development operation, developers can describe the desired outcome.

Example:

```text
our-ai

> Add JWT authentication to my NestJS application.
```

The assistant can:

1. Understand the user's request.
2. Explore the repository.
3. Analyze the existing architecture.
4. Create an implementation plan.
5. Identify relevant files.
6. Request approval when required.
7. Create or modify files.
8. Execute development commands.
9. Run tests and inspect errors.
10. Review changes.
11. Verify the requested outcome.
12. Report evidence-backed results.

The assistant operates through controlled tools rather than unrestricted access to the developer's computer.

---

# 2. Vision

Build a reliable AI engineering assistant that can independently perform complex development workflows while preserving developer control.

### Main objectives

- Understand existing repositories.
- Perform real-time file creation and modification.
- Support multiple specialized AI agents.
- Execute terminal commands through a controlled runtime.
- Support long-running development tasks.
- Stream execution progress to the CLI.
- Recover tasks after disconnections and application restarts.
- Require human approval for sensitive operations.
- Validate all AI-generated outputs.
- Independently verify completed operations.
- Support future GitHub and MCP integrations.

### Development philosophy

**Never blindly trust AI-generated information or execution claims.**

The system must rely on independently verifiable evidence rather than model-generated assertions.

---

# 3. Core Features

| Feature | Description | Status |
|---|---|---|
| CLI interface | Interactive terminal interface | In development |
| Local repository support | Work directly inside local projects | Planned |
| Repository exploration | Analyze files and project structure | Planned |
| Task planning | Break requests into smaller tasks | Planned |
| Multi-agent orchestration | Coordinate specialized agents | Planned |
| File operations | Create, edit, and delete repository files | Planned |
| Terminal execution | Run commands through Local Runtime | Planned |
| Docker isolation | Isolate risky command execution | Planned |
| Real-time streaming | Stream agent and task progress | Planned |
| Session recovery | Resume long-running tasks | Planned |
| Human approval | Approve sensitive operations | Architecture planned |
| Permission customization | Configure execution permissions | Architecture planned |
| Independent verification | Verify actual execution results | Architecture planned |
| Repository indexing | Support semantic code retrieval | Planned |
| MCP integration | Connect external developer tools | Future |
| GitHub integration | Create repositories and push code | Future |

---

# 4. Architecture

The project uses a monorepo architecture with independently running applications.

### High-level architecture

```mermaid
flowchart TD
    CLI[CLI Application<br/>Bun + TypeScript + Ink]
    API[NestJS Backend API]
    AI[Python AI Engine<br/>FastAPI + LangGraph]
    DB[(PostgreSQL)]
    REDIS[(Redis)]
    QDRANT[(Qdrant)]
    RUNTIME[Local Runtime]
    DOCKER[Docker Execution Sandbox]
    REPO[Local Repository]

    CLI <-->|Socket.IO| API
    API <-->|Internal API / Events| AI
    API <--> DB
    API <--> REDIS
    AI <--> DB
    AI <--> QDRANT
    AI --> API
    API --> RUNTIME
    RUNTIME --> REPO
    RUNTIME --> DOCKER
    DOCKER --> REPO
```

### Architectural components

| Component | Responsibility |
|---|---|
| CLI | Developer interaction |
| NestJS API | Application backend and orchestration coordination |
| Python AI Engine | AI agents and LangGraph workflows |
| PostgreSQL | Durable application data |
| Redis | Real-time event distribution |
| Qdrant | Semantic code retrieval |
| Local Runtime | Controlled filesystem and command execution |
| Docker | Isolated execution for risky operations |

### Architecture style

- Modular Monolith for NestJS.
- Independent Python AI Engine.
- Monorepo for shared contracts and development.
- Local-first deployment.
- Service boundaries that allow future independent deployment.

Avoid premature microservices. Extract components only when there is a clear architectural reason.

---

# 5. Technology Stack

## CLI Application

| Technology | Purpose |
|---|---|
| Bun | Runtime and package management |
| TypeScript | Application language |
| Ink | Terminal user interface |
| React | CLI component architecture |
| Commander.js | CLI command parsing |
| Socket.IO Client | Real-time communication |

## Backend API

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| NestJS | Backend framework |
| TypeScript | Application language |
| Prisma 7 | ORM and migrations |
| PostgreSQL adapter | Database connectivity |
| Socket.IO | Real-time communication |
| Joi | Configuration and structured data validation |
| class-validator | HTTP DTO validation |

## AI Engine

| Technology | Purpose |
|---|---|
| Python | AI service language |
| FastAPI | AI service API |
| LangGraph | Agent orchestration |
| Pydantic | Runtime data validation |
| LLM providers | Language model integrations |

## Infrastructure

| Technology | Purpose |
|---|---|
| PostgreSQL | Primary database |
| Redis | Event distribution and coordination |
| Qdrant | Vector database |
| Docker | Containerization and isolation |
| Docker Compose | Local infrastructure |
| Neon | Planned hosted PostgreSQL |

---

# 6. Multi-Agent System

The assistant uses specialized agents coordinated by an Orchestrator Agent.

### Initial agents

| Agent | Responsibility |
|---|---|
| Orchestrator | Coordinates the overall workflow |
| Planner | Breaks requests into implementation steps |
| Research | Explores and understands repositories |
| Coding | Creates and modifies code |
| Debugging | Diagnoses and fixes errors |
| Testing | Executes tests and validates behavior |
| Review | Reviews changes and identifies risks |

### Agent execution workflow

```mermaid
flowchart TD
    USER[User Request]
    ORCH[Orchestrator Agent]
    PLAN[Planner Agent]
    RESEARCH[Research Agent]
    CODE[Code Agent]
    DEBUG[Debugging Agent]
    TEST[Testing Agent]
    REVIEW[Review Agent]
    RESULT[Verified Result]

    USER --> ORCH
    ORCH --> PLAN
    PLAN --> RESEARCH
    RESEARCH --> CODE
    CODE --> DEBUG
    DEBUG --> TEST
    TEST --> REVIEW
    REVIEW --> RESULT
```

The actual execution order depends on task requirements.

Agents may work sequentially or in parallel when dependencies permit.

Agents do not execute unrestricted commands or directly authorize their own operations.

---

# 7. Harness Engineering

Harness Engineering is a foundational part of this project.

The system follows a Zero Trust approach toward AI-generated outputs.

### Core principle

**AI-generated information is untrusted until validated.**

The Harness is responsible for validating, controlling, and verifying operations proposed by AI agents.

### Harness components

| Component | Responsibility |
|---|---|
| Input Guard | Validates incoming data |
| Context Builder | Builds relevant repository context |
| Agent Output Validator | Validates structured agent responses |
| Tool Registry | Defines available tools and schemas |
| Tool Gateway | Validates and routes tool requests |
| Permission Engine | Evaluates authorization |
| Approval Manager | Handles human approval |
| Local Runtime | Executes controlled operations |
| Output Verifier | Independently checks results |
| Recovery Manager | Handles failures and retries |
| Audit System | Records important operations |
| Evaluation Engine | Tests agent reliability and security |

### Execution flow

```mermaid
flowchart TD
    A[Agent proposes operation]
    B[Validate tool schema]
    C[Evaluate permissions]
    D{Approval required?}
    E[Request human approval]
    F{Approved?}
    G[Local Runtime authorization]
    H[Execute operation]
    I[Verify actual result]
    J[Persist evidence]
    K[Return verified result]

    A --> B
    B --> C
    C --> D
    D -->|Yes| E
    E --> F
    F -->|No| X[Reject operation]
    F -->|Yes| G
    D -->|No| G
    G --> H
    H --> I
    I --> J
    J --> K
```

### Trust boundaries

The following must always be treated as untrusted:

- AI-generated responses.
- Agent-generated plans.
- Generated shell commands.
- Repository contents.
- External documentation.
- MCP tool responses.
- External API responses.
- Generated tool arguments.

Repository files and external documents must never override system or developer instructions.

---

# 8. Execution Modes

The default execution mode is **ASK**.

Users can customize the mode for individual sessions.

| Mode | Behavior |
|---|---|
| AUTO | Automatically performs operations allowed by policy |
| ASK | Requests approval for operations requiring human authorization |
| PLAN | Analyzes and prepares a plan without modifying the repository or executing commands |

### Example CLI commands

```bash
our-ai --mode ask
our-ai --mode auto
our-ai --mode plan
```

Inside a running session:

```text
/mode ask
/mode auto
/mode plan
```

Execution modes cannot override platform security restrictions.

---

# 9. Permission and Approval System

Permission customization is enabled.

Supported policy scopes:

- Global.
- Workspace.
- Session.

Permission decisions:

- ALLOW.
- ASK.
- DENY.

### Example policy categories

| Category | Example operations |
|---|---|
| Filesystem | Read, create, edit, delete |
| Terminal | Tests, build, shell commands |
| Packages | Install, update, remove |
| Database | Query, migration, reset |
| Git | Status, commit, push, branch |
| Network | External network access |
| MCP | External tool execution |
| Secrets | Access to sensitive values |

### Security requirements

- LLM output cannot authorize an action.
- Approval is bound to the exact operation.
- Changed operations require new approval.
- Rejected operations must not execute.
- Approval decisions must be persisted.
- Permission checks must happen again at execution time.
- Sensitive information must not appear in approval logs.

---

# 10. Real-Time Communication

Socket.IO is used for bidirectional communication between the CLI and NestJS API.

### Main events

| Event | Purpose |
|---|---|
| task:started | Task execution begins |
| agent:status | Agent status changes |
| agent:progress | Agent progress updates |
| file:created | File creation |
| file:updated | File modification |
| command:started | Command begins |
| command:output | Command output |
| test:completed | Test result |
| approval:required | Human approval requested |
| approval:resolved | Approval decision |
| task:completed | Task completes |
| task:failed | Task fails |

### Long-running session recovery

- Tasks must not depend on an active CLI connection.
- Durable events are stored in PostgreSQL.
- Redis distributes live events.
- Socket.IO handles reconnecting clients.
- The CLI tracks its last processed event sequence.
- The backend replays missed events.
- LangGraph checkpoints preserve workflow state.

A reconnection must not accidentally start duplicate task execution.

---

# 11. Database Architecture

PostgreSQL is the primary application database.

Prisma 7 provides database access and migration management.

### Application tables

| # | Table | Responsibility |
|---:|---|---|
| 1 | users | User accounts |
| 2 | workspaces | Local repositories |
| 3 | sessions | Assistant sessions |
| 4 | tasks | Coding tasks |
| 5 | messages | Conversation history |
| 6 | agents | Agent definitions |
| 7 | agent_executions | Agent execution history |
| 8 | task_dependencies | Task dependencies |
| 9 | task_events | Durable events |
| 10 | tool_executions | Harness tool execution |
| 11 | command_executions | Terminal executions |
| 12 | file_changes | Repository modifications |
| 13 | approvals | Human approvals |
| 14 | permission_policies | Permission configuration |
| 15 | audit_logs | Security auditing |
| 16 | verification_runs | Independent verification |
| 17 | mcp_servers | MCP server registration |
| 18 | mcp_tool_executions | MCP execution history |
| 19 | provider_configs | LLM provider configuration |
| 20 | llm_usage_records | Token and cost tracking |
| 21 | session_settings | Session configuration |
| 22 | workspace_indexes | Repository indexing status |
| 23 | indexed_files | Indexed file metadata |

These 23 tables describe the proposed complete application schema. Only the first five are currently implemented.

Other infrastructure-managed storage includes:

- Prisma migration history.
- LangGraph checkpoint tables.
- Redis event distribution.
- Qdrant vector collections.

See [Database Schema Documentation](docs/db.schema.md).

---

# 12. Project Structure

```text
Agentic-Coding-Assistant/
│
├── apps/
│   ├── api/                       # NestJS backend
│   │   ├── prisma/                # Prisma schema and migrations
│   │   ├── src/
│   │   │   ├── config/
│   │   │   ├── database/
│   │   │   ├── modules/
│   │   │   └── main.ts
│   │   ├── prisma.config.ts
│   │   └── package.json
│   │
│   ├── ai-engine/                 # Python AI Engine
│   │
│   └── cli/                       # Ink CLI application
│
├── packages/
│   ├── config/
│   ├── contracts/
│   └── typescript-config/
│
├── infrastructure/
│   ├── docker/
│   │   └── docker-compose.yml
│   └── scripts/
│
├── docs/
│   └── db.schema.md
│
├── scripts/
│
├── package.json
├── bun.lock
└── README.md
```

The structure will evolve as application modules are implemented.

---

# 13. Prerequisites

Install the following tools before starting development.

| Tool | Required version |
|---|---|
| Node.js | 26.15.1 |
| Bun | 1.4.0 |
| Python | 3.13.5 currently installed |
| uv | 0.13.0 |
| Docker Desktop | 29.9.3 currently installed |
| Docker Compose | 5.7.0 currently installed |
| Git | 2.51.0 currently installed |

Check installations:

```bash
node --version
bun --version
python --version
uv --version
docker --version
docker compose version
git --version
```

---

# 14. Development Setup

## 14.1 Clone the repository

```bash
git clone <repository-url>
cd Agentic-Coding-Assistant
```

GitHub integration is planned for a future development phase.

## 14.2 Install dependencies

From the project root:

```bash
bun install
```

Bun manages the TypeScript monorepo dependencies.

Node.js remains the selected runtime for the NestJS backend.

## 14.3 Start Docker infrastructure

Start PostgreSQL:

```bash
docker compose -f infrastructure/docker/docker-compose.yml up -d postgres
```

Check container status:

```bash
docker ps
```

Check PostgreSQL logs:

```bash
docker logs agentic-coding-assistant-db
```

## 14.4 Configure the API environment

Create `apps/api/.env` using the environment template.

Example:

```env
NODE_ENV=development
PORT=8080

DATABASE_URL="postgresql://agentic_admin:local_dev_password@localhost:5432/agentic_coding_assistant?schema=public"
```

Use secure credentials outside local development.

## 14.5 Apply database migrations

Validate the Prisma schema:

```bash
bun run --cwd apps/api prisma validate
```

Generate Prisma Client:

```bash
bun run --cwd apps/api prisma generate
```

Apply development migrations:

```bash
bun run --cwd apps/api prisma migrate dev
```

---

# 15. Environment Configuration

Each application should own its own environment configuration.

Example:

```text
apps/
├── api/
│   ├── .env
│   └── .env.example
│
├── ai-engine/
│   ├── .env
│   └── .env.example
│
└── cli/
    └── ...
```

Potential configuration variables:

### NestJS API

```env
NODE_ENV=development
PORT=8080
DATABASE_URL=
REDIS_URL=
AI_ENGINE_URL=
```

### Python AI Engine

```env
APP_ENV=development
APP_PORT=8000
DATABASE_URL=
REDIS_URL=
QDRANT_URL=
LLM_PROVIDER=
LLM_API_KEY=
```

These are configuration examples. Actual required variables will be defined and validated as each service is implemented.

Never commit real credentials.

---

# 16. Database Commands

Run commands from the repository root.

### Validate schema

```bash
bun run --cwd apps/api prisma validate
```

### Generate Prisma Client

```bash
bun run --cwd apps/api prisma generate
```

### Create a migration

```bash
bun run --cwd apps/api prisma migrate dev --name migration_name
```

### Apply production migrations

```bash
bun run --cwd apps/api prisma migrate deploy
```

### Inspect database

```bash
docker exec -it agentic-coding-assistant-db psql -U agentic_admin -d agentic_coding_assistant
```

Inside PostgreSQL:

```sql
\dt
\d tasks
SELECT * FROM "_prisma_migrations";
```

Exit:

```sql
\q
```

---

# 17. Running the Applications

## NestJS API

Development:

```bash
bun run --cwd apps/api start:dev
```

Build:

```bash
bun run --cwd apps/api build
```

Production:

```bash
bun run --cwd apps/api start:prod
```

Default API address:

```text
http://localhost:8080
```

## Python AI Engine

The AI Engine will use `uv` for environment and dependency management.

Planned development command:

```bash
uv run fastapi dev apps/ai-engine/src/main.py
```

Default AI Engine address:

```text
http://localhost:8000
```

The Python application entry point and scripts will be finalized when the AI Engine is implemented.

## CLI

The CLI application will be developed with Bun, TypeScript, React, and Ink.

Planned usage:

```bash
cd my-nextjs-project
our-ai
```

The CLI should identify the current repository and connect to the configured local backend.

---

# 18. Testing

Testing is required at every architectural boundary.

### Backend

```bash
bun run --cwd apps/api test
```

### Build verification

```bash
bun run --cwd apps/api build
```

### Required future testing categories

- Unit tests.
- API integration tests.
- Database integration tests.
- Socket.IO event tests.
- Agent output validation tests.
- Tool schema validation tests.
- Permission engine tests.
- Approval integrity tests.
- Local Runtime security tests.
- Command sandbox tests.
- File operation verification tests.
- Task recovery tests.
- End-to-end workflows.

AI-generated code and plans must not be considered correct merely because the model reports success.

---

# 19. Development Principles

## Reliability

- Persist important application state.
- Support task retries and cancellation.
- Prevent duplicate task execution.
- Recover long-running workflows.
- Preserve durable event history.

## Security

- Follow Zero Trust for AI-generated content.
- Validate every tool argument.
- Enforce workspace filesystem restrictions.
- Use controlled command execution.
- Require approval for sensitive operations.
- Never allow AI to authorize itself.
- Protect secrets.
- Maintain audit history.

## Scalability

- Use modular NestJS architecture.
- Keep the AI Engine independently deployable.
- Avoid unnecessary service fragmentation.
- Use PostgreSQL for durable records.
- Use Redis for event distribution.
- Use Qdrant for semantic retrieval.
- Introduce concurrency controls where needed.

## Maintainability

- Use strict TypeScript.
- Use Pydantic for Python runtime validation.
- Use shared, versioned contracts.
- Keep modules focused on clear responsibilities.
- Document architectural decisions.
- Use version-controlled migrations.
- Write automated tests.

---

# 20. Development Roadmap

| Phase | Work | Status |
|---|---|---|
| 1 | Monorepo and development environment | In progress |
| 2 | NestJS API foundation | In progress |
| 3 | PostgreSQL and Prisma integration | In progress |
| 4 | Authentication and workspace management | Planned |
| 5 | Session and task management | Planned |
| 6 | Python AI Engine foundation | Planned |
| 7 | Harness contracts and tool validation | Planned |
| 8 | Permission engine and approval workflow | Planned |
| 9 | Local Runtime and hybrid execution | Planned |
| 10 | LangGraph agent orchestration | Planned |
| 11 | Socket.IO streaming and task recovery | Planned |
| 12 | Independent verification and audit | Planned |
| 13 | Repository indexing and Qdrant | Planned |
| 14 | CLI implementation and integration | Planned |
| 15 | MCP and GitHub integrations | Future |

The roadmap may be adjusted as detailed design and implementation reveal dependencies.

---

# 21. Documentation

Project documentation is maintained under `docs/`.

| Document | Description |
|---|---|
| `README.md` | Project overview and development guide |
| `docs/db.schema.md` | Database architecture and table design |

Future documentation:

- `docs/architecture.md` — High-Level Design.
- `docs/system-design.md` — System architecture and component boundaries.
- `docs/hld.md` — High-Level Design specification.
- `docs/lld.md` — Low-Level Design specification.
- `docs/harness-engineering.md` — Harness architecture and trust boundaries.
- `docs/security.md` — Security model and threat analysis.
- `docs/api.md` — API specifications.
- `docs/events.md` — Socket.IO event contracts.
- `docs/agent-workflows.md` — Agent orchestration workflows.
- `docs/deployment.md` — Deployment architecture.

---

# 22. Current Project Status

### Completed

- [x] Root monorepo created.
- [x] Git initialized.
- [x] Bun workspace configured.
- [x] Shared TypeScript configuration created.
- [x] Shared contracts package created.
- [x] NestJS API scaffolded.
- [x] ESM configuration established.
- [x] Environment configuration initialized.
- [x] Global HTTP validation configured.
- [x] Tasks module created.
- [x] Initial unit tests passing.
- [x] Docker PostgreSQL configured.
- [x] Prisma 7 installed.
- [x] PostgreSQL adapter installed.
- [x] Initial Prisma schema created.
- [x] Initial migration applied.
- [x] Prisma Client generated.

### In progress

- [ ] PrismaService integration.
- [ ] Database-backed task persistence.
- [ ] Database integration tests.

### Planned

- [ ] Authentication.
- [ ] Workspace management.
- [ ] Session management.
- [ ] AI Engine.
- [ ] Harness Engineering implementation.
- [ ] Permission and approval system.
- [ ] Local Runtime.
- [ ] Multi-agent orchestration.
- [ ] Socket.IO event streaming.
- [ ] Long-running task recovery.
- [ ] Independent verification.
- [ ] CLI implementation.

---

# 23. Core Project Principle

This project is not just another AI wrapper around a language model.

It is an engineering system designed to control, validate, execute, and verify AI-driven software development workflows.

**The model proposes. The system validates. The user controls sensitive actions. The runtime executes. Evidence proves completion.**

---

**Project:** Agentic Coding Assistant  
**Architecture:** Modular Monolith + Independent AI Engine  
**Development Approach:** Local-first, security-first, verification-driven  
**Primary Database:** PostgreSQL  
**Orchestration:** LangGraph  
**Real-Time Communication:** Socket.IO