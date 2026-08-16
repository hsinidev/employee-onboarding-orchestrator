# Teal Workflow — Automated Employee Onboarding & SaaS Provisioner

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-32-green?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Backend](https://img.shields.io/badge/Rust-2021%20Edition-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![SQLite WAL](https://img.shields.io/badge/SQLite-Embedded%20WAL-003B57?style=for-the-badge&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Automated IT provisioning desktop studio that orchestrates Google Workspace, Slack, GitHub, and Jira account creation, hardware checklists, and SOC2 onboarding audit logging.**

[Live Documentation](https://hsini.dev) • [Architecture Specification](./SPEC.md) • [Report Issue](https://github.com/hsinidev/32-employee-onboarding-orchestrator/issues)

</div>

---

## ⚡ Overview

**Teal Workflow — Automated Employee Onboarding & SaaS Provisioner (`32-employee-onboarding-orchestrator`)** is an enterprise-grade desktop automation application designed for **IT Operations, Employee Lifecycle, Access Provisioning & Compliance**. Built with **Tauri v2**, an embedded **Rust backend**, **SQLite Write-Ahead Logging (`WAL`) local storage**, and a **React 19 + Tailwind CSS** frontend, this workstation operates completely offline with zero external server dependencies, providing sub-millisecond local latency, data privacy, and built-in multi-model AI orchestration (Google Gemini, OpenAI ChatGPT, and local Ollama).

---

## 🎨 Visual Identity & Design System

- **Theme**: Teal Workflow (Multi-SaaS Key & Workflow Chevron)
- **Base Canvas (`bg-base`)**: `#050910` — Deep dark desktop background.
- **Surface Elevation (`surface`)**: `#0b1422` — High-contrast container cards.
- **Primary Accent (`accent`)**: `#0d9488` — Focus indicators, active status badges, and telemetry sparklines.
- **Typography**: `Plus Jakarta Sans` & `Inter` for crisp UI controls, paired with `JetBrains Mono` for telemetry values, currency, and IDs.

---

## 🌟 Key Capabilities & Feature Highlights

- 🚀 1-Click Multi-SaaS Provisioning: Concurrent creation of Google Workspace, Slack, GitHub team invites, and Jira seats.
- 📋 Interactive Departmental Checklists: Role-specific onboarding tracks for Engineering, Product, Sales, and Design.
- 🛡️ SOC2 Compliance Audit Vault: Cryptographically verifiable logs for all access grants and permission approvals.
- ⏱️ SLA Onboarding Countdown: Real-time tracking of new hire Day-1 readiness with milestone alerts.
- 📦 Zero-Cloud Desktop Host: Embedded SQLite with offline capability and instant native UI.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    A["User Interaction / External Webhooks"] --> B["Tauri v2 Native Rust Core"]
    B --> C["Embedded SQLite WAL Database"]
    C --> D["Fast Query Engine & State Cache"]
    D --> E["Tauri IPC Command Channel"]
    E --> F["React 19 High-Density Operations Canvas"]
    F --> G["Universal Multi-Model AI Engine (Gemini / OpenAI / Ollama)"]
    G --> H["Automated Local Action Execution & Export"]
```

---

## 🗄️ Embedded Database Schema (`rusqlite`)

The application persists all state in a local SQLite database utilizing Write-Ahead Logging (`WAL`) mode for concurrent reads and sub-millisecond transactions:

| Table Name | Description |
| :--- | :--- |
| `onboarding_employees` | New hire profiles, roles, departments, start dates, and onboarding progress |
| `provisioning_tasks` | Specific SaaS account tasks, API credentials targets, and execution statuses |
| `hardware_assignments` | Serial numbers, laptop models, security key allocations, and delivery tracking |
| `audit_compliance_logs` | Immutable audit records documenting provision approvals and timestamps |

---

## 🔌 Tauri v2 Native IPC Command Interface

| Command | Purpose |
| :--- | :--- |
| `fetch_onboarding_fleet` | Retrieves active onboarding roster, provision statuses, and team metrics |
| `execute_provisioning_step` | Triggers automated API account creation for selected SaaS tool |
| `finalize_onboarding_record` | Generates compliant Day-1 welcome packet and audit certificate |

---

## 📦 Dual-Distribution Directory Structure

```text
apps/32-employee-onboarding-orchestrator/dist/
├── desktop/
│   └── 32-employee-onboarding-orchestrator.exe      # Standalone Portable Windows Binary (Embedded SQLite + UI Assets)
└── web/
    ├── index.html          # Minified SPA Web Production Entrypoint
    └── assets/             # Optimized CSS & JavaScript Chunks
```

---

## 🚀 Getting Started & Local Development

### Prerequisites
1. **Node.js & pnpm**: Node.js `v20+` and pnpm `v9+` (`npm install -g pnpm`)
2. **Rust Toolchain**: `rustup default stable-x86_64-pc-windows-msvc`
3. **C++ Build Tools**: Visual Studio 2022 C++ Build Tools (MSVC v143)
4. **WebView2 Runtime**: Installed natively on Windows 10/11

### 1. Launch in Development Mode
```bash
# From the repository root
pnpm --filter @apps/32-employee-onboarding-orchestrator dev

# Or launch with Tauri native desktop window
pnpm --filter @apps/32-employee-onboarding-orchestrator tauri dev
```

### 2. Build Web Distribution (VPS / Cloud Hosting)
```bash
pnpm --filter @apps/32-employee-onboarding-orchestrator build
# Output will be located in apps/32-employee-onboarding-orchestrator/dist/web/
```

### 3. Build Standalone Portable Desktop Executable
```bash
pnpm --filter @apps/32-employee-onboarding-orchestrator exec tauri build --no-bundle
# Output standalone executable will be located in apps/32-employee-onboarding-orchestrator/dist/desktop/32-employee-onboarding-orchestrator.exe
```

---

## 🧠 Universal Multi-Model AI Engine

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

1. **Google Gemini**: High-speed cloud reasoning via `gemini-1.5-flash` or `gemini-1.5-pro`.
2. **OpenAI ChatGPT**: Flagship cloud reasoning via `gpt-4o-mini` or `gpt-4o`.
3. **Local Ollama (100% Offline & Private)**: Local LLM inference via `http://localhost:11434` (`llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`) for zero-token cost and complete privacy.

---

## 🛡️ License & Author

- **Author**: HSINI MOHAMED (<contact@hsini.dev>)
- **Repository**: [https://github.com/hsinidev/32-employee-onboarding-orchestrator](https://github.com/hsinidev/32-employee-onboarding-orchestrator)
- **License**: MIT License — Free for commercial and private use.
