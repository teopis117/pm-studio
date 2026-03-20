// src/presentation/features/GanttChart/GanttChart.tsx

import { useMemo } from 'react';
import { PertNode, TaskId } from '../../../core/entities/types';

interface GanttChartProps {
  networkData: Map<TaskId, PertNode>;
}

export default function GanttChart({ networkData }: GanttChartProps) {
  // Parámetros de escala visual
  const DAY_WIDTH = 40;  // 40 píxeles por cada unidad de tiempo (día)
  const ROW_HEIGHT = 48; // Altura de cada fila de tarea
  const HEADER_HEIGHT = 40;
  const LABEL_WIDTH = 120; // Espacio para el nombre de la tarea a la izquierda

  // Pre-procesamos los datos para el renderizado
  const { tasks, maxTime } = useMemo(() => {
    const tasksArray = Array.from(networkData.values());
    if (tasksArray.length === 0) return { tasks: [], maxTime: 0 };
    
    // El fin del proyecto es el EF máximo
    const max = Math.max(...tasksArray.map(t => t.earlyFinish));
    return { tasks: tasksArray, maxTime: max };
  }, [networkData]);

  if (tasks.length === 0) return null;

  // Calculamos dimensiones dinámicas del SVG
  const svgWidth = LABEL_WIDTH + (maxTime * DAY_WIDTH) + 100; // +100px de margen derecho
  const svgHeight = HEADER_HEIGHT + (tasks.length * ROW_HEIGHT) + 20;

  return (
    <div className="w-full overflow-x-auto bg-white border border-slate-200 rounded-lg shadow-inner mt-6">
      <svg width={svgWidth} height={svgHeight} className="font-sans">
        
        {/* 1. Fondo y Líneas de Cuadrícula (Grid) */}
        <g className="grid-lines text-slate-200">
          {Array.from({ length: maxTime + 1 }).map((_, i) => (
            <line 
              key={`grid-${i}`}
              x1={LABEL_WIDTH + (i * DAY_WIDTH)} 
              y1={0} 
              x2={LABEL_WIDTH + (i * DAY_WIDTH)} 
              y2={svgHeight} 
              stroke="currentColor" 
              strokeWidth={i === 0 ? 2 : 1} 
              strokeDasharray={i > 0 ? "4,4" : "none"}
            />
          ))}
        </g>

        {/* 2. Cabecera de Tiempo (Días) */}
        <g className="time-header">
          <rect x={0} y={0} width={svgWidth} height={HEADER_HEIGHT} fill="#f8fafc" />
          <text x={10} y={25} fill="#64748b" className="text-xs font-bold uppercase tracking-wider">
            Tareas
          </text>
          {Array.from({ length: maxTime }).map((_, i) => (
            <text 
              key={`label-${i}`}
              x={LABEL_WIDTH + (i * DAY_WIDTH) + (DAY_WIDTH / 2)} 
              y={25} 
              fill="#64748b" 
              textAnchor="middle"
              className="text-xs font-semibold"
            >
              D{i + 1}
            </text>
          ))}
          <line x1={0} y1={HEADER_HEIGHT} x2={svgWidth} y2={HEADER_HEIGHT} stroke="#e2e8f0" strokeWidth="2" />
        </g>

        {/* 3. Renderizado de las Barras de Tareas */}
        <g className="task-bars">
          {tasks.map((task, index) => {
            const yPos = HEADER_HEIGHT + (index * ROW_HEIGHT);
            const xPos = LABEL_WIDTH + (task.earlyStart * DAY_WIDTH);
            const barWidth = task.duration * DAY_WIDTH;
            const isCritical = task.isCritical;

            return (
              <g key={task.id} className="transition-all duration-300 hover:opacity-80">
                {/* Línea divisoria de fila */}
                <line x1={0} y1={yPos + ROW_HEIGHT} x2={svgWidth} y2={yPos + ROW_HEIGHT} stroke="#f1f5f9" strokeWidth="1" />
                
                {/* Nombre de la tarea (Eje Y) */}
                <text x={10} y={yPos + (ROW_HEIGHT / 2) + 4} fill="#334155" className="text-sm font-medium">
                  {task.id} - {task.name.length > 10 ? task.name.substring(0,10) + '...' : task.name}
                </text>

                {/* La Barra del Gantt */}
                <rect 
                  x={xPos} 
                  y={yPos + 10} 
                  width={barWidth} 
                  height={ROW_HEIGHT - 20} 
                  rx={6} // Bordes redondeados
                  fill={isCritical ? '#10b981' : '#3b82f6'} // Verde si es crítico, azul si no
                  className="shadow-sm drop-shadow-md"
                />
                {task.slack > 0 && (
                  <g className="slack-indicator">
                    {/* Línea punteada que muestra hasta dónde puede retrasarse la tarea */}
                    <line 
                      x1={xPos + barWidth} 
                      y1={yPos + (ROW_HEIGHT / 2)} 
                      x2={LABEL_WIDTH + (task.lateFinish * DAY_WIDTH)} 
                      y2={yPos + (ROW_HEIGHT / 2)} 
                      stroke="#94a3b8" 
                      strokeWidth="4" 
                      strokeDasharray="4,4" 
                      className="opacity-60"
                    />
                    {/* Pequeño tope al final de la holgura */}
                    <line 
                      x1={LABEL_WIDTH + (task.lateFinish * DAY_WIDTH)} 
                      y1={yPos + (ROW_HEIGHT / 2) - 6} 
                      x2={LABEL_WIDTH + (task.lateFinish * DAY_WIDTH)} 
                      y2={yPos + (ROW_HEIGHT / 2) + 6} 
                      stroke="#94a3b8" 
                      strokeWidth="3" 
                    />
                  </g>
                )}

                {/* Texto de duración dentro de la barra */}
                {barWidth > 20 && (
                  <text 
                    x={xPos + (barWidth / 2)} 
                    y={yPos + (ROW_HEIGHT / 2) + 4} 
                    fill="#ffffff" 
                    textAnchor="middle"
                    className="text-xs font-bold pointer-events-none"
                  >
                    {task.duration}d
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}