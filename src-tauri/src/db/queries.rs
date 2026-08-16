use rusqlite::{params, Connection, Result};
use serde_json::Value;

pub fn get_onboarding_overview(conn: &Connection) -> Result<Value> {
    let mut emp_stmt = conn.prepare(
        "SELECT id, full_name, personal_email, work_email, role_title, department, manager_name, start_date, buddy_name, equipment_status, status FROM employees ORDER BY start_date ASC"
    )?;

    let employees = emp_stmt.query_map([], |r| {
        Ok(serde_json::json!({
            "id": r.get::<_, String>(0)?,
            "full_name": r.get::<_, String>(1)?,
            "personal_email": r.get::<_, String>(2)?,
            "work_email": r.get::<_, String>(3)?,
            "role_title": r.get::<_, String>(4)?,
            "department": r.get::<_, String>(5)?,
            "manager_name": r.get::<_, String>(6)?,
            "start_date": r.get::<_, String>(7)?,
            "buddy_name": r.get::<_, Option<String>>(8)?,
            "equipment_status": r.get::<_, String>(9)?,
            "status": r.get::<_, String>(10)?,
        }))
    })?.collect::<Result<Vec<_>, _>>()?;

    let mut task_stmt = conn.prepare(
        "SELECT id, employee_id, service_name, external_account, status, details FROM provisioning_tasks"
    )?;

    let tasks = task_stmt.query_map([], |r| {
        Ok(serde_json::json!({
            "id": r.get::<_, i64>(0)?,
            "employee_id": r.get::<_, String>(1)?,
            "service_name": r.get::<_, String>(2)?,
            "external_account": r.get::<_, Option<String>>(3)?,
            "status": r.get::<_, String>(4)?,
            "details": r.get::<_, Option<String>>(5)?,
        }))
    })?.collect::<Result<Vec<_>, _>>()?;

    let mut mile_stmt = conn.prepare(
        "SELECT id, employee_id, milestone_phase, task_description, is_completed, completed_by_manager FROM milestone_checklists"
    )?;

    let milestones = mile_stmt.query_map([], |r| {
        Ok(serde_json::json!({
            "id": r.get::<_, i64>(0)?,
            "employee_id": r.get::<_, String>(1)?,
            "milestone_phase": r.get::<_, String>(2)?,
            "task_description": r.get::<_, String>(3)?,
            "is_completed": r.get::<_, i64>(4)? == 1,
            "completed_by_manager": r.get::<_, i64>(5)? == 1,
        }))
    })?.collect::<Result<Vec<_>, _>>()?;

    Ok(serde_json::json!({
        "employees": employees,
        "tasks": tasks,
        "milestones": milestones,
    }))
}

pub fn toggle_milestone_task(conn: &Connection, task_id: i64, is_completed: bool) -> Result<()> {
    conn.execute(
        "UPDATE milestone_checklists SET is_completed = ?1 WHERE id = ?2",
        params![if is_completed { 1 } else { 0 }, task_id],
    )?;
    Ok(())
}
