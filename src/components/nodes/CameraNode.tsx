// Nodo Personalizado de Cámara para React Flow
// src/components/nodes/CameraNode.tsx

'use client';

import React, { memo, useState, useEffect } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { motion } from 'framer-motion';
import { Video, Wifi, WifiOff, AlertTriangle, Play, Pause } from 'lucide-react';

// Tipos para el nodo de cámara
interface CameraNodeData {
  label: string;
  streamUrl?: string;
  status: 'online' | 'offline' | 'warning';
  lastSeen?: string;
  analyticsEnabled: boolean;
  detectionCount: number;
  thumbnailUrl?: string;
  location: string;
  tenantId: string;
  ledgerHash?: string;
  confidence?: number;
  tunnelStatus?: string;
}

// Props del componente
interface CameraNodeProps extends NodeProps<CameraNodeData> {}

const CameraNodeComponent: React.FC<CameraNodeProps> = ({ data, selected }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(data.status);
  const [latency, setLatency] = useState<number | null>(null);

  // Simular conexión en tiempo real
  useEffect(() => {
    const interval = setInterval(() => {
      // Simular latencia variable
      setLatency(Math.floor(Math.random() * 150) + 20);
      
      // Simular caídas intermitentes
      if (Math.random() > 0.95) {
        setConnectionStatus(prev => prev === 'online' ? 'warning' : 'online');
      }
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    switch (data.status) {
      case 'online': return 'text-emerald-400';
      case 'warning': return 'text-yellow-400';
      case 'offline': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getStatusIcon = () => {
    switch (data.status) {
      case 'online': return <Wifi className="w-4 h-4" />;
      case 'warning': return <AlertTriangle className="w-4 h-4" />;
      case 'offline': return <WifiOff className="w-4 h-4" />;
      default: return <WifiOff className="w-4 h-4" />;
    }
  };

  return (
    <>
      {/* Handles para conexiones */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-cyan-500 border-2 border-white rounded-full"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-purple-500 border-2 border-white rounded-full"
      />

      {/* Nodo Principal */}
      <motion.div
        className={`
          w-80 bg-slate-900/80 backdrop-blur-xl border-2 rounded-xl shadow-2xl
          transition-all duration-300 hover:shadow-cyan-500/20 cursor-pointer
          ${selected 
            ? 'border-cyan-400 shadow-lg shadow-cyan-500/30' 
            : 'border-slate-700 hover:border-cyan-500/50'
          }
          ${data.status === 'warning' ? 'animate-pulse' : ''}
        `}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        layout
      >
        {/* Header del Nodo */}
        <div className="p-4 border-b border-slate-700/50">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold text-sm truncate">
                {data.label}
              </h3>
              <p className="text-slate-400 text-xs mt-1 truncate">
                {data.location}
              </p>
            </div>
            <div className={`flex items-center space-x-2 ml-2 ${getStatusColor()}`}>
              {getStatusIcon()}
              <span className="text-xs font-mono">
                {latency ? `${latency}ms` : '---'}
              </span>
            </div>
          </div>
        </div>

        {/* Miniatura de Video */}
        <div className="relative aspect-video bg-black m-4 rounded-lg overflow-hidden">
          {data.thumbnailUrl ? (
            <img 
              src={data.thumbnailUrl} 
              alt={data.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Video className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <div className="text-slate-500 text-xs font-mono">
                  {data.status === 'online' ? 'LIVE FEED' : 'NO SIGNAL'}
                </div>
              </div>
              
              {/* Simulación de bounding boxes si hay detecciones */}
              {data.detectionCount > 0 && data.status === 'online' && (
                <>
                  <div className="absolute border-2 border-cyan-400/70" 
                       style={{top: '30%', left: '20%', width: '25%', height: '40%'}}>
                    <div className="absolute -top-6 left-0 text-cyan-400 text-[8px] font-mono">
                      PERSONA (92%)
                    </div>
                  </div>
                            
                  <div className="absolute border-2 border-emerald-400/70" 
                       style={{top: '60%', left: '60%', width: '30%', height: '25%'}}>
                    <div className="absolute -top-6 left-0 text-emerald-400 text-[8px] font-mono">
                      VEHÍCULO (87%)
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
          
          {/* Overlay de estado */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                data.status === 'online' ? 'bg-emerald-500' :
                data.status === 'warning' ? 'bg-yellow-500' :
                'bg-red-500'
              }`} />
              <span className="text-white text-xs font-mono">
                {data.status.toUpperCase()}
              </span>
            </div>
            
            {data.analyticsEnabled && (
              <div className="ml-auto bg-purple-500/20 px-2 py-1 rounded text-purple-300 text-xs font-mono">
                AI ON
              </div>
            )}
          </div>
        </div>

        {/* Contadores y Métricas */}
        <div className="px-4 pb-4">
          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="bg-slate-800/50 p-2 rounded text-center">
              <div className="text-cyan-400 text-xs font-mono">PERSONAS</div>
              <div className="text-white font-bold text-lg">
                {Math.floor(Math.random() * 50) + 10}
              </div>
            </div>
            <div className="bg-slate-800/50 p-2 rounded text-center">
              <div className="text-emerald-400 text-xs font-mono">VEHÍCULOS</div>
              <div className="text-white font-bold text-lg">
                {Math.floor(Math.random() * 30) + 5}
              </div>
            </div>
            <div className="bg-slate-800/50 p-2 rounded text-center">
              <div className="text-purple-400 text-xs font-mono">ALERTAS</div>
              <div className="text-white font-bold text-lg">
                {data.detectionCount}
              </div>
            </div>
          </div>

          {/* Controles */}
          <div className="flex space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsPlaying(!isPlaying);
              }}
              className={`
                flex-1 py-2 px-3 rounded font-mono text-xs font-bold transition-all
                ${isPlaying 
                  ? 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30' 
                  : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                }
              `}
            >
              {isPlaying ? <Pause size={14} className="mx-auto" /> : <Play size={14} className="mx-auto" />}
            </button>
            
            <button className="flex-1 py-2 px-3 rounded bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 font-mono text-xs">
              PTZ
            </button>
          </div>
        </div>

        {/* Footer con metadata */}
        <div className="px-4 pb-3 text-[10px] text-slate-500 font-mono border-t border-slate-700/30 pt-2">
          <div className="flex justify-between">
            <span>ID: {data.ledgerHash?.substring(0, 8) || data.label.substring(0, 8)}...</span>
            <span>Tenant: {data.tenantId}</span>
          </div>
          <div className="mt-1">
            Última conexión: {data.lastSeen ? new Date(data.lastSeen).toLocaleTimeString() : 'Nunca'}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export const CameraNode = memo(CameraNodeComponent);

// Exportar tipos para uso externo
export type { CameraNodeProps };