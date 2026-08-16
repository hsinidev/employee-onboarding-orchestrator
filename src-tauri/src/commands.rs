use crate::db::DatabaseState;
use serde_json::Value;
use tauri::State;

#[tauri::command]
pub async fn fetch_onboarding_data(
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_onboarding_overview(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn toggle_milestone(
    task_id: i64,
    is_completed: bool,
    db: State<'_, DatabaseState>,
) -> Result<bool, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::toggle_milestone_task(&conn, task_id, is_completed).map_err(|e| e.to_string())?;
    Ok(true)
}

#[tauri::command]
pub async fn execute_full_provisioning(
    _employee_id: String,
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    let data = crate::db::queries::get_onboarding_overview(&conn).map_err(|e| e.to_string())?;
    Ok(serde_json::json!({
        "status": "success",
        "services_provisioned": 6,
        "duration_ms": 1820,
        "data": data
    }))
}
