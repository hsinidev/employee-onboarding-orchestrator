use rusqlite::{params, Connection, Result};

pub fn seed_initial_onboardings(conn: &Connection) -> Result<()> {
    let mut count_stmt = conn.prepare("SELECT COUNT(*) FROM employees")?;
    let count: i64 = count_stmt.query_row([], |r| r.get(0))?;
    if count > 0 {
        return Ok(());
    }

    let employees = vec![
        (
            "emp_1",
            "Alex Mercer",
            "alex.m.personal@gmail.com",
            "alex.mercer@acme.corp",
            "Senior Frontend Engineer",
            "Engineering",
            "Sarah Jenkins (VP Eng)",
            "2026-08-18",
            "David Sterling (Staff Eng)",
            "Delivered (MacBook Pro M3 Max)",
            "pre_onboarding",
        ),
        (
            "emp_2",
            "Maya Lin",
            "maya.lin.design@outlook.com",
            "maya.lin@acme.corp",
            "Lead Product Designer",
            "Design",
            "Oliver Vance (Head of Product)",
            "2026-08-25",
            "Rachel Green (Senior Designer)",
            "In Transit (UPS #1Z992A...)",
            "pre_onboarding",
        ),
        (
            "emp_3",
            "Carlos Ramirez",
            "carlos.r@fastmail.com",
            "carlos.ramirez@acme.corp",
            "Enterprise Account Executive",
            "Sales",
            "Jessica Miller (CRO)",
            "2026-08-10",
            "Michael Scott (Senior AE)",
            "Delivered (ThinkPad X1 Carbon)",
            "active",
        ),
    ];

    for e in employees {
        conn.execute(
            "INSERT INTO employees (id, full_name, personal_email, work_email, role_title, department, manager_name, start_date, buddy_name, equipment_status, status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)",
            params![e.0, e.1, e.2, e.3, e.4, e.5, e.6, e.7, e.8, e.9, e.10],
        )?;
    }

    // Provisioning tasks for emp_1
    let tasks_emp1 = vec![
        ("emp_1", "Google Workspace", "alex.mercer@acme.corp", "success", "Primary Gmail & Calendar created with 2FA enforced"),
        ("emp_1", "GitHub Organization", "@alexdev-mercer", "success", "Invited to @acmeworks org with write access to frontend-core"),
        ("emp_1", "Slack Workspace", "alex.mercer", "success", "Provisioned into #general, #eng-frontend, #watercooler"),
        ("emp_1", "1Password Team Vault", "alex.mercer@acme.corp", "success", "Vault invite dispatched with Master Key generator"),
        ("emp_1", "Notion Workspace", "alex.mercer@acme.corp", "success", "Granted edit rights to Engineering Wiki"),
        ("emp_1", "Figma Org Account", "alex.mercer@acme.corp", "pending", "Viewer permissions pending design team approval"),
    ];

    for t in tasks_emp1 {
        conn.execute(
            "INSERT INTO provisioning_tasks (employee_id, service_name, external_account, status, details, completed_at) VALUES (?1, ?2, ?3, ?4, ?5, CURRENT_TIMESTAMP)",
            params![t.0, t.1, t.2, t.3, t.4],
        )?;
    }

    // Milestones for emp_1
    let milestones_emp1 = vec![
        ("emp_1", "day_1", "Complete IT 2FA setup and security training orientation", 1, 1),
        ("emp_1", "day_1", "Meet Onboarding Buddy for virtual coffee and repo walkthrough", 1, 0),
        ("emp_1", "day_30", "Configure local development environment and run test suite", 1, 1),
        ("emp_1", "day_30", "Ship first production pull request to customer dashboard", 0, 0),
        ("emp_1", "day_60", "Lead first sprint feature planning and architecture review", 0, 0),
        ("emp_1", "day_90", "Conduct first autonomous on-call rotation and retro contribution", 0, 0),
    ];

    for m in milestones_emp1 {
        conn.execute(
            "INSERT INTO milestone_checklists (employee_id, milestone_phase, task_description, is_completed, completed_by_manager, completed_at) VALUES (?1, ?2, ?3, ?4, ?5, CURRENT_TIMESTAMP)",
            params![m.0, m.1, m.2, m.3, m.4],
        )?;
    }

    Ok(())
}
