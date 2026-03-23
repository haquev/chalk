use sqlx::sqlite::SqlitePool;
use std::path::Path;

pub async fn init_db(db_path: &Path) -> Result<SqlitePool, String> {
    let url = format!("sqlite:{}?mode=rwc", db_path.to_str().unwrap());
    let pool = SqlitePool::connect(&url).await.map_err(|e| e.to_string())?;
    
    // Initial migrations etc point
    Ok(pool)
}
