pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS employees (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    personal_email TEXT NOT NULL,
    work_email TEXT NOT NULL UNIQUE,
    role_title TEXT NOT NULL,
    department TEXT NOT NULL,
    manager_name TEXT NOT NULL,
    start_date DATE NOT NULL,
    buddy_name TEXT,
    equipment_status TEXT DEFAULT 'Delivered',
    status TEXT CHECK(status IN ('pre_onboarding', 'active', 'completed', 'offboarded')) DEFAULT 'pre_onboarding',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS provisioning_tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id TEXT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    service_name TEXT NOT NULL,
    external_account TEXT,
    status TEXT CHECK(status IN ('pending', 'running', 'success', 'failed')) DEFAULT 'pending',
    details TEXT,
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
"#;
