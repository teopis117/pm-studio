// src/presentation/features/ControlPanel/TaskForm.tsx

import { useState } from 'react';
import { Task, TaskId } from '../../../core/entities/types';

interface TaskFormProps {
  existingTasks: Task[];
  onAddTask: (task: Task) => void;
}

export default function TaskForm({ existingTasks, onAddTask }: TaskFormProps) {
  // Estado local del formulario
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [duration, setDuration] = useState<number | ''>('');
  const [selectedDeps, setSelectedDeps] = useState<TaskId[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // 1. Validaciones Críticas
    if (!id.trim() || !name.trim() || duration === '' || duration <= 0) {
      setError('Por favor, completa todos los campos correctamente.');
      return;
    }
    if (existingTasks.some(t => t.id === id.trim().toUpperCase())) {
      setError(`El ID '${id.toUpperCase()}' ya existe en el proyecto.`);
      return;
    }

    // 2. Construcción de la Entidad
    const newTask: Task = {
      id: id.trim().toUpperCase(), // Normalizamos IDs a mayúsculas (ej. 'A', 'B', 'TASK-1')
      name: name.trim(),
      duration: Number(duration),
      dependencies: selectedDeps,
    };

    // 3. Emitir y Limpiar
    onAddTask(newTask);
    setId('');
    setName('');
    setDuration('');
    setSelectedDeps([]);
  };

  const toggleDependency = (depId: TaskId) => {
    setSelectedDeps(prev => 
      prev.includes(depId) 
        ? prev.filter(id => id !== depId) 
        : [...prev, depId]
    );
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm flex flex-col h-full">
      <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Añadir Nueva Tarea</h3>
      
      {error && <div className="bg-red-50 text-red-600 text-xs p-2 rounded mb-4 border border-red-200">{error}</div>}

      <div className="flex gap-3 mb-4">
        <div className="w-1/3">
          <label className="block text-xs font-semibold text-slate-600 mb-1">ID Tarea</label>
          <input 
            type="text" value={id} onChange={e => setId(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-nexus-primary uppercase text-sm"
            placeholder="ej. H" maxLength={5}
          />
        </div>
        <div className="w-2/3">
          <label className="block text-xs font-semibold text-slate-600 mb-1">Nombre</label>
          <input 
            type="text" value={name} onChange={e => setName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-nexus-primary text-sm"
            placeholder="ej. Despliegue"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-600 mb-1">Duración (Días)</label>
        <input 
          type="number" min="1" value={duration} onChange={e => setDuration(Number(e.target.value))}
          className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-nexus-primary text-sm"
          placeholder="ej. 3"
        />
      </div>

      <div className="mb-6 flex-1 overflow-y-auto">
        <label className="block text-xs font-semibold text-slate-600 mb-2">Dependencias (Predecesoras)</label>
        {existingTasks.length === 0 ? (
          <p className="text-xs text-slate-400 italic">No hay tareas previas. Esta será la tarea inicial.</p>
        ) : (
          <div className="space-y-2 border border-slate-200 p-2 rounded bg-slate-50 max-h-40 overflow-y-auto">
            {existingTasks.map(task => (
              <label key={task.id} className="flex items-center space-x-2 text-sm cursor-pointer hover:bg-slate-100 p-1 rounded">
                <input 
                  type="checkbox" 
                  checked={selectedDeps.includes(task.id)}
                  onChange={() => toggleDependency(task.id)}
                  className="rounded border-slate-300 text-nexus-primary focus:ring-nexus-primary"
                />
                <span className="font-medium text-slate-700">{task.id}</span>
                <span className="text-slate-500 truncate">- {task.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <button 
        type="submit" 
        className="w-full bg-nexus-primary hover:bg-blue-600 text-white font-bold py-2.5 px-4 rounded transition-colors duration-200 shadow-md mt-auto"
      >
        + Integrar a la Red
      </button>
    </form>
  );
}