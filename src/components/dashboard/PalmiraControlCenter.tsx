'use client';

import React, { useState, useCallback } from 'react';
import { 
  ReactFlow, 
  MiniMap, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  BackgroundVariant
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion } from 'framer-motion';
import { CameraNode, CameraNodeData } from '../nodes/CameraNode';
import CommandPanel from './SimpleCommandPanel';
import TacticalAIAssistant from '../../ai/TacticalAIAssistant';

// Tipos para el sistema
type CameraNodeType = Node<CameraNodeData, 'camera'>;

// Nodos de ejemplo para Palmira
const initialNodes: CameraNodeType[] = [
  {
    id: 'cam-1',
    type: 'camera',
    position: { x: 300, y: 150 },
    data: {
      label: 'BAR-PUERTO-COLOMBIA',
      online: true,
      confidence: 92,
      location: 'Puerto Colombia',
      tunnelStatus: 'active',
      ledgerHash: 'a1b2c3d4e5f67890123456789abcdef'
    }
  },
  {
    id: 'cam-2',
    type: 'camera',
    position: { x: 500, y: 250 },
    data: {
      label: 'PARQUE-DEL-AZUCAR',
      online: true,
      confidence: 87,
      location: 'Parque del Azúcar',
      tunnelStatus: 'active',
      ledgerHash: 'f1e2d3c4b5a67890123456789abcdef'
    }
  },
  {
    id: 'cam-3',
    type: 'camera',
    position: { x: 200, y: 350 },
    data: {
      label: 'BARRIO-ZAMORANO',
      online: false,
      confidence: 0,
      location: 'Barrio Zamorano',
      tunnelStatus: 'inactive',
      ledgerHash: 'c1d2e3f4a5b67890123456789abcdef'
    }
  },
  {
    id: 'cam-4',
    type: 'camera',
    position: { x: 600, y: 100 },
    data: {
      label: 'AV-LOS-ESTUDIANTES',
      online: true,
      confidence: 95,
      location: 'Av. Los Estudiantes',
      tunnelStatus: 'active',
      ledgerHash: 'b1a2f3e4d5c67890123456789abcdef'
    }
  },
  {
    id: 'cam-5',
    type: 'camera',
    position: { x: 400, y: 400 },
    data: {
      label: 'TERMINAL-TRANSMILENIO',
      online: true,
      confidence: 89,
      location: 'Terminal Transmilenio',
      tunnelStatus: 'active',
      ledgerHash: 'd1c2b3a4f5e67890123456789abcdef'
    }
  }
];

const initialEdges: Edge[] = [
  {
    id: 'e1-2',
    source: 'cam-1',
    target: 'cam-2',
    animated: true,
    style: { stroke: '#00f2ff', strokeWidth: 2 }
  },
  {
    id: 'e2-4',
    source: 'cam-2',
    target: 'cam-4',
    animated: true,
    style: { stroke: '#00f2ff', strokeWidth: 2 }
  },
  {
    id: 'e1-5',
    source: 'cam-1',
    target: 'cam-5',
    animated: true,
    style: { stroke: '#00f2ff', strokeWidth: 2 }
  }
];

// Configuración de tipos de nodos
const nodeTypes = {
  camera: CameraNode,
};

const PalmiraControlCenter: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  const closePanel = useCallback(() => {
    setSelectedNode(null);
  }, []);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header del Sistema */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="absolute top-0 left-0 right-0 z-10 bg-slate-900/80 backdrop-blur-xl border-b border-cyan-500/30"
      >
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-cyan-500 rounded-full animate-pulse"></div>
              <span className="text-cyan-400 font-mono text-sm font-bold">ORBITAL PRIME</span>
            </div>
            <div className="text-xs text-slate-400">
              CONTROL TÁCTICO - PALMIRA, VALLE DEL CAUCA
            </div>
          </div>
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-green-400">CÁMARAS ONLINE: 4/5</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
              <span className="text-cyan-400">VPN ACTIVA</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-purple-400">LEDGER: SECURE</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Contenedor Principal */}
      <div className="flex h-full pt-16">
        {/* Área de Lienzo Táctico (70%) */}
        <div className={`${selectedNode ? 'w-7/10' : 'w-full'} transition-all duration-300`}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
            fitView
            attributionPosition="bottom-left"
            className="bg-slate-950"
          >
            {/* Fondo con patrón de ciudad */}
            <Background 
              variant={BackgroundVariant.Dots} 
              gap={20} 
              size={1}
              color="#1e293b"
            />
            
            {/* Minimapa de ubicación */}
            <MiniMap 
              nodeColor={(n) => n.data.online ? '#00f2ff' : '#ef4444'}
              maskColor="#0f172a"
              zoomable
              pannable
            />
            
            {/* Controles de navegación */}
            <Controls 
              className="bg-slate-900/80 border border-cyan-500/30 rounded-lg"
              style={{ color: '#00f2ff' }}
            />
          </ReactFlow>
        </div>

        {/* Panel de Comando (30%) - Solo aparece cuando hay nodo seleccionado */}
        {selectedNode && (
          <CommandPanel 
            selectedNode={selectedNode} 
            onClose={closePanel} 
          />
        )}
      </div>

      {/* Overlay informativo */}
      {!selectedNode && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-xl border border-cyan-500/30 rounded-lg p-3 text-xs text-slate-300 font-mono max-w-xs"
        >
          <div className="text-cyan-400 font-bold mb-1">📋 INSTRUCCIONES:</div>
          <div>• Haz clic en cualquier nodo de cámara</div>
          <div>• El panel de control se desplegará automáticamente</div>
          <div>• Visualiza streams y métricas en tiempo real</div>
          <div className="mt-2 text-emerald-400">✨ EXPERIENCIA NVIDIA COMMAND CENTER</div>
        </motion.div>
      )}
    </div>
  );
};

export default PalmiraControlCenter;