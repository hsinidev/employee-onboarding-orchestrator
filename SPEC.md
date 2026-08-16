# Employee Onboarding & SaaS Provisioning Orchestrator (`32-employee-onboarding-orchestrator`)

**Application ID**: `32`  
**Domain**: People Operations, IT SaaS Provisioning, 30-60-90 Day Milestones & Automated Team Introductions  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Teal Workflow (New Hire Provisioning & Milestone Studio)"
Designed to feel like a welcoming, high-efficiency PeopleOps command deck, featuring fresh teal-mint accents on deep slate surfaces, automated IT account provisioning checklists, and interactive 30-60-90 day milestone roadmaps.

- **Primary Color Palette**:
  - `bg-base`: `#050910` (Deep Operations Slate)
  - `surface-workflow`: `#0b1422` (Dark PeopleOps Canvas)
  - `surface-card`: `#122035` (Elevated Employee & Milestone Card)
  - `accent-teal`: `#0d9488` (Primary Action Teal)
  - `accent-mint`: `#10b981` (Provisioned / Milestone Complete Green)
  - `accent-amber`: `#f59e0b` (Pending Manager Sign-off Amber)
  - `accent-cyan`: `#06b6d4` (Slack / Team Introduction Signal)
  - `border-teal`: `#1d3350` (Subtle 1px Grid Border)
  - `text-primary`: `#f0fdfa` (Clean Mint White)
  - `text-secondary`: `#94a3b8` (Muted Steel Gray)

- **Typography & Font System**:
  - Primary UI Font: `Plus Jakarta Sans`, `Inter`, sans-serif
  - Monospace IT Font: `JetBrains Mono` (for corporate email addresses `alex@company.com`, temporary passwords, and GitHub handles)
  - Milestone Badges: Stepped horizontal pills (`Day 1: Setup`, `Day 30: First PR`, `Day 60: Independent Delivery`, `Day 90: Full Ownership`)

- **Window Layout & Structure (Provisioning & Milestone Deck)**:
  - **Zone 1 (Top New Hire Roster & Provisioning Ribbon - 72px fixed)**:
    - Active New Hires: `● Alex Mercer (Senior Frontend Eng - Starts Monday)`, `● Maya Lin (Product Designer)`.
    - Provisioning Health: Accounts Provisioned (`8/8 Services`), Equipment Shipped (`Tracking #1Z99...`), Welcome Pack (`Delivered`).
    - Quick Action: `➕ Add New Hire`, `⚡ Execute 1-Click Multi-SaaS Provisioning`.
  - **Zone 2 (Left Automated IT Provisioning Checklist - 440px fixed)**:
    - Service Provisioning Matrix:
      - `Google Workspace` (🟢 Active: `alex@acme.com`).
      - `GitHub Organization` (🟢 Invited: `@alexdev`).
      - `Slack Workspace` (🟢 Added to `#general`, `#eng-frontend`).
      - `1Password Team Vault` (🟢 Invited).
      - `Notion Team Space` (🟢 Permissions Configured).
  - **Zone 3 (Right 30-60-90 Day Milestone & Buddy Deck - Fluid Flex-1)**:
    - Interactive 30-60-90 Day Milestone Roadmap with manager sign-off checkboxes.
    - Automated Onboarding Buddy System: Assigns seasoned team buddy and schedules automated coffee chats.
    - 1-Click Team Intro Hub: Drafts and posts celebratory welcome introduction to Slack `#announcements`.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
Onboarding a new employee requires manually creating accounts across 10+ SaaS tools (Google Workspace, GitHub, Slack, 1Password, Notion), sending invite emails, and tracking paperwork. It takes 4+ hours per hire, and missing steps leave new hires waiting days with no access.

### Operational Solution
A native desktop onboarding hub that orchestrates multi-SaaS provisioning in Rust via official REST APIs and CLI wrappers (GitHub, Google Workspace, Slack, 1Password), tracks 30-60-90 day milestone progress in SQLite, and sends automated welcome messages and buddy pairing notifications.

```mermaid
graph TD
    A["New Hire Profile Form (Name, Role, Department)"] --> B["Rust Provisioning Engine (Tokio Parallel Async)"]
    B -->|"Google Admin SDK"| C["Create Corporate Google Workspace Email"]
    B -->|"GitHub Org API"| D["Send GitHub Team Invite"]
    B -->|"Slack SCIM / Users API"| E["Create Slack User & Invite to Channels"]
    B -->|"1Password CLI Wrapper"| F["Provision 1Password Vault Access"]
    C & D & E & F --> G["Local SQLite Onboarding DB"]
    G --> H["React 19 Teal Workflow UI"]
    H -->|"1-Click Action"| I["Post Welcome Announcement to Slack #general"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: onboarding_orchestrator.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS employees (
    id TEXT PRIMARY KEY,                       -- UUID v4
    full_name TEXT NOT NULL,
    personal_email TEXT NOT NULL,
    work_email TEXT NOT NULL UNIQUE,
    role_title TEXT NOT NULL,
    department TEXT NOT NULL,                  -- "engineering", "design", "sales", "marketing"
    manager_name TEXT NOT NULL,
    start_date DATE NOT NULL,
    buddy_id TEXT REFERENCES employees(id) ON DELETE SET NULL,
    status TEXT CHECK(status IN ('pre_onboarding', 'active', 'completed', 'offboarded')) DEFAULT 'pre_onboarding',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS provisioning_tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id TEXT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    service_name TEXT NOT NULL,                -- "google_workspace", "github", "slack", "1password", "notion"
    external_user_id TEXT,
    status TEXT CHECK(status IN ('pending', 'running', 'success', 'failed')) DEFAULT 'pending',
    error_message TEXT,
    completed_at DATETIME
);

CREATE TABLE IF NOT EXISTS milestone_checklists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id TEXT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    milestone_phase TEXT CHECK(milestone_phase IN ('day_1', 'day_30', 'day_60', 'day_90')) NOT NULL,
    task_description TEXT NOT NULL,
    is_completed INTEGER DEFAULT 0,
    completed_by_manager INTEGER DEFAULT 0,
    completed_at DATETIME
);

CREATE INDEX IF NOT EXISTS idx_emp_start ON employees(start_date);
CREATE INDEX IF NOT EXISTS idx_tasks_emp ON provisioning_tasks(employee_id);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct EmployeeOnboardingDTO {
    pub id: String,
    pub name: String,
    pub work_email: String,
    pub role: String,
    pub start_date: String,
    pub provisioning_progress_percent: u8,
    pub status: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct ProvisioningResultDTO {
    pub service: String,
    pub success: bool,
    pub error: Option<String>,
}

#[command]
pub async fn get_all_onboardings() -> Result<Vec<EmployeeOnboardingDTO>, String> {
    // Queries SQLite returning all new hires with provisioning progress
    Ok(vec![])
}

#[command]
pub async fn execute_full_provisioning(employee_id: String) -> Result<Vec<ProvisioningResultDTO>, String> {
    // Concurrently calls Google, GitHub, Slack, and 1Password APIs in Rust
    Ok(vec![])
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface EmployeeOnboarding {
  id: string;
  name: string;
  work_email: string;
  role: string;
  start_date: string;
  provisioning_progress_percent: number;
  status: 'pre_onboarding' | 'active' | 'completed' | 'offboarded';
}

export interface MilestoneItem {
  id: number;
  milestone_phase: 'day_1' | 'day_30' | 'day_60' | 'day_90';
  task_description: string;
  is_completed: boolean;
  completed_by_manager: boolean;
}
```

---

## 🌐 5. External APIs, SaaS Provisioning & Team Chat Hooks

| Integration | Protocol | Endpoint / CLI | Auth Mechanism |
| :--- | :--- | :--- | :--- |
| **Google Workspace Admin** | HTTPS REST | `POST /admin/directory/v1/users` | OAuth2 Service Account with JWT |
| **GitHub Organization API** | HTTPS REST | `POST /orgs/{org}/invitations` | Fine-Grained Personal Access Token |
| **Slack SCIM API** | HTTPS REST | `POST /api/scim/v2/Users` | `Bearer {SLACK_USER_TOKEN}` |
| **1Password CLI** | Local Subprocess | `op user provision --email ...` | Native 1Password CLI Session |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [Google Directory API Reference](https://developers.google.com/admin-sdk/directory/v1/guides) - *Creating users in Google Workspace*
- [GitHub Org Membership API](https://docs.github.com/en/rest/orgs/members) - *Inviting users to GitHub teams*
- [Slack SCIM API](https://api.slack.com/admins/scim) - *Managing corporate workspace users*

### Reference GitHub Repositories
- [googleworkspace/node-samples](https://github.com/googleworkspace/node-samples) - *Google Directory integration*
- [slackapi/node-slack-sdk](https://github.com/slackapi/node-slack-sdk) - *Slack API patterns*

### Realistic Onboarding Mock Payload (`test_data/new_hire_provisioning.json`)
```json
{
  "employee_id": "emp_991823a",
  "full_name": "Alex Mercer",
  "work_email": "alex.mercer@acme.com",
  "role": "Senior Frontend Engineer",
  "department": "Engineering",
  "start_date": "2026-08-18",
  "provisioning_status": {
    "google_workspace": { "status": "active", "created_email": "alex.mercer@acme.com" },
    "github": { "status": "invited", "team": "frontend-core" },
    "slack": { "status": "active", "default_channels": ["#general", "#engineering", "#eng-frontend"] },
    "onepassword": { "status": "active", "vault": "Engineering Shared" }
  },
  "milestones": {
    "day_1": [{ "task": "Complete security training and setup 2FA", "done": true }],
    "day_30": [{ "task": "Ship first production pull request", "done": false }]
  }
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: Multi-SaaS Provisioning Engine in Rust**:
  - Implement concurrent API clients for Google Workspace, GitHub Org, Slack, and 1Password.
  - Securely store API credentials in Windows DPAPI vault.
- [ ] **Phase 2: Automated 30-60-90 Day Milestone Tracker**:
  - Create standardized milestone templates tailored by department (Engineering, Sales, Design).
  - Track manager sign-off approvals in SQLite.
- [ ] **Phase 3: Teal Workflow React 19 Frontend**:
  - Design new hire overview cards with visual SaaS service status pills.
  - Build interactive milestone progress stepper with completion checkboxes.
- [ ] **Phase 4: Automated Slack Welcome Dispatcher**:
  - Generate formatted celebratory introduction cards with new hire photo and hobbies.
  - Post directly to Slack `#general` or `#announcements` on start date.
- [ ] **Phase 5: Onboarding Buddy Matcher**:
  - Pair new hires with experienced team buddies and schedule recurring 1-on-1 check-ins.
- [ ] **Phase 6: 1-Click Offboarding & Deprovisioning**:
  - Provide secure 1-click account revocation across all SaaS tools when an employee leaves.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Provisioning Speed**: 5 SaaS accounts created and provisioned concurrently in `< 2.4 seconds`.
- **Memory Footprint**: `< 44 MB` RAM in background monitoring mode.
- **Security Guarantee**: 0 plaintext temporary passwords stored; all credentials generated with cryptographically secure random entropy.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/32-employee-onboarding-orchestrator/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`32-employee-onboarding-orchestrator.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
