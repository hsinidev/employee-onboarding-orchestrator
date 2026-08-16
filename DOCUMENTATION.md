# Comprehensive User Guide & Technical Manual: Employee Onboarding Orchestrator (`Teal Pathway Navigator`)

Welcome to the comprehensive documentation manual for **Teal Pathway Navigator** (Role-Based Onboarding Milestones, Multi-System IT Provisioning Webhook Automation, Interactive Checklist Progress, and 30-60-90 Day Goal Workstation).

---

## 1. Executive Overview & Problem Solved

New hire onboarding spans multiple departments (IT provisioning, HR documentation, security compliance training, and manager 30-60-90 day check-ins). Disconnected onboarding leads to delayed laptop setups, unassigned system permissions, and poor new hire retention.

**Teal Pathway Navigator** unifies employee onboarding with:
1. **Role-Based Onboarding Roadmaps**: Automatically provisions tailored 30-60-90 day roadmaps based on job role and engineering tier.
2. **Multi-System IT Provisioning Triggers**: Triggers automated webhooks to provision Google Workspace, GitHub org invites, Slack channels, and 1Password vaults.
3. **Interactive Milestone Checklist & Verification**: Real-time tracking of new hire progress with manager sign-off gates.
4. **AI Onboarding Copilot & FAQ Assistant**: Answers new hire questions regarding internal company policies, benefits, and development environments.

---

## 2. System Architecture & Onboarding Flow

```mermaid
graph TD
    A["New Hire Profile (Role, Department, Manager)"] --> B["Role-Based Roadmap Generator"]
    B --> C["IT Provisioning Webhook Dispatcher (GitHub, Slack, Google)"]
    C --> D["Onboarding Milestone Database (SQLite WAL)"]
    D --> E["Interactive 30-60-90 Day Task Engine"]
    E --> F["React 19 Tri-Zone Onboarding Navigator"]
    F --> G["AI Onboarding Policy & Setup Assistant"]
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  TEAL PATHWAY NAVIGATOR v2.0  [🟢 Active Hires: 14] [✅ IT Provisioned: 100%] [⏱️ 30d Check: 4] |
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: NEW HIRES   |  ZONE 2: 30-60-90 DAY ROADMAP         |  ZONE 3: PROVISIONING & COPILOT |
|                      |                                       |                                 |
|  👥 [Active Cohort]  |  Employee: Maya Lin (Senior Backend)  |  [IT System Provisioning Status]|
|  • Maya Lin (Day 12) |  Progress: [==========....] 68%       |  • Google Workspace: ✅ Active  |
|    "Senior Backend"  |                                       |  • GitHub Org Invite: ✅ Joined |
|  • Daniel Kim (Day 3)|  Week 2 Milestones:                   |  • Slack Channels (5): ✅ Added |
|    "Frontend Engineer|  [x] Clone repo & run dev environment |  • 1Password Vault:   ✅ Shared |
|  • Carlos R. (Day 45)|  [x] Review architecture spec doc     |                                 |
|                      |  [ ] Submit first pull request        |  [AI Onboarding Q&A Assistant]: |
|  📊 [Milestone Phase]|  [ ] Manager 1-on-1 feedback sync     |  New Hire: "How do I request    |
|  • Day 1-30: (8 hires|                                       |             AWS sandbox access?"|
|  • Day 31-60: (4)    |  [ 30-60-90 Day Goal Blueprint ]      |  Copilot: "Submit a ticket in   |
|  • Day 61-90: (2)    |  • 30d: Ship first production PR      |           #it-help with your ID"|
+----------------------+---------------------------------------+---------------------------------+
```

---

## 4. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS new_hires (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role_title TEXT NOT NULL,
    department TEXT NOT NULL,
    manager_email TEXT NOT NULL,
    start_date DATE NOT NULL,
    progress_percent INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS onboarding_tasks (
    id TEXT PRIMARY KEY,
    hire_id TEXT NOT NULL REFERENCES new_hires(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    phase TEXT NOT NULL, -- 'day_1_30', 'day_31_60', 'day_61_90'
    is_completed BOOLEAN DEFAULT FALSE,
    verified_by_manager BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `get_new_hire_cohort` | `{}` | `Vec<NewHireRecord>` |
| `provision_it_systems` | `{ hire_id: String }` | `ProvisioningReport` |
| `toggle_task_completion`| `{ task_id: String }` | `Result<(), String>` |
| `ask_onboarding_copilot`| `{ question: String }` | `String` |
