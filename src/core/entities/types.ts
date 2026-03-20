// src/core/entities/types.ts

export type TaskId = string;

/**
 * Representa la entrada de datos pura proporcionada por el usuario.
 */
export interface Task {
  id: TaskId;
  name: string;
  duration: number; // Duración en unidades de tiempo (ej. días)
  dependencies: TaskId[]; // IDs de las tareas que deben terminar antes de que esta comience
}

/**
 * Representa un Nodo ya calculado por nuestro motor matemático PERT/CPM.
 * Extiende la tarea original con la inteligencia de tiempos.
 */
export interface PertNode extends Task {
  earlyStart: number;  // ES: Inicio más temprano posible
  earlyFinish: number; // EF: Fin más temprano posible (ES + duración)
  lateStart: number;   // LS: Inicio más tardío permitido sin retrasar el proyecto
  lateFinish: number;  // LF: Fin más tardío permitido
  slack: number;       // Holgura: (LS - ES) o (LF - EF). Si es 0, es crítica.
  isCritical: boolean; // Flag para UI: ¿Pertenece a la Ruta Crítica?
}

/**
 * Representa el proyecto global.
 */
export interface Project {
  id: string;
  title: string;
  tasks: Task[];
}