// src/presentation/features/PertDiagram/PertGraph.tsx

import { useMemo } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  Edge, 
  Node, 
  MarkerType 
} from 'reactflow';
import 'reactflow/dist/style.css'; // Estilos base críticos de React Flow

import CustomTaskNode from './CustomTaskNode';
import { PertNode, TaskId } from '../../../core/entities/types';

// Registramos nuestro componente personalizado para que React Flow lo reconozca
const nodeTypes = {
  pertNode: CustomTaskNode,
};

interface PertGraphProps {
  networkData: Map<TaskId, PertNode>;
}

export default function PertGraph({ networkData }: PertGraphProps) {
  
  // useMemo evita recalcular el layout en cada renderizado de React, optimizando el rendimiento
  const { nodes, edges } = useMemo(() => {
    const rfNodes: Node[] = [];
    const rfEdges: Edge[] = [];
    
    let xOffset = 0; // Posicionamiento horizontal muy básico inicial

    networkData.forEach((nodeData, id) => {
      // 1. Crear el Nodo de React Flow
      rfNodes.push({
        id: id,
        type: 'pertNode', // Llama a nuestro CustomTaskNode
        position: { x: xOffset, y: Math.random() * 200 }, // Posición inicial simple
        data: nodeData,
      });

      // Desplazamos el siguiente nodo un poco a la derecha
      xOffset += 250; 

      // 2. Crear las Aristas (Edges) basadas en las dependencias
      nodeData.dependencies.forEach(depId => {
        // Verificamos si la arista pertenece a la ruta crítica (ambos nodos son críticos)
        const depNode = networkData.get(depId);
        const isEdgeCritical = nodeData.isCritical && depNode?.isCritical;

        rfEdges.push({
          id: `e-${depId}-${id}`,
          source: depId,
          target: id,
          animated: isEdgeCritical, // Animamos el flujo si es la ruta crítica
          style: { 
            stroke: isEdgeCritical ? '#10b981' : '#94a3b8', // Esmeralda si es crítico, gris si no
            strokeWidth: isEdgeCritical ? 3 : 2 
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: isEdgeCritical ? '#10b981' : '#94a3b8',
          },
        });
      });
    });

    return { nodes: rfNodes, edges: rfEdges };
  }, [networkData]);

  return (
    <div className="w-full h-full border border-slate-200 rounded-lg overflow-hidden shadow-inner bg-slate-50">
      <ReactFlow 
        nodes={nodes} 
        edges={edges} 
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Background color="#cbd5e1" gap={16} />
        <Controls />
      </ReactFlow>
    </div>
  );
}