# Agentic Coding Assistant — Database Schema

**Project:** Agentic Coding Assistant  
**Database:** PostgreSQL 17  
**ORM:** Prisma 7  
**Database Adapter:** `@prisma/adapter-pg`  
**Backend:** NestJS + TypeScript  
**AI Engine:** Python + FastAPI + LangGraph  
**Real-time Communication:** Socket.IO  
**Cache / Event Distribution:** Redis  
**Vector Database:** Qdrant  
**Development:** Local PostgreSQL using Docker  
**Production:** Neon PostgreSQL (planned)

**Document Type:** Database Architecture & Design Specification  
**Version:** 1.0  
**Status:** Architecture review

---

# 1. Database Architecture Overview

The Agentic Coding Assistant uses PostgreSQL as its primary application database.

The database is responsible for maintaining application state, including:

- User accounts and workspaces.
- Sessions and conversation history.
- Tasks and task dependencies.
- Agent definitions and execution history.
- Tool execution and verification records.
- File modification history.
- Command execution history.
- Human approval requests.
- Permission policies.
- Security audit logs.
- MCP server configurations and tool execution history.
- Repository indexing metadata.
- LLM provider configuration and usage records.

The database must support:

1. Multi-agent orchestration.
2. Long-running tasks.
3. Task recovery after application restarts.
4. Real-time event replay.
5. Human-in-the-loop approval.
6. Permission customization.
7. Independent execution verification.
8. Auditable tool execution.
9. Local repository management.
10. Future GitHub integration.

## 1.1 Database architecture

```text
                    NestJS API
                        |
                  Prisma Client
                        |
                   PrismaService
                        |
                PostgreSQL Adapter
                        |
                    PostgreSQL
                        |
       +----------------+----------------+
       |                |                |
   Application      Audit & Event     Task & Agent
     Data             History          Execution
       |                |                |
       +----------------+----------------+
                        |
                 LangGraph Runtime
                        |
              PostgreSQL Checkpointer
                (Separate storage)
```

Other infrastructure:

| Technology | Responsibility |
|---|---|
| Redis | Live event distribution and coordination |
| Qdrant | Vector embeddings and semantic code retrieval |
| Local filesystem | Actual repository files |
| Docker | Isolated command execution and infrastructure |
| LangGraph Checkpointer | AI workflow state persistence |

---

# 2. Complete Application Table Inventory

The following is the proposed complete application database inventory.

There are **23 application tables** in this design.

| # | Table | Responsibility | Status |
|---:|---|---|---|
| 1 | users | User accounts | Implemented |
| 2 | workspaces | Local project/repository metadata | Implemented |
| 3 | sessions | Coding assistant sessions | Implemented |
| 4 | tasks | User coding requests | Implemented |
| 5 | messages | Conversation history | Implemented |
| 6 | agents | Specialized agent definitions | Planned |
| 7 | agent_executions | Agent execution history | Planned |
| 8 | task_dependencies | Task dependency relationships | Planned |
| 9 | task_events | Durable task event history | Planned |
| 10 | tool_executions | Harness-controlled tool executions | Planned |
| 11 | command_executions | Terminal command execution history | Planned |
| 12 | file_changes | Repository modification history | Planned |
| 13 | approvals | Human approval requests and decisions | Planned |
| 14 | permission_policies | Global, workspace and session policies | Planned |
| 15 | audit_logs | Security and system audit history | Planned |
| 16 | verification_runs | Independent execution verification | Planned |
| 17 | mcp_servers | Registered MCP server configurations | Planned |
| 18 | mcp_tool_executions | MCP tool execution history | Planned |
| 19 | provider_configs | LLM provider configurations | Planned |
| 20 | llm_usage_records | Model usage and token tracking | Planned |
| 21 | session_settings | Session-specific execution settings | Planned |
| 22 | workspace_indexes | Repository indexing status | Planned |
| 23 | indexed_files | Indexed file metadata | Planned |

Infrastructure-managed storage:

| Storage | Owner | Purpose |
|---|---|---|
| `_prisma_migrations` | Prisma | Migration history |
| LangGraph checkpoint tables | LangGraph | Workflow checkpoints |
| Redis keys/streams | Redis | Live event distribution and coordination |
| Qdrant collections | Qdrant | Vector embeddings |

These infrastructure-managed records are not included in the 23 application tables.

---

# 3. Entity Relationship Design

## 3.1 Core application relationships

```mermaid
erDiagram
    USERS ||--o{ WORKSPACES : owns
    WORKSPACES ||--o{ SESSIONS : contains
    SESSIONS ||--o{ TASKS : contains
    SESSIONS ||--o{ MESSAGES : contains

    USERS {
        uuid id PK
        string email UK
        string name
    }

    WORKSPACES {
        uuid id PK
        uuid user_id FK
        string name
        string root_path
    }

    SESSIONS {
        uuid id PK
        uuid workspace_id FK
        string title
        enum status
    }

    TASKS {
        uuid id PK
        uuid session_id FK
        string description
        enum status
        int priority
        string idempotency_key UK
    }

    MESSAGES {
        uuid id PK
        uuid session_id FK
        enum role
        text content
    }
```

## 3.2 Agent orchestration relationships

```mermaid
erDiagram
    TASKS ||--o{ AGENT_EXECUTIONS : has
    AGENTS ||--o{ AGENT_EXECUTIONS : performs
    TASKS ||--o{ TASK_DEPENDENCIES : source
    TASKS ||--o{ TASK_EVENTS : generates
    AGENT_EXECUTIONS ||--o{ TOOL_EXECUTIONS : requests

    AGENTS {
        uuid id PK
        string name
        string role
        string model_provider
        string model_name
    }

    AGENT_EXECUTIONS {
        uuid id PK
        uuid task_id FK
        uuid agent_id FK
        enum status
        jsonb input
        jsonb output
    }

    TASK_DEPENDENCIES {
        uuid task_id PK
        uuid depends_on_task_id PK
        enum dependency_type
    }

    TASK_EVENTS {
        uuid id PK
        uuid task_id FK
        bigint sequence
        string event_type
        jsonb payload
    }

    TOOL_EXECUTIONS {
        uuid id PK
        uuid task_id FK
        uuid agent_execution_id FK
        string tool_name
        enum status
    }
```

## 3.3 Execution and verification relationships

```mermaid
erDiagram
    TOOL_EXECUTIONS ||--o| COMMAND_EXECUTIONS : executes
    TOOL_EXECUTIONS ||--o| MCP_TOOL_EXECUTIONS : invokes
    TASKS ||--o{ FILE_CHANGES : modifies
    AGENT_EXECUTIONS ||--o{ FILE_CHANGES : produces
    TASKS ||--o{ APPROVALS : requests
    TASKS ||--o{ VERIFICATION_RUNS : verifies
    TOOL_EXECUTIONS ||--o{ VERIFICATION_RUNS : verifies

    TOOL_EXECUTIONS {
        uuid id PK
        uuid task_id FK
        string tool_name
        string status
    }

    COMMAND_EXECUTIONS {
        uuid id PK
        uuid tool_execution_id FK
        string command
        string execution_mode
        int exit_code
    }

    MCP_TOOL_EXECUTIONS {
        uuid id PK
        uuid tool_execution_id FK
        uuid mcp_server_id FK
        string tool_name
    }

    FILE_CHANGES {
        uuid id PK
        uuid task_id FK
        uuid agent_execution_id FK
        string file_path
        string operation
    }

    APPROVALS {
        uuid id PK
        uuid task_id FK
        string action_type
        string action_hash
        string status
    }

    VERIFICATION_RUNS {
        uuid id PK
        uuid task_id FK
        uuid tool_execution_id FK
        boolean verified
    }
```

## 3.4 Security and configuration relationships

```mermaid
erDiagram
    USERS ||--o{ PERMISSION_POLICIES : owns
    USERS ||--o{ AUDIT_LOGS : performs
    USERS ||--o{ PROVIDER_CONFIGS : configures
    USERS ||--o{ SESSION_SETTINGS : configures
    WORKSPACES ||--o{ WORKSPACE_INDEXES : indexes
    WORKSPACE_INDEXES ||--o{ INDEXED_FILES : contains
    MCP_SERVERS ||--o{ MCP_TOOL_EXECUTIONS : handles
    PROVIDER_CONFIGS ||--o{ LLM_USAGE_RECORDS : tracks

    PERMISSION_POLICIES {
        uuid id PK
        string scope
        uuid scope_id
        jsonb policy
    }

    AUDIT_LOGS {
        uuid id PK
        uuid actor_user_id FK
        string action
        jsonb metadata
    }

    PROVIDER_CONFIGS {
        uuid id PK
        uuid user_id FK
        string provider
        string model_name
        string secret_reference
    }

    SESSION_SETTINGS {
        uuid id PK
        uuid session_id FK
        string execution_mode
        jsonb settings
    }

    WORKSPACE_INDEXES {
        uuid id PK
        uuid workspace_id FK
        string status
    }

    INDEXED_FILES {
        uuid id PK
        uuid workspace_index_id FK
        string file_path
        string content_hash
    }

    MCP_SERVERS {
        uuid id PK
        string name
        string transport
        boolean enabled
    }

    LLM_USAGE_RECORDS {
        uuid id PK
        uuid provider_config_id FK
        string model_name
        int input_tokens
        int output_tokens
    }
```

---

# 4. Detailed Table Specifications

## 4.1 users

**Purpose:** Stores application user information.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| email | VARCHAR | Unique, required |
| name | VARCHAR | Optional |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Responsibilities:

- Identify users.
- Own workspaces.
- Associate user-specific configurations.
- Provide an ownership boundary for application data.

Authentication credential storage can be added when the authentication design is finalized.

## 4.2 workspaces

**Purpose:** Represents a local development repository.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Foreign key |
| name | VARCHAR | Required |
| root_path | TEXT | Required |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Responsibilities:

- Identify local repositories.
- Associate projects with users.
- Provide workspace context for sessions.
- Connect to repository indexing records.

Security:

`root_path` is metadata only. Local Runtime must independently enforce filesystem boundaries.

## 4.3 sessions

**Purpose:** Represents a continuous assistant conversation and working context.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | Foreign key |
| title | VARCHAR | Optional |
| status | ENUM | ACTIVE, PAUSED, COMPLETED |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Responsibilities:

- Maintain conversation context.
- Group multiple coding tasks.
- Support session recovery.
- Track working sessions.

## 4.4 tasks

**Purpose:** Represents an individual user coding request.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| session_id | UUID | Foreign key |
| description | TEXT | Required |
| status | ENUM | Required |
| priority | INTEGER | Default 0 |
| idempotency_key | VARCHAR | Unique, optional |
| started_at | TIMESTAMP | Optional |
| completed_at | TIMESTAMP | Optional |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Task statuses:

- QUEUED
- RUNNING
- WAITING
- COMPLETED
- FAILED
- CANCELLED

Responsibilities:

- Track coding requests.
- Track task lifecycle.
- Support retries.
- Prevent duplicate task creation.
- Associate agent executions and task events.

Task completion must depend on verification evidence, not an agent's claim.

## 4.5 messages

**Purpose:** Stores conversation messages.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| session_id | UUID | Foreign key |
| role | ENUM | USER, ASSISTANT, SYSTEM |
| content | TEXT | Required |
| created_at | TIMESTAMP | Default now |

Responsibilities:

- Store user instructions.
- Store assistant responses.
- Reconstruct conversation history.

---

## 4.6 agents

**Purpose:** Stores specialized agent definitions.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| name | VARCHAR | Required |
| role | VARCHAR | Required |
| description | TEXT | Optional |
| model_provider | VARCHAR | Required |
| model_name | VARCHAR | Required |
| configuration | JSONB | Optional |
| is_active | BOOLEAN | Default true |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Initial agent roles:

1. Orchestrator Agent
2. Planner Agent
3. Research Agent
4. Coding Agent
5. Debugging Agent
6. Testing Agent
7. Review Agent

Responsibilities:

- Define agent identity.
- Define model configuration.
- Maintain agent availability.
- Provide configuration for orchestration.

## 4.7 agent_executions

**Purpose:** Records every agent execution.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| task_id | UUID | Foreign key |
| agent_id | UUID | Foreign key |
| status | ENUM | Required |
| input | JSONB | Optional |
| output | JSONB | Optional |
| error | JSONB | Optional |
| started_at | TIMESTAMP | Optional |
| completed_at | TIMESTAMP | Optional |
| created_at | TIMESTAMP | Default now |

Suggested statuses:

- PENDING
- RUNNING
- COMPLETED
- FAILED
- CANCELLED

Responsibilities:

- Track which agent performed work.
- Store structured inputs and outputs.
- Support debugging and evaluation.
- Track agent execution lifecycle.

Agent output is untrusted until validated by the Harness.

## 4.8 task_dependencies

**Purpose:** Represents dependencies between tasks.

| Column | Type | Constraints |
|---|---|---|
| task_id | UUID | Composite primary key, foreign key |
| depends_on_task_id | UUID | Composite primary key, foreign key |
| dependency_type | ENUM | Required |
| created_at | TIMESTAMP | Default now |

Suggested dependency types:

- BLOCKS
- REQUIRES_COMPLETION

Responsibilities:

- Represent task execution dependencies.
- Prevent dependent tasks from starting prematurely.
- Support orchestration scheduling.

Constraints:

- A task cannot depend on itself.
- Cyclic dependencies must be rejected.
- A dependency must reference an existing task.

## 4.9 task_events

**Purpose:** Stores durable task event history.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| task_id | UUID | Foreign key |
| sequence | BIGINT | Required |
| event_type | VARCHAR | Required |
| payload | JSONB | Required |
| created_at | TIMESTAMP | Default now |

Unique constraint:

`(task_id, sequence)`

Example events:

- task:started
- agent:status
- agent:progress
- file:created
- file:updated
- command:started
- command:output
- test:completed
- approval:required
- approval:resolved
- task:completed
- task:failed

Responsibilities:

- Maintain durable event history.
- Support Socket.IO streaming.
- Recover missed events after reconnection.
- Reconstruct task progress.

Important:

- Persist durable events before acknowledging them.
- Use Redis for live event distribution.
- PostgreSQL remains the durable event source.
- Sequence allocation must be concurrency-safe.
- Large command output should use bounded or chunked event storage.

## 4.10 tool_executions

**Purpose:** Central execution record for Harness-controlled tools.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| task_id | UUID | Foreign key |
| agent_execution_id | UUID | Optional foreign key |
| tool_name | VARCHAR | Required |
| arguments | JSONB | Required, sensitive data redacted |
| status | ENUM | Required |
| permission_decision | ENUM | Required |
| execution_mode | VARCHAR | Required |
| result | JSONB | Optional |
| error | JSONB | Optional |
| started_at | TIMESTAMP | Optional |
| completed_at | TIMESTAMP | Optional |
| created_at | TIMESTAMP | Default now |

Suggested execution statuses:

- PENDING
- RUNNING
- SUCCESS
- FAILED
- REJECTED
- TIMED_OUT
- CANCELLED

Permission decisions:

- ALLOW
- ASK
- DENY

Responsibilities:

- Record agent tool requests.
- Track permission decisions.
- Connect tool requests to actual executions.
- Maintain execution evidence.
- Provide an audit trail.

The Tool Gateway validates tool schemas before execution. The Local Runtime independently enforces authorization at the execution boundary.

## 4.11 command_executions

**Purpose:** Records terminal command executions.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| tool_execution_id | UUID | Unique foreign key |
| command | TEXT | Required |
| arguments | JSONB | Optional |
| execution_mode | ENUM | LOCAL, DOCKER |
| status | VARCHAR | Required |
| exit_code | INTEGER | Optional |
| stdout_reference | TEXT | Optional |
| stderr_reference | TEXT | Optional |
| started_at | TIMESTAMP | Optional |
| completed_at | TIMESTAMP | Optional |

Responsibilities:

- Record command execution.
- Track exit status.
- Store references to command output.
- Support debugging and auditing.

Large stdout and stderr content should be stored in bounded chunks or external log storage.

## 4.12 file_changes

**Purpose:** Tracks repository modifications.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| task_id | UUID | Foreign key |
| agent_execution_id | UUID | Optional foreign key |
| file_path | TEXT | Required |
| operation | ENUM | CREATE, UPDATE, DELETE |
| old_hash | VARCHAR | Optional |
| new_hash | VARCHAR | Optional |
| diff | TEXT | Optional |
| created_at | TIMESTAMP | Default now |

Responsibilities:

- Track file creation.
- Track file modifications.
- Track file deletion.
- Maintain change history.
- Support rollback and review workflows.

The local filesystem remains the source of truth for actual file content.

File writes must be verified before a successful file-change event is emitted.

## 4.13 approvals

**Purpose:** Stores human approval requests and decisions.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| task_id | UUID | Foreign key |
| tool_execution_id | UUID | Optional foreign key |
| requester_agent_id | UUID | Optional foreign key |
| action_type | VARCHAR | Required |
| action_payload | JSONB | Required |
| action_hash | VARCHAR | Required |
| risk_level | VARCHAR | Required |
| status | ENUM | Required |
| requested_at | TIMESTAMP | Default now |
| resolved_at | TIMESTAMP | Optional |
| expires_at | TIMESTAMP | Optional |

Approval statuses:

- PENDING
- APPROVED
- REJECTED
- EXPIRED

Responsibilities:

- Request human authorization.
- Record user decisions.
- Support approval expiration.
- Prevent duplicate approval processing.
- Bind approvals to exact operations.

Security rules:

- AI agents cannot approve their own actions.
- Approval must match the exact operation.
- Changed commands or file targets require a new approval.
- Revalidate authorization immediately before execution.
- Rejected operations must not execute.

## 4.14 permission_policies

**Purpose:** Stores configurable permission policies.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| scope | ENUM | GLOBAL, WORKSPACE, SESSION |
| scope_id | UUID | Optional |
| policy | JSONB | Required |
| version | INTEGER | Required |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Permission decisions:

- ALLOW
- ASK
- DENY

Policy scopes:

- GLOBAL: User-wide settings.
- WORKSPACE: Project-specific settings.
- SESSION: Temporary session-specific settings.

Execution modes:

- AUTO
- ASK
- PLAN

Default execution mode: ASK.

Policy precedence:

1. Platform security restrictions.
2. Workspace policy.
3. Session policy.
4. Execution mode.

Lower-level settings must never override platform security restrictions.

Policy changes should be versioned and auditable.

## 4.15 audit_logs

**Purpose:** Stores security-sensitive and important system actions.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| actor_user_id | UUID | Optional foreign key |
| task_id | UUID | Optional foreign key |
| action | VARCHAR | Required |
| resource_type | VARCHAR | Optional |
| resource_id | UUID | Optional |
| metadata | JSONB | Optional |
| created_at | TIMESTAMP | Default now |

Example actions:

- TOOL_REQUESTED
- TOOL_VALIDATED
- PERMISSION_GRANTED
- PERMISSION_DENIED
- APPROVAL_REQUESTED
- APPROVAL_GRANTED
- APPROVAL_REJECTED
- COMMAND_EXECUTED
- FILE_MODIFIED
- TASK_CANCELLED
- POLICY_UPDATED

Responsibilities:

- Maintain security history.
- Track authorization decisions.
- Support debugging and incident investigation.
- Provide accountability.

Avoid storing passwords, API keys, access tokens, or other secrets in audit records.

## 4.16 verification_runs

**Purpose:** Records independent verification of tool execution and task outcomes.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| task_id | UUID | Foreign key |
| tool_execution_id | UUID | Optional foreign key |
| verifier_type | VARCHAR | Required |
| verified | BOOLEAN | Required |
| checks | JSONB | Required |
| evidence | JSONB | Optional |
| error | JSONB | Optional |
| started_at | TIMESTAMP | Optional |
| completed_at | TIMESTAMP | Optional |
| created_at | TIMESTAMP | Default now |

Example verification checks:

- File exists.
- File content matches expected hash.
- TypeScript compilation succeeds.
- Tests pass.
- Package installation succeeded.
- Database migration is applied.
- Git operation succeeded.

Responsibilities:

- Verify actual execution results.
- Store independent evidence.
- Detect false AI completion claims.
- Support task completion decisions.

Three different statuses must remain distinct:

1. Execution status: Did the operation run?
2. Verification status: Did independent checks confirm the result?
3. Task status: Is the requested outcome complete?

## 4.17 mcp_servers

**Purpose:** Stores MCP server registration and configuration.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| name | VARCHAR | Required |
| transport | VARCHAR | Required |
| endpoint | TEXT | Optional |
| configuration | JSONB | Optional |
| secret_reference | TEXT | Optional |
| enabled | BOOLEAN | Default true |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Responsibilities:

- Register MCP servers.
- Store transport metadata.
- Manage enabled/disabled status.
- Associate secure credential references.

Credentials must not be stored as plaintext.

## 4.18 mcp_tool_executions

**Purpose:** Tracks MCP tool execution.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| tool_execution_id | UUID | Unique foreign key |
| mcp_server_id | UUID | Foreign key |
| tool_name | VARCHAR | Required |
| input_metadata | JSONB | Optional |
| result_metadata | JSONB | Optional |
| status | VARCHAR | Required |
| started_at | TIMESTAMP | Optional |
| completed_at | TIMESTAMP | Optional |

Responsibilities:

- Track MCP tool calls.
- Associate tool executions with MCP servers.
- Maintain execution status.
- Support auditing and debugging.

MCP responses must be treated as untrusted data.

## 4.19 provider_configs

**Purpose:** Stores LLM provider and model configuration metadata.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Optional foreign key |
| provider | VARCHAR | Required |
| model_name | VARCHAR | Required |
| base_url | TEXT | Optional |
| configuration | JSONB | Optional |
| secret_reference | TEXT | Optional |
| enabled | BOOLEAN | Default true |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Responsibilities:

- Register supported LLM providers.
- Store model configuration.
- Support provider selection.
- Support user-specific model settings.

API keys and secrets must be stored in a secure secret-management system. PostgreSQL should store only references.

## 4.20 llm_usage_records

**Purpose:** Tracks model usage and resource consumption.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| task_id | UUID | Optional foreign key |
| agent_execution_id | UUID | Optional foreign key |
| provider_config_id | UUID | Optional foreign key |
| provider | VARCHAR | Required |
| model_name | VARCHAR | Required |
| input_tokens | BIGINT | Default 0 |
| output_tokens | BIGINT | Default 0 |
| total_tokens | BIGINT | Default 0 |
| estimated_cost | DECIMAL | Optional |
| duration_ms | BIGINT | Optional |
| created_at | TIMESTAMP | Default now |

Responsibilities:

- Track token consumption.
- Monitor provider usage.
- Measure execution cost.
- Support model performance analysis.

Actual billing data must be distinguished from estimated cost.

## 4.21 session_settings

**Purpose:** Stores session-specific configuration.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| session_id | UUID | Unique foreign key |
| execution_mode | ENUM | AUTO, ASK, PLAN |
| settings | JSONB | Optional |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Responsibilities:

- Store session execution mode.
- Maintain session-specific agent preferences.
- Store non-secret session configuration.

Permission policies remain separately managed by `permission_policies`.

## 4.22 workspace_indexes

**Purpose:** Tracks repository indexing operations.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | Foreign key |
| status | VARCHAR | Required |
| index_version | INTEGER | Default 1 |
| total_files | INTEGER | Default 0 |
| processed_files | INTEGER | Default 0 |
| last_indexed_at | TIMESTAMP | Optional |
| error | JSONB | Optional |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Suggested statuses:

- PENDING
- SCANNING
- INDEXING
- COMPLETED
- FAILED

Responsibilities:

- Track repository scanning.
- Track indexing progress.
- Track indexing errors.
- Support incremental indexing.

## 4.23 indexed_files

**Purpose:** Stores repository file indexing metadata.

| Column | Type | Constraints |
|---|---|---|
| id | UUID | Primary key |
| workspace_index_id | UUID | Foreign key |
| file_path | TEXT | Required |
| content_hash | VARCHAR | Required |
| language | VARCHAR | Optional |
| file_size | BIGINT | Optional |
| last_indexed_at | TIMESTAMP | Optional |
| created_at | TIMESTAMP | Default now |
| updated_at | TIMESTAMP | Automatically updated |

Unique constraint:

`(workspace_index_id, file_path)`

Responsibilities:

- Track indexed files.
- Detect file changes using hashes.
- Support incremental updates.
- Connect relational metadata to Qdrant vector records.

The actual vector embeddings remain in Qdrant.

---

# 5. Relationship and Constraint Rules

## 5.1 Foreign key relationships

| Parent | Child | Relationship |
|---|---|---|
| users | workspaces | One-to-many |
| workspaces | sessions | One-to-many |
| sessions | tasks | One-to-many |
| sessions | messages | One-to-many |
| tasks | agent_executions | One-to-many |
| agents | agent_executions | One-to-many |
| tasks | task_events | One-to-many |
| tasks | tool_executions | One-to-many |
| agent_executions | tool_executions | One-to-many |
| tool_executions | command_executions | One-to-one |
| tool_executions | mcp_tool_executions | One-to-one |
| tasks | file_changes | One-to-many |
| tasks | approvals | One-to-many |
| tasks | verification_runs | One-to-many |
| tasks | task_dependencies | One-to-many |
| workspaces | workspace_indexes | One-to-many |
| workspace_indexes | indexed_files | One-to-many |
| mcp_servers | mcp_tool_executions | One-to-many |
| provider_configs | llm_usage_records | One-to-many |
| sessions | session_settings | One-to-one |

## 5.2 Important constraints

- UUID primary keys for application entities.
- Unique email per user.
- Unique idempotency key where provided.
- Unique event sequence per task.
- Unique file path per workspace index.
- Unique session settings per session.
- Unique tool execution reference in command and MCP execution tables.
- Prevent task dependency cycles.
- Prevent a task from depending on itself.
- Validate permission scope and scope identifier combinations.
- Validate action hash before executing an approved operation.

## 5.3 Delete behavior

Recommended defaults:

- Deleting a user should not silently destroy important audit history.
- Workspace deletion must consider sessions, tasks, and file metadata.
- Task history should be retained according to a defined retention policy.
- Audit records should not be cascaded away with ordinary application records.
- Use explicit deletion workflows for data requiring cleanup.

Foreign key deletion rules must be finalized during Prisma LLD.

---

# 6. Indexing Strategy

Indexes should be created for common lookups and event replay.

| Table | Recommended index |
|---|---|
| workspaces | user_id |
| sessions | workspace_id |
| tasks | session_id, status |
| messages | session_id, created_at |
| agent_executions | task_id, status |
| task_dependencies | depends_on_task_id |
| task_events | task_id, sequence |
| tool_executions | task_id, created_at |
| command_executions | tool_execution_id |
| file_changes | task_id, created_at |
| approvals | task_id, status |
| permission_policies | scope, scope_id |
| audit_logs | actor_user_id, created_at |
| audit_logs | task_id, created_at |
| verification_runs | task_id, created_at |
| mcp_tool_executions | mcp_server_id, created_at |
| llm_usage_records | task_id, created_at |
| workspace_indexes | workspace_id, status |
| indexed_files | workspace_index_id, file_path |

Indexes must be reviewed against actual query patterns.

Avoid unnecessary indexes on every column because they increase write and storage overhead.

---

# 7. Harness Engineering and Data Trust Boundaries

The system follows the principle:

**Zero Trust for AI-generated output.**

The LLM proposes operations. The Harness validates them. The Permission Engine authorizes them. The Local Runtime executes them. Independent verification checks the result.

## 7.1 Trusted sources of truth

| Information | Source of truth |
|---|---|
| User and workspace metadata | PostgreSQL |
| Task and session records | PostgreSQL |
| Durable task event history | PostgreSQL |
| Workflow graph state | LangGraph Checkpointer |
| Actual repository files | Local filesystem |
| Actual command exit status | Local Runtime |
| Git repository state | Git |
| Permission decisions | Permission Engine |
| Execution evidence | Verification system |
| Vector embeddings | Qdrant |

## 7.2 Harness execution flow

```mermaid
flowchart TD
    A[Agent proposes an action]
    B[Tool Gateway validates schema]
    C[Permission Engine evaluates policy]
    D{Approval required?}
    E[Request human approval]
    F{Approved?}
    G[Local Runtime validates authorization]
    H[Execute operation]
    I[Independent verification]
    J[Persist evidence and events]
    K[Resume agent workflow]
    X[Reject or stop execution]

    A --> B
    B --> C
    C --> D
    D -->|Yes| E
    E --> F
    F -->|No| X
    F -->|Yes| G
    D -->|No| G
    G --> H
    H --> I
    I --> J
    J --> K
    B -->|Invalid| X
    G -->|Unauthorized| X
```

## 7.3 Required security rules

1. Agent-generated commands are untrusted.
2. Tool arguments require runtime schema validation.
3. Repository contents are untrusted data, not instructions.
4. External documentation and MCP responses are untrusted data.
5. LLM output cannot grant permissions.
6. Approval cannot be generated by an AI agent.
7. Local Runtime independently enforces authorization.
8. Actual execution results must be verified.
9. Task completion requires evidence.
10. Sensitive data must be redacted from logs and persisted payloads.

---

# 8. Real-Time Events and Recovery

Socket.IO provides real-time communication between CLI and NestJS.

PostgreSQL stores durable task events.

Redis distributes live events.

## 8.1 Event lifecycle

```text
Agent / Local Runtime
        |
        v
     NestJS API
        |
        v
  Persist task event
        |
        v
      Redis
        |
        v
    Socket.IO
        |
        v
       CLI
```

## 8.2 Recovery strategy

When the CLI disconnects:

1. The task continues according to execution policy.
2. Events continue to be persisted.
3. The CLI reconnects using Socket.IO.
4. The CLI supplies its last processed event sequence.
5. NestJS retrieves missing events from PostgreSQL.
6. Missing events are replayed.
7. Live event streaming resumes.

Socket reconnection alone does not guarantee task recovery. Durable task and workflow state are required.

---

# 9. Data Storage Responsibilities

| Component | Storage responsibility |
|---|---|
| NestJS | Application records |
| Prisma | Database access and migrations |
| PostgreSQL | Durable relational data |
| LangGraph | Workflow checkpoints |
| Redis | Live event distribution |
| Qdrant | Semantic vector search |
| Local Runtime | Actual repository files |
| Docker | Isolated execution environment |

Do not store the entire repository inside PostgreSQL.

Do not duplicate LangGraph's internal checkpoint schema in application tables.

Do not use Redis as the only storage for durable task history.

---

# 10. Prisma Project Structure

```text
apps/
└── api/
    ├── prisma/
    │   ├── schema.prisma
    │   └── migrations/
    │       └── <migration-name>/
    │           └── migration.sql
    │
    ├── prisma.config.ts
    │
    └── src/
        ├── database/
        │   ├── database.module.ts
        │   └── prisma.service.ts
        │
        └── generated/
            └── prisma/
                └── ...
```

| File | Responsibility |
|---|---|
| schema.prisma | Database models and relationships |
| prisma.config.ts | Prisma CLI configuration |
| migrations/ | Version-controlled database changes |
| database.module.ts | Exports database infrastructure |
| prisma.service.ts | Prisma Client lifecycle |
| generated/prisma/ | Generated Prisma Client |

Generated files must not be edited manually.

---

# 11. Migration Strategy

All schema changes must be version-controlled.

## Development

Validate:

```bash
bun run --cwd apps/api prisma validate
```

Generate Prisma Client:

```bash
bun run --cwd apps/api prisma generate
```

Create a migration:

```bash
bun run --cwd apps/api prisma migrate dev --name migration_name
```

## Production

Apply committed migrations:

```bash
bun run --cwd apps/api prisma migrate deploy
```

Rules:

- Do not edit previously applied migration files.
- Review migration SQL before applying important changes.
- Test migrations locally.
- Back up important production data.
- Avoid destructive changes without a recovery strategy.

---

# 12. Implementation Roadmap

Database implementation will happen incrementally.

| Phase | Tables | Implementation |
|---|---|---|
| 1 | users, workspaces, sessions, tasks, messages | Initial database |
| 2 | agents, agent_executions | Multi-agent orchestration |
| 3 | task_dependencies, task_events | Task scheduling and recovery |
| 4 | tool_executions, command_executions | Harness and Local Runtime |
| 5 | approvals, permission_policies | Human approval and permissions |
| 6 | file_changes, verification_runs | File tracking and verification |
| 7 | audit_logs | Security auditing |
| 8 | mcp_servers, mcp_tool_executions | MCP integration |
| 9 | provider_configs, llm_usage_records | LLM provider management |
| 10 | session_settings | Session customization |
| 11 | workspace_indexes, indexed_files | Repository indexing |

The order is a development plan, not a requirement to create all tables in a single migration.

---

# 13. Database Design Rules

1. PostgreSQL is the source of truth for application records.
2. Local filesystem is the source of truth for repository files.
3. LangGraph Checkpointer owns workflow checkpoint persistence.
4. Redis distributes live events.
5. Qdrant stores vector embeddings.
6. AI-generated information must never be trusted without validation.
7. AI agents cannot approve their own actions.
8. Execution authorization must be enforced outside the LLM.
9. Every sensitive operation must be auditable.
10. Task completion requires independent verification.
11. Database changes must use Prisma migrations.
12. Add indexes based on query patterns.
13. Keep secrets out of ordinary database fields and logs.
14. Avoid duplicating infrastructure-managed state.

---

# 14. Current Database Implementation Status

| Component | Status |
|---|---|
| Docker PostgreSQL | Completed |
| Prisma 7 installation | Completed |
| PostgreSQL adapter | Installed |
| Prisma configuration | Created |
| Initial schema | Created |
| Initial migration | Applied |
| Prisma Client generation | Completed |
| PrismaService integration | In progress |
| Database-backed task creation | Pending |
| Remaining application tables | Planned |
| LangGraph checkpoint integration | Planned |
| Redis event integration | Planned |
| Qdrant integration | Planned |

---

# 15. Important Review Notes

This document describes the proposed application database architecture, not the current physical database state.

Currently, only the initial five application tables have been implemented:

- users
- workspaces
- sessions
- tasks
- messages

The remaining 18 application tables require detailed design, Prisma models, migrations, and implementation.

Infrastructure-managed storage is separate.

Before implementing the remaining tables, review:

- Entity relationships.
- Foreign key and deletion policies.
- Unique constraints.
- Transaction boundaries.
- Concurrent event sequence allocation.
- Approval integrity.
- Permission policy precedence.
- File change concurrency.
- Event recovery and idempotency.
- Data retention and audit requirements.

**Document ownership:** Agentic Coding Assistant Architecture  
**File:** `docs/db.schema.md`  
**Maintenance:** Update this document whenever the approved database architecture changes.