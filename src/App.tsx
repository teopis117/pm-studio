// src/App.tsx
import { useState, useMemo } from 'react';
import './index.css';
import { Task } from './core/entities/types';
import { calculatePertNetwork } from './core/algorithms/pertEngine';
import PertGraph from './presentation/features/PertDiagram/PertGraph';
import GanttChart from './presentation/features/GanttChart/GanttChart';
import TaskForm from './presentation/features/ControlPanel/TaskForm';

// Importamos nuestro nuevo adaptador de almacenamiento
import { saveProject, loadProject } from './infrastructure/storage/projectManager';

const initialTasks: Task[] = [
  { id: 'A', name: 'Requisitos', duration: 3, dependencies: [] },
  { id: 'B', name: 'Diseño DB', duration: 4, dependencies: ['A'] },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const network = useMemo(() => {
    try {
      return calculatePertNetwork(tasks);
    } catch (error) {
      console.error(error);
      return new Map();
    }
  }, [tasks]);

  const handleAddTask = (newTask: Task) => {
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  // --- NUEVOS CONTROLADORES DE ALMACENAMIENTO ---

  const handleSave = async () => {
    await saveProject(tasks);
  };

  const handleLoad = async () => {
    const loadedTasks = await loadProject();
    if (loadedTasks) {
      setTasks(loadedTasks); // Inyectamos los datos del disco duro en la memoria de React
    }
  };

  return (
    <div className="min-h-screen bg-nexus-dark p-4 flex flex-col">
      
      {/* HEADER ACTUALIZADO CON BOTONES */}
      <header className="mb-4 pl-2 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Nexus PM Studio</h1>
          <p className="text-xs text-slate-400">Motor de Escritorio Nativo Activo</p>
        </div>
        
        <div className="flex gap-3 pr-4">
          <button 
            onClick={handleLoad}
            className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-1.5 px-4 rounded text-sm transition-colors border border-slate-600 shadow-sm"
          >
            Abrir Proyecto (.nxp)
          </button>
          <button 
            onClick={handleSave}
            className="bg-nexus-accent hover:bg-emerald-600 text-white font-semibold py-1.5 px-4 rounded text-sm transition-colors shadow-md shadow-emerald-900/50"
          >
            Guardar Proyecto
          </button>
        </div>
      </header>
      
      {/* Layout Principal: Panel Lateral + Gráficos (SE MANTIENE IGUAL) */}
      <main className="flex-1 flex gap-4 overflow-hidden">
        <aside className="w-80 flex-shrink-0 flex flex-col">
          <TaskForm existingTasks={tasks} onAddTask={handleAddTask} />
        </aside>

        <section className="flex-1 bg-slate-200/50 rounded-xl p-4 flex flex-col gap-4 overflow-hidden">
          <div className="flex-1 bg-white rounded-lg shadow-md p-3 flex flex-col overflow-hidden">
             <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Red Topológica (PERT)</h2>
             <div className="flex-1 relative">
                <PertGraph networkData={network} />
             </div>
          </div>

          <div className="h-64 bg-white rounded-lg shadow-md p-3 flex flex-col overflow-hidden">
             <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Línea de Tiempo (Gantt)</h2>
             <div className="flex-1 overflow-auto">
                <GanttChart networkData={network} />
             </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;