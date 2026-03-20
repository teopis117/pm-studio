// src/infrastructure/storage/projectManager.ts

import { invoke } from '@tauri-apps/api/core';
import { Task } from '../../core/entities/types';

/**
 * Convierte el estado de las tareas a JSON y llama al comando de Rust para guardar.
 */
export const saveProject = async (tasks: Task[]): Promise<void> => {
  try {
    // Formateamos el JSON con 2 espacios para que sea legible si se abre en un bloc de notas
    const jsonString = JSON.stringify(tasks, null, 2); 
    
    // Invocamos la función exacta que definimos en main.rs
    const response = await invoke('save_project_to_disk', { jsonData: jsonString });
    console.log(response); // Mensaje de éxito desde Rust
    
  } catch (error) {
    if (error !== "Operación cancelada por el usuario") {
      console.error("Error crítico guardando:", error);
      alert("Error al guardar el proyecto: " + error);
    }
  }
};

/**
 * Llama al comando de Rust para abrir el archivo y convierte el JSON de vuelta a objetos Task.
 */
export const loadProject = async (): Promise<Task[] | null> => {
  try {
    // Recibimos el String desde el disco duro a través de Rust
    const jsonString = await invoke<string>('load_project_from_disk');
    
    // Parseamos la cadena de texto de vuelta a nuestra interfaz TypeScript
    const parsedTasks: Task[] = JSON.parse(jsonString);
    return parsedTasks;
    
  } catch (error) {
    if (error !== "Operación cancelada por el usuario") {
      console.error("Error crítico cargando:", error);
      alert("Error al cargar el proyecto: " + error);
    }
    return null; // Retornamos null si el usuario cancela o hay un archivo corrupto
  }
};