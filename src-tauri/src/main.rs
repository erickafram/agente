// Prevents additional console window on Windows in release
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{Manager, WindowEvent};

#[tauri::command]
fn set_window_opacity(window: tauri::Window, opacity: f64) -> Result<(), String> {
    window.set_opacity(opacity).map_err(|e| e.to_string())
}

#[tauri::command]
fn toggle_always_on_top(window: tauri::Window) -> Result<bool, String> {
    let is_on_top = window.is_always_on_top().map_err(|e| e.to_string())?;
    window.set_always_on_top(!is_on_top).map_err(|e| e.to_string())?;
    Ok(!is_on_top)
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_sql::Builder::default().build())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .plugin(tauri_plugin_shell::init())
        .setup(|app| {
            let window = app.get_webview_window("main").unwrap();
            
            // Set initial opacity
            window.set_opacity(0.95).unwrap();
            
            // Handle window events
            window.on_window_event(|event| {
                if let WindowEvent::Focused(focused) = event {
                    // Optional: Add behavior when window gains/loses focus
                    println!("Window focused: {}", focused);
                }
            });

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            set_window_opacity,
            toggle_always_on_top
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}


