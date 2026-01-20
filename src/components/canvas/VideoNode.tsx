'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Maximize2, 
  Settings, 
  Eye,
  Camera,
  Wifi,
  WifiOff,
  AlertTriangle,
  Zap,
  Shield
} from 'lucide-react';
import { clsx } from 'clsx';

interface VideoNodeProps {
  id: string;
  name: string;
  streamUrl?: string;
  status: 'online' | 'offline' | 'connecting' | 'warning';
  thumbnailUrl?: string;
  position: { x: number; y: number };
  isSelected?: boolean;
  onAction?: (action: VideoNodeAction, nodeId: string) => void;
  onHover?: (nodeId: string) => void;
  onClick?: (nodeId: string) => void;
}

type VideoNodeAction = 
  | 'play'
  | 'pause' 
  | 'fullscreen'
  | 'settings'
  | 'analyze'
  | 'snapshot'
  | 'ptz-control';

const VideoNode: React.FC<VideoNodeProps> = ({
  id,
  name,
  streamUrl,
  status,
  thumbnailUrl,
  position,
  isSelected = false,
  onAction,
  onHover,
  onClick
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [latency, setLatency] = useState<number | null>(null);
  const [detectionBoxes, setDetectionBoxes] = useState<Array<{
    id: string;
    type: string;
    confidence: number;
    position: { x: number; y: number; width: number; height: number };
  }>>([]);

  // Simular conexión en tiempo real y detecciones
  useEffect(() => {
    if (status === 'online') {
      const interval = setInterval(() => {
        // Simular latencia variable
        setLatency(Math.floor(Math.random() * 150) + 20);
        
        // Simular detecciones aleatorias
        if (Math.random() > 0.7) {
          const newBox = {
            id: `det_${Date.now()}`,
            type: Math.random() > 0.5 ? 'person' : 'vehicle',
            confidence: Math.floor(Math.random() * 30) + 70,
            position: {
              x: Math.random() * 60 + 10,
              y: Math.random() * 60 + 10,
              width: Math.random() * 25 + 15,
              height: Math.random() * 30 + 20
            }
          };
          setDetectionBoxes(prev => [...prev.slice(-2), newBox]);
        }
        
        // Simular caídas intermitentes
        if (Math.random() > 0.98) {
          // Esta simulación se maneja en el store principal
        }
      }, 2000);
      
      return () => clearInterval(interval);
    }
  }, [status]);

  const getStatusInfo = () => {
    switch (status) {
      case 'online': 
        return { 
          color: 'text-emerald-400', 
          icon: Wifi, 
          bgColor: 'bg-emerald-500/20',
          pulse: false
        };
      case 'warning': 
        return { 
          color: 'text-yellow-400', 
          icon: AlertTriangle, 
          bgColor: 'bg-yellow-500/20',
          pulse: true
        };
      case 'connecting': 
        return { 
          color: 'text-blue-400', 
          icon: Zap, 
          bgColor: 'bg-blue-500/20',
          pulse: true
        };
      case 'offline': 
      default: 
        return { 
          color: 'text-red-400', 
          icon: WifiOff, 
          bgColor: 'bg-red-500/20',
          pulse: false
        };
    }
  };

  const handleAction = (action: VideoNodeAction) => {
    if (onAction) {
      onAction(action, id);
    }
    
    if (action === 'play' || action === 'pause') {
      setIsPlaying(!isPlaying);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (onHover) onHover(id);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleClick = () => {
    if (onClick) onClick(id);
  };

  const statusInfo = getStatusInfo();
  const StatusIcon = statusInfo.icon;

  return (
    <motion.div
      className={clsx(
        'relative w-80 bg-zinc-900/90 backdrop-blur-xl border-2 rounded-xl shadow-2xl',
        'cursor-pointer transition-all duration-300 group',
        isSelected 
          ? 'border-cyan-400 shadow-lg shadow-cyan-500/30 ring-2 ring-cyan-500/20' 
          : 'border-zinc-700 hover:border-cyan-500/50',
        statusInfo.pulse && 'animate-pulse'
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      whileHover={{ scale: 1.02, zIndex: 50 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header con información táctica */}
      <div className="p-4 border-b border-zinc-700/50">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold text-sm truncate flex items-center gap-2">
              <Camera className="w-4 h-4 text-cyan-400" />
              {name}
            </h3>
            <p className="text-zinc-400 text-xs mt-1 flex items-center gap-2">
              <span className="truncate">{streamUrl || 'sin conexión'}</span>
              <Shield className="w-3 h-3 text-purple-400" />
            </p>
          </div>
          
          <div className={clsx(
            'flex items-center space-x-2 ml-2',
            statusInfo.color
          )}>
            <StatusIcon className="w-4 h-4" />
            <div className="text-right">
              <span className="text-xs font-mono block">
                {latency ? `${latency}ms` : '---'}
              </span>
              <span className="text-[10px] font-mono uppercase">
                {status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Área de video con overlay táctico */}
      <div className="relative aspect-video bg-black m-4 rounded-lg overflow-hidden">
        {/* Fondo o thumbnail */}
        {thumbnailUrl ? (
          <img 
            src={thumbnailUrl} 
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Video className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
              <div className={clsx(
                "text-xs font-mono",
                status === 'online' ? 'text-emerald-400' : 'text-zinc-500'
              )}>
                {status === 'online' ? 'LIVE FEED' : 'NO SIGNAL'}
              </div>
            </div>
          </div>
        )}

        {/* Bounding boxes de detección */}
        <AnimatePresence>
          {detectionBoxes.map((box) => (
            <motion.div
              key={box.id}
              className={clsx(
                'absolute border-2',
                box.type === 'person' 
                  ? 'border-cyan-400/70' 
                  : 'border-emerald-400/70'
              )}
              style={{
                left: `${box.position.x}%`,
                top: `${box.position.y}%`,
                width: `${box.position.width}%`,
                height: `${box.position.height}%`
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <div className={clsx(
                'absolute -top-6 left-0 px-1 py-0.5 rounded text-[8px] font-mono font-bold',
                box.type === 'person' 
                  ? 'bg-cyan-500/80 text-white' 
                  : 'bg-emerald-500/80 text-white'
              )}>
                {box.type.toUpperCase()} ({box.confidence}%)
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Overlay de estado y controles flotantes */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30">
          {/* Estado inferior */}
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                status === 'online' ? 'bg-emerald-500' :
                status === 'warning' ? 'bg-yellow-500' :
                status === 'connecting' ? 'bg-blue-500' :
                'bg-red-500'
              }`} />
              <span className="text-white text-xs font-mono uppercase">
                {status}
              </span>
            </div>
            
            {isPlaying && (
              <div className="bg-red-500/20 px-2 py-1 rounded text-red-300 text-xs font-mono flex items-center gap-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                REC
              </div>
            )}
          </div>

          {/* Controles flotantes al hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                className="absolute top-2 right-2 flex flex-col space-y-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <motion.button
                  className={clsx(
                    'p-2 rounded-lg backdrop-blur-sm transition-all duration-200',
                    isPlaying 
                      ? 'bg-rose-500/30 text-rose-400 hover:bg-rose-500/50' 
                      : 'bg-emerald-500/30 text-emerald-400 hover:bg-emerald-500/50'
                  )}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction(isPlaying ? 'pause' : 'play');
                  }}
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </motion.button>
                
                <motion.button
                  className="p-2 rounded-lg bg-zinc-700/50 text-zinc-300 hover:bg-zinc-600/50 backdrop-blur-sm transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction('fullscreen');
                  }}
                >
                  <Maximize2 size={16} />
                </motion.button>
                
                <motion.button
                  className="p-2 rounded-lg bg-purple-500/30 text-purple-400 hover:bg-purple-500/50 backdrop-blur-sm transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction('analyze');
                  }}
                >
                  <Eye size={16} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Métricas y controles inferiores */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-zinc-800/50 p-2 rounded text-center">
            <div className="text-cyan-400 text-xs font-mono">PERSONAS</div>
            <div className="text-white font-bold text-lg">
              {Math.floor(Math.random() * 50) + 10}
            </div>
          </div>
          <div className="bg-zinc-800/50 p-2 rounded text-center">
            <div className="text-emerald-400 text-xs font-mono">VEHÍCULOS</div>
            <div className="text-white font-bold text-lg">
              {Math.floor(Math.random() * 30) + 5}
            </div>
          </div>
          <div className="bg-zinc-800/50 p-2 rounded text-center">
            <div className="text-purple-400 text-xs font-mono">DETECCIONES</div>
            <div className="text-white font-bold text-lg">
              {detectionBoxes.length}
            </div>
          </div>
        </div>

        {/* Controles principales */}
        <div className="flex space-x-2">
          <motion.button
            className={clsx(
              'flex-1 py-2 px-3 rounded font-mono text-xs font-bold transition-all',
              isPlaying 
                ? 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30' 
                : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
            )}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.stopPropagation();
              handleAction(isPlaying ? 'pause' : 'play');
            }}
          >
            {isPlaying ? 'PAUSE' : 'PLAY'}
          </motion.button>
          
          <motion.button
            className="flex-1 py-2 px-3 rounded bg-zinc-700/50 text-zinc-300 hover:bg-zinc-600/50 font-mono text-xs transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.stopPropagation();
              handleAction('ptz-control');
            }}
          >
            PTZ
          </motion.button>
          
          <motion.button
            className="py-2 px-3 rounded bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 font-mono text-xs transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.stopPropagation();
              handleAction('settings');
            }}
          >
            <Settings size={14} />
          </motion.button>
        </div>
      </div>

      {/* Indicador de selección */}
      <AnimatePresence>
        {isSelected && (
          <motion.div
            className="absolute -inset-1 rounded-xl border-2 border-cyan-400 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default VideoNode;