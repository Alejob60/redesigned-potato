'use client';

import React, { useState, useCallback, useMemo } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  Panel,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion } from 'framer-motion';
import { Plus, ZoomIn, ZoomOut, Move, RotateCcw } from 'lucide-react';

import { CameraNode } from '../nodes/CameraNode';
import CyberButton from '../ui/CyberButton';
import GlassCard from '../ui/GlassCard';
import useSystemStore from '../../store/useSystemStore';

const InfiniteDeskContent: React.FC = () => {
  const { 
    cameras, 
    zoomLevel, 
    canvasPosition,
    setZoomLevel,
    setCanvasPosition,
    addCamera
  } = useSystemStore();

  // Convert cameras to React Flow nodes - simplified approach
  const initialNodes = useMemo(() => 
    cameras.map((camera, index) => ({
      id: camera.id,
      type: 'camera',
      position: camera.position,
      data: {
        label: camera.name,
        streamUrl: camera.streamUrl,
        status: camera.status === 'connecting' ? 'warning' : camera.status,
        location: `${camera.ip}:${camera.port}`,
        tenantId: 'orbital-prime-demo',
        analyticsEnabled: true,
        detectionCount: Math.floor(Math.random() * 10),
        lastSeen: camera.lastSeen.toISOString()
      }
    })), 
    [cameras]
  );

  const initialEdges: Edge[] = [];
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

  // Update nodes when cameras change
  React.useEffect(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onInit = useCallback((instance: any) => {
    setReactFlowInstance(instance);
  }, []);

  // Canvas control functions
  const handleZoomIn = useCallback(() => {
    if (reactFlowInstance) {
      const newZoom = Math.min(zoomLevel * 1.2, 2);
      reactFlowInstance.zoomTo(newZoom);
      setZoomLevel(newZoom);
    }
  }, [reactFlowInstance, zoomLevel, setZoomLevel]);

  const handleZoomOut = useCallback(() => {
    if (reactFlowInstance) {
      const newZoom = Math.max(zoomLevel * 0.8, 0.1);
      reactFlowInstance.zoomTo(newZoom);
      setZoomLevel(newZoom);
    }
  }, [reactFlowInstance, zoomLevel, setZoomLevel]);

  const handleFitView = useCallback(() => {
    if (reactFlowInstance) {
      reactFlowInstance.fitView({ padding: 0.1, duration: 500 });
    }
  }, [reactFlowInstance]);

  const handleResetView = useCallback(() => {
    if (reactFlowInstance) {
      reactFlowInstance.setViewport({ x: 0, y: 0, zoom: 1 });
      setZoomLevel(1);
      setCanvasPosition({ x: 0, y: 0 });
    }
  }, [reactFlowInstance, setZoomLevel, setCanvasPosition]);

  // Add sample camera
  const addSampleCamera = useCallback(() => {
    const sampleCameras = [
      { name: 'Entrada Principal', ip: '192.168.1.101', port: 554 },
      { name: 'Estacionamiento', ip: '192.168.1.102', port: 554 },
      { name: 'Recepción', ip: '192.168.1.103', port: 554 },
      { name: 'Área de Carga', ip: '192.168.1.104', port: 554 }
    ];

    const randomCamera = sampleCameras[Math.floor(Math.random() * sampleCameras.length)];
    
    addCamera({
      ...randomCamera,
      protocol: 'RTSP',
      position: {
        x: Math.random() * 500,
        y: Math.random() * 500
      }
    });
  }, [addCamera]);

  // Simplified node types - using default node rendering
  const nodeTypes = {
    camera: CameraNode
  };

  return (
    <div className="w-full h-full bg-zinc-950 relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={onInit}
        fitView
        attributionPosition="bottom-left"
        className="bg-zinc-950"
        minZoom={0.1}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
      >
        {/* Cyberpunk background */}
        <Background 
          variant={BackgroundVariant.Lines} 
          gap={20} 
          size={1}
          color="#3f3f46" 
        />

        {/* Tactical minimap */}
        <MiniMap
          className="bg-zinc-900/80 backdrop-blur-lg border border-white/10"
          nodeColor={(n) => {
            if (n.type === 'camera') {
              const data = n.data as any;
              switch (data.status) {
                case 'online': return '#10b981';
                case 'warning': return '#f59e0b';
                case 'offline': return '#ef4444';
                default: return '#6b7280';
              }
            }
            return '#6b7280';
          }}
          maskColor="rgba(15, 23, 42, 0.7)"
        />

        {/* Navigation controls */}
        <Controls 
          className="bg-zinc-900/80 backdrop-blur-lg border border-white/10 rounded-lg"
          showInteractive={false}
        />

        {/* Tactical tools panel */}
        <Panel position="top-right" className="m-4">
          <GlassCard 
            className="p-3 min-w-[200px]"
            borderColor="cyan"
            blurIntensity="lg"
          >
            <div className="space-y-3">
              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-zinc-800/50 p-2 rounded text-center">
                  <div className="text-cyan-400 font-mono">CÁMARAS</div>
                  <div className="text-white font-bold text-lg">{cameras.length}</div>
                </div>
                <div className="bg-zinc-800/50 p-2 rounded text-center">
                  <div className="text-emerald-400 font-mono">ONLINE</div>
                  <div className="text-white font-bold text-lg">
                    {cameras.filter(c => c.status === 'online').length}
                  </div>
                </div>
              </div>

              {/* Zoom controls */}
              <div className="flex space-x-2">
                <CyberButton
                  size="sm"
                  variant="secondary"
                  onClick={handleZoomOut}
                  icon={<ZoomOut size={14} />}
                >
                  -
                </CyberButton>
                
                <div className="flex-1 bg-zinc-800/50 rounded px-2 py-1 text-center text-xs text-zinc-300 font-mono">
                  {(zoomLevel * 100).toFixed(0)}%
                </div>
                
                <CyberButton
                  size="sm"
                  variant="secondary"
                  onClick={handleZoomIn}
                  icon={<ZoomIn size={14} />}
                >
                  +
                </CyberButton>
              </div>

              {/* Action buttons */}
              <div className="space-y-2">
                <CyberButton
                  size="sm"
                  variant="primary"
                  onClick={addSampleCamera}
                  icon={<Plus size={14} />}
                  fullWidth
                >
                  Agregar Cámara
                </CyberButton>
                
                <div className="flex space-x-2">
                  <CyberButton
                    size="sm"
                    variant="secondary"
                    onClick={handleFitView}
                    icon={<Move size={14} />}
                    className="flex-1"
                  >
                    Ajustar
                  </CyberButton>
                  
                  <CyberButton
                    size="sm"
                    variant="warning"
                    onClick={handleResetView}
                    icon={<RotateCcw size={14} />}
                    className="flex-1"
                  >
                    Reset
                  </CyberButton>
                </div>
              </div>
            </div>
          </GlassCard>
        </Panel>

        {/* System status indicator */}
        <Panel position="bottom-left" className="m-4">
          <motion.div
            className="bg-zinc-900/80 backdrop-blur-lg border border-white/10 rounded-lg p-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 text-xs">
              <div className={`w-2 h-2 rounded-full ${
                cameras.some(c => c.status === 'online') 
                  ? 'bg-emerald-500' 
                  : 'bg-red-500'
              }`} />
              <span className="text-zinc-300 font-mono">
                {cameras.some(c => c.status === 'online') ? 'SISTEMA ACTIVO' : 'SIN CONEXIÓN'}
              </span>
            </div>
          </motion.div>
        </Panel>
      </ReactFlow>
    </div>
  );
};

// Wrapper component with provider
const InfiniteDesk: React.FC = () => {
  return <InfiniteDeskContent />;
};

export default InfiniteDesk;