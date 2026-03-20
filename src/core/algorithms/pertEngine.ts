// src/core/algorithms/pertEngine.ts

import { Task, TaskId, PertNode } from '../entities/types';

/**
 * Motor principal de cálculo PERT/CPM.
 * Toma un array de tareas simples y devuelve un mapa de Nodos PERT resueltos.
 */
export function calculatePertNetwork(tasks: Task[]): Map<TaskId, PertNode> {
  if (tasks.length === 0) return new Map();

  const pertNetwork = new Map<TaskId, PertNode>();
  
  // ---------------------------------------------------------
  // FASE 1: Forward Pass (Tiempos Tempranos)
  // ---------------------------------------------------------
  const completedForward = new Set<TaskId>();
  let pendingForward = [...tasks];
  let madeProgress = true;

  while (madeProgress && pendingForward.length > 0) {
    madeProgress = false;
    for (let i = pendingForward.length - 1; i >= 0; i--) {
      const task = pendingForward[i];
      const allDependenciesMet = task.dependencies.every(depId => completedForward.has(depId));

      if (allDependenciesMet) {
        let earlyStart = 0;
        if (task.dependencies.length > 0) {
          const predecessorEFs = task.dependencies.map(depId => pertNetwork.get(depId)!.earlyFinish);
          earlyStart = Math.max(...predecessorEFs);
        }

        const earlyFinish = earlyStart + task.duration;
        
        // Inicializamos el nodo parcial
        pertNetwork.set(task.id, {
          ...task,
          earlyStart,
          earlyFinish,
          lateStart: 0, lateFinish: 0, slack: 0, isCritical: false // Se llenarán en la Fase 3
        });

        completedForward.add(task.id);
        pendingForward.splice(i, 1);
        madeProgress = true;
      }
    }
  }

  if (pendingForward.length > 0) {
    throw new Error("Fallo en Forward Pass: Dependencia circular o ID inválido detectado.");
  }

  // ---------------------------------------------------------
  // FASE 2: Mapeo de Sucesores e Identificación del Final
  // ---------------------------------------------------------
  // Para ir hacia atrás, necesitamos saber quién depende de quién.
  const successorsMap = new Map<TaskId, TaskId[]>();
  tasks.forEach(t => successorsMap.set(t.id, []));
  
  tasks.forEach(t => {
    t.dependencies.forEach(depId => {
      successorsMap.get(depId)?.push(t.id);
    });
  });

  // La duración del proyecto es el EF máximo de todas las tareas calculadas
  const projectDuration = Math.max(...Array.from(pertNetwork.values()).map(n => n.earlyFinish));

  // ---------------------------------------------------------
  // FASE 3: Backward Pass (Tiempos Tardíos y Holgura)
  // ---------------------------------------------------------
  const completedBackward = new Set<TaskId>();
  let pendingBackward = [...tasks];
  madeProgress = true;

  while (madeProgress && pendingBackward.length > 0) {
    madeProgress = false;
    for (let i = pendingBackward.length - 1; i >= 0; i--) {
      const task = pendingBackward[i];
      const successors = successorsMap.get(task.id) || [];
      
      // Una tarea puede calcularse hacia atrás si TODOS sus sucesores ya fueron calculados
      const allSuccessorsMet = successors.every(succId => completedBackward.has(succId));

      if (allSuccessorsMet) {
        let lateFinish = projectDuration; // Por defecto para tareas sin sucesores (Nodos finales)
        
        if (successors.length > 0) {
          // El LF es el mínimo LS de sus sucesores
          const successorLSs = successors.map(succId => pertNetwork.get(succId)!.lateStart);
          lateFinish = Math.min(...successorLSs);
        }

        const lateStart = lateFinish - task.duration;
        const slack = lateStart - pertNetwork.get(task.id)!.earlyStart; // LS - ES
        const isCritical = slack === 0;

        // Actualizamos el nodo en nuestro mapa principal
        const node = pertNetwork.get(task.id)!;
        node.lateStart = lateStart;
        node.lateFinish = lateFinish;
        node.slack = slack;
        node.isCritical = isCritical;

        completedBackward.add(task.id);
        pendingBackward.splice(i, 1);
        madeProgress = true;
      }
    }
  }

  return pertNetwork;
}