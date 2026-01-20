// Dashboard Principal con React Flow - CameraFlowDashboard.tsx
// src/components/dashboard/CameraFlowDashboard.tsx

'use client';

import React, { useState, useEffect, useCallback } from 'react';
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
  NodeTypes,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion } from 'framer-motion';
import { Camera, Zap, Eye, Shield, Activity, Settings, Maximize2, Cpu, Database } from 'lucide-react';
import { CameraNode } from '../nodes/CameraNode';
import { useTenantId } from '../../context/TenantContext';

// Importar servicios nativos
import { getNativeTranscoder } from '../../services/native-transcoder';
import { getNativeAnalytics, type AnalyticsEvent } from '../../services/native-analytics';

// Tipos para el sistema
type CameraNodeType = Node<any, 'camera'>;

// Nodos de ejemplo para demostración
const initialNodes: CameraNodeType[] = [
  {
    id: 'camera-1',
    type: 'camera',
    position: { x: 0, y: 0 },
    data: {
      label: 'Cámara Entrada Principal',
      streamUrl: 'http://localhost:8888/stream.html?src=camara_entrada',
      status: 'online',
      lastSeen: new Date().toISOString(),
      analyticsEnabled: true,
      detectionCount: 12,
      location: 'Entrada Edificio A',
      tenantId: 'cliente-demo',
      ledgerHash: 'a1b2c3d4e5f67890'
    }
  },
  {
    id: 'camera-2', 
    type: 'camera',
    position: { x: 350, y: 100 },
    data: {
      label: 'Cámara Pasillo Piso 1',
      streamUrl: 'http://localhost:8888/stream.html?src=camara_pasillo',
      status: 'online',
      lastSeen: new Date().toISOString(),
      analyticsEnabled: true,
      detectionCount: 8,
      location: 'Pasillo Principal Piso 1',
      tenantId: 'cliente-demo',
      ledgerHash: 'b2c3d4e5f67890a1'
    }
  },
  {
    id: 'camera-3',
    type: 'camera',
    position: { x: 0, y: 250 },
    data: {
      label: 'Cámara Parking Subterráneo',
      streamUrl: 'http://localhost:8888/stream.html?src=camara_parking',
      status: 'warning',
      lastSeen: new Date(Date.now() - 300000).toISOString(), // 5 minutos atrás
      analyticsEnabled: false,
      detectionCount: 0,
      location: 'Parking Subterráneo Nivel -1',
      tenantId: 'cliente-demo',
      ledgerHash: 'c3d4e5f67890a1b2'
    }
  },
  {
    id: 'analytics-1',
    type: 'camera', // Usar mismo tipo por simplicidad
    position: { x: 350, y: 350 },
    data: {
      label: 'Solomon-3D Analytics',
      streamUrl: '',
      status: 'online',
      lastSeen: new Date().toISOString(),
      analyticsEnabled: true,
      detectionCount: 24,
      location: 'Sistema de Analítica Central',
      tenantId: 'cliente-demo',
      ledgerHash: 'd4e5f67890a1b2c3'
    }
  }
];

const initialEdges: Edge[] = [
  {
    id: 'e1-2',
    source: 'camera-1',
    target: 'analytics-1',
    animated: true,
    style: { stroke: '#00ffff', strokeWidth: 2 },
    label: 'metadata',
    labelStyle: { fill: '#00ffff', fontWeight: 'bold' },
    labelBgStyle: { fill: '#0f172a' }
  },
  {
    id: 'e2-1',
    source: 'camera-2', 
    target: 'analytics-1',
    animated: true,
    style: { stroke: '#00ff00', strokeWidth: 2 },
    label: 'detections',
    labelStyle: { fill: '#00ff00', fontWeight: 'bold' },
    labelBgStyle: { fill: '#0f172a' }
  }
];

const nodeTypes: NodeTypes = {
  camera: CameraNode,
};

const CameraFlowDashboard: React.FC = () => {
  const tenantId = useTenantId();
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [analyticsStats, setAnalyticsStats] = useState<any>(null);
  const [systemStatus, setSystemStatus] = useState<any>(null);

  // Inicializar servicios nativos
  useEffect(() => {
    const transcoder = getNativeTranscoder();
    const analytics = getNativeAnalytics();
    
    // Escuchar eventos de analítica
    analytics.on('analytics_event', (event: AnalyticsEvent) => {
      console.log('🔔 Evento analítico recibido:', event);
      // Aquí podrías actualizar el estado de los nodos
    });
    
    // Obtener estadísticas iniciales
    updateSystemStats();
    
    // Actualizar estadísticas periódicamente
    const interval = setInterval(updateSystemStats, 5000);
    
    return () => {
      clearInterval(interval);
      analytics.removeAllListeners('analytics_event');
    };
  }, []);

  const updateSystemStats = () => {
    const analytics = getNativeAnalytics();
    const stats = analytics.getSystemStatus();
    setSystemStatus(stats);
    
    // Actualizar estadísticas por cámara
    const cameraStats: Record<string, any> = {};
    initialNodes.forEach(node => {
      if (node.data?.tenantId === tenantId) {
        cameraStats[node.id] = analytics.getCameraStats(node.id);
      }
    });
    setAnalyticsStats(cameraStats);
  };

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  const closeNodeDetail = useCallback(() => {
    setSelectedNode(null);
  }, []);

  if (!tenantId) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-cyan-400 font-mono">CARGANDO TENANT</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Header del Dashboard */}
      <motion.header 
        className="bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 p-4"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                ORBITAL PRIME - FLOW CONTROL
              </h1>
              <p className="text-sm text-slate-400">
                Tenant: <span className="text-cyan-400 font-mono">{tenantId}</span> | 
                Cámaras: <span className="text-green-400">{nodes.length}</span> | 
                Flujos Activos: <span className="text-purple-400">{edges.length}</span>
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg border border-slate-600 transition-all hover:scale-105"
              title={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
            >
              <Maximize2 className={`w-5 h-5 ${isFullscreen ? 'text-rose-400' : 'text-slate-300'}`} />
            </button>
            
            <div className="flex items-center space-x-2 bg-slate-800/50 px-3 py-2 rounded-lg border border-slate-600">
              <Activity className="w-4 h-4 text-green-400 animate-pulse" />
              <span className="text-sm text-slate-300">SISTEMA ACTIVO</span>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Canvas Principal de React Flow */}
      <div className="flex-1 relative">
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
          className="bg-slate-900"
        >
          {/* Minimap */}
          <MiniMap 
            nodeColor={(n) => {
              if (n.type === 'camera') {
                const data = n.data as any;
                return data.status === 'online' ? '#10b981' : 
                       data.status === 'warning' ? '#f59e0b' : '#ef4444';
              }
              return '#6366f1';
            }}
            maskColor="#1e293b"
            zoomable
            pannable
          />
          
          {/* Controles */}
          <Controls 
            className="bg-slate-800/80 backdrop-blur-xl border border-slate-600 rounded-lg"
            style={{ 
              backgroundColor: 'transparent',
              border: '1px solid rgb(71 85 105)',
              borderRadius: '0.5rem'
            }}
          />
          
          {/* Fondo con patrón */}
          <Background 
            variant={BackgroundVariant.Dots} 
            gap={20} 
            size={1}
            color="#334155"
          />
        </ReactFlow>

        {/* Panel de Detalle del Nodo Seleccionado */}
        {selectedNode && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute top-4 right-4 w-96 h-[calc(100%-2rem)] bg-slate-900/90 backdrop-blur-xl border border-cyan-500/30 rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-slate-700/50">
              <div className="flex items-center justify-between">
                <h3 className="text-cyan-400 font-mono text-sm font-bold">
                  {selectedNode.data?.label}
                </h3>
                <button 
                  onClick={closeNodeDetail}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-4 h-full overflow-y-auto">
              <div className="space-y-4">
                {/* Vista previa del stream - AHORA NATIVA */}
                <div className="bg-black rounded-lg aspect-video relative overflow-hidden">
                  {selectedNode.data?.streamUrl ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-500/20 mb-3">
                          <Cpu className="w-8 h-8 text-cyan-400" />
                        </div>
                        <h4 className="text-cyan-400 font-mono text-sm mb-2">TRANSCODIFICADOR NATIVO</h4>
                        <p className="text-slate-400 text-xs mb-3">Sistema propio sin dependencias externas</p>
                        <div className="flex items-center justify-center space-x-4 text-xs">
                          <div className="flex items-center space-x-1">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-400">HLS ACTIVO</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Database className="w-3 h-3 text-purple-400" />
                            <span className="text-purple-400">ANALYTICS NATIVO</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            const transcoder = getNativeTranscoder();
                            const sessionId = transcoder.startStreamSession(selectedNode.id, {
                              send: (data: any) => console.log('Datos enviados:', data),
                              readyState: 1
                            });
                            console.log(`🎬 Stream iniciado: ${sessionId}`);
                          }}
                          className="mt-3 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-mono text-xs rounded-lg transition-all"
                        >
                          INICIAR STREAM NATIVO
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Camera className="w-12 h-12 text-slate-600 mx-auto mb-2" />
                        <div className="text-slate-500 text-xs font-mono">SIN STREAM DISPONIBLE</div>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Métricas del nodo - AHORA CON ANALYTICS NATIVO */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                    <div className="text-cyan-400 text-xs font-mono mb-1">ESTADO</div>
                    <div className="text-white font-bold capitalize">{selectedNode.data?.status}</div>
                  </div>
                  <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                    <div className="text-emerald-400 text-xs font-mono mb-1">DETECCIONES</div>
                    <div className="text-white font-bold">
                      {analyticsStats?.[selectedNode.id]?.totalEvents || selectedNode.data?.detectionCount || 0}
                    </div>
                  </div>
                  
                  {analyticsStats?.[selectedNode.id] && (
                    <>
                      <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <div className="text-purple-400 text-xs font-mono mb-1">CONFIANZA</div>
                        <div className="text-white font-bold">
                          {Math.round(analyticsStats[selectedNode.id].averageConfidence)}%
                        </div>
                      </div>
                      <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <div className="text-amber-400 text-xs font-mono mb-1">EVENTOS 24H</div>
                        <div className="text-white font-bold">
                          {analyticsStats[selectedNode.id].eventsLastHour || 0}
                        </div>
                      </div>
                    </>
                  )}
                </div>
                
                {/* Controles PTZ simulados */}
                <div>
                  <h4 className="text-slate-300 text-sm font-mono mb-2">CONTROLES PTZ</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {['UP', 'LEFT', 'RIGHT', 'DOWN', 'ZOOM+', 'ZOOM-'].map((control) => (
                      <button
                        key={control}
                        className="py-2 px-3 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded font-mono text-xs transition-colors"
                      >
                        {control}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer con estadísticas */}
      <motion.footer 
        className="bg-slate-900/80 backdrop-blur-xl border-t border-slate-700/50 p-3"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <div className="flex items-center space-x-4">
            <span>📊 Total Nodos: {nodes.length}</span>
            <span>🔗 Conexiones: {edges.length}</span>
            <span>⚡ FPS: 30</span>
            {systemStatus && (
              <>
                <span>🧠 CPU: {systemStatus.cpuUsage}%</span>
                <span>💾 RAM: {systemStatus.memoryUsage}MB</span>
              </>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <span>🛡️ Seguridad: ACTIVA</span>
            <span>🕒 {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default CameraFlowDashboard;