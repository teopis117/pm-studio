// src/presentation/features/PertDiagram/CustomTaskNode.tsx

import { Handle, Position } from 'reactflow';
import { PertNode } from '../../../core/entities/types';

// La interfaz de props que React Flow inyecta en los nodos personalizados
interface CustomTaskNodeProps {
  data: PertNode;
}

export default function CustomTaskNode({ data }: CustomTaskNodeProps) {
  // Evaluamos si el nodo pertenece a la ruta crítica
  const isCritical = data.isCritical;
  
  // Clases dinámicas de Tailwind basadas en el estado crítico
  const borderColor = isCritical ? 'border-nexus-accent' : 'border-nexus-primary';
  const shadowColor = isCritical ? 'shadow-nexus-accent/50' : 'shadow-nexus-primary/20';
  const headerBg = isCritical ? 'bg-nexus-accent text-white' : 'bg-nexus-primary text-white';

  return (
    <div className={`flex flex-col bg-white rounded-md border-2 ${borderColor} shadow-lg ${shadowColor} w-48 text-xs font-sans overflow-hidden transition-all duration-300 hover:scale-105`}>
      
      {/* Puerto de entrada (Dependencias previas) */}
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-slate-400" />

      {/* Cabecera: ID y Nombre */}
      <div className={`px-2 py-1 text-center font-bold truncate ${headerBg}`}>
        {data.id} - {data.name}
      </div>

      {/* Cuadrícula de PERT (Cruz) */}
      <div className="grid grid-cols-3 grid-rows-2 text-center divide-x divide-y divide-slate-200 text-slate-700">
        {/* Fila Superior: Tiempos Tempranos y Duración */}
        <div className="p-1 flex flex-col items-center justify-center bg-slate-50">
          <span className="text-[10px] text-slate-400">ES</span>
          <span className="font-semibold">{data.earlyStart}</span>
        </div>
        <div className="p-1 flex flex-col items-center justify-center bg-blue-50/50">
          <span className="text-[10px] text-slate-400">Dur</span>
          <span className="font-bold text-slate-900">{data.duration}</span>
        </div>
        <div className="p-1 flex flex-col items-center justify-center bg-slate-50">
          <span className="text-[10px] text-slate-400">EF</span>
          <span className="font-semibold">{data.earlyFinish}</span>
        </div>

        {/* Fila Inferior: Tiempos Tardíos y Holgura */}
        <div className="p-1 flex flex-col items-center justify-center bg-slate-50">
          <span className="text-[10px] text-slate-400">LS</span>
          <span className="font-semibold">{data.lateStart}</span>
        </div>
        <div className="p-1 flex flex-col items-center justify-center bg-slate-100">
          <span className="text-[10px] text-slate-400">Slack</span>
          <span className={`font-bold ${data.slack === 0 ? 'text-nexus-accent' : 'text-slate-600'}`}>
            {data.slack}
          </span>
        </div>
        <div className="p-1 flex flex-col items-center justify-center bg-slate-50">
          <span className="text-[10px] text-slate-400">LF</span>
          <span className="font-semibold">{data.lateFinish}</span>
        </div>
      </div>

      {/* Puerto de salida (Hacia tareas sucesoras) */}
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-slate-400" />
    </div>
  );
}