// src-tauri/src/main.rs
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::fs;
use rfd::FileDialog;

// Comando 1: Guarda el proyecto en el disco duro local
#[tauri::command]
fn save_project_to_disk(json_data: String) -> Result<String, String> {
    // Abrimos el explorador nativo del SO
    let file_path = FileDialog::new()
        .add_filter("Nexus Project", &["nxp", "json"]) // Creamos nuestra propia extensión .nxp
        .set_title("Guardar Proyecto Nexus")
        .save_file();

    match file_path {
        Some(path) => {
            // Si el usuario eligió una ruta, escribimos el archivo
            match fs::write(&path, json_data) {
                Ok(_) => Ok(format!("Proyecto guardado con éxito en {:?}", path)),
                Err(e) => Err(format!("Error crítico al escribir el archivo: {}", e)),
            }
        }
        None => Err("Operación cancelada por el usuario".into()),
    }
}

// Comando 2: Lee el proyecto desde el disco duro local
#[tauri::command]
fn load_project_from_disk() -> Result<String, String> {
    // Abrimos el explorador nativo del SO
    let file_path = FileDialog::new()
        .add_filter("Nexus Project", &["nxp", "json"])
        .set_title("Abrir Proyecto Nexus")
        .pick_file();

    match file_path {
        Some(path) => {
            // Si el usuario eligió un archivo, lo leemos como texto (String)
            match fs::read_to_string(&path) {
                Ok(data) => Ok(data),
                Err(e) => Err(format!("Error crítico al leer el archivo: {}", e)),
            }
        }
        None => Err("Operación cancelada por el usuario".into()),
    }
}

fn main() {
    tauri::Builder::default()
        // ¡CRÍTICO! Aquí registramos nuestras funciones para que React pueda llamarlas
        .invoke_handler(tauri::generate_handler![save_project_to_disk, load_project_from_disk])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}