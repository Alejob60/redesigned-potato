'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Wifi, WifiOff, Activity } from 'lucide-react';

interface WebRTCPlayerProps {
  streamUrl: string;
  cameraId: string;
  onStatusChange?: (status: 'playing' | 'paused' | 'error' | 'loading') => void;
}

const WebRTCPlayer: React.FC<WebRTCPlayerProps> = ({ 
  streamUrl, 
  cameraId, 
  onStatusChange 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<'playing' | 'paused' | 'error' | 'loading'>('loading');
  const [isMuted, setIsMuted] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const [connectionQuality, setConnectionQuality] = useState<'excellent' | 'good' | 'poor' | 'disconnected'>('disconnected');

  // Simular conexión WebRTC real
  useEffect(() => {
    let mounted = true;
    
    const connectStream = async () => {
      if (!mounted) return;
      
      setStatus('loading');
      onStatusChange?.('loading');
      
      try {
        // Simular handshake WebRTC
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        if (!mounted) return;
        
        // Simular calidad de conexión
        const qualities: Array<'excellent' | 'good' | 'poor' | 'disconnected'> = ['excellent', 'good', 'poor'];
        const randomQuality = qualities[Math.floor(Math.random() * qualities.length)];
        setConnectionQuality(randomQuality);
        
        // Simular latencia según calidad
        const latency = randomQuality === 'excellent' ? 80 : 
                       randomQuality === 'good' ? 150 : 280;
        
        if (!mounted) return;
        
        setStatus('playing');
        onStatusChange?.('playing');
        
        // Simular reconexión automática
        if (Math.random() > 0.8 && retryCount < 3) {
          setTimeout(() => {
            if (mounted) {
              setStatus('error');
              onStatusChange?.('error');
              setRetryCount(prev => prev + 1);
            }
          }, 10000 + Math.random() * 10000);
        }
        
      } catch (error) {
        if (mounted) {
          setStatus('error');
          onStatusChange?.('error');
          setConnectionQuality('disconnected');
        }
      }
    };
    
    connectStream();
    
    return () => {
      mounted = false;
    };
  }, [streamUrl, retryCount, onStatusChange]);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (status === 'playing') {
        videoRef.current.pause();
        setStatus('paused');
        onStatusChange?.('paused');
      } else {
        videoRef.current.play();
        setStatus('playing');
        onStatusChange?.('playing');
      }
    }
  };

  const handleRetry = () => {
    setRetryCount(0);
    setStatus('loading');
    onStatusChange?.('loading');
  };

  const getConnectionColor = () => {
    switch (connectionQuality) {
      case 'excellent': return 'text-green-400';
      case 'good': return 'text-yellow-400';
      case 'poor': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getConnectionIcon = () => {
    switch (connectionQuality) {
      case 'excellent': return <Wifi className="w-4 h-4 text-green-400" />;
      case 'good': return <Wifi className="w-4 h-4 text-yellow-400" />;
      case 'poor': return <WifiOff className="w-4 h-4 text-red-400" />;
      default: return <WifiOff className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative bg-black rounded-xl overflow-hidden border-2 border-slate-700"
    >
      {/* Video Element - Simulado */}
      <div 
        ref={videoRef}
        className="w-full aspect-video bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center relative"
      >
        {status === 'loading' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <div className="text-cyan-400 font-mono text-sm">CONECTANDO STREAM</div>
            <div className="text-slate-500 text-xs mt-2">TACTICAL_MODE_ACTIVE</div>
          </motion.div>
        )}

        {status === 'playing' && (
          <>
            {/* Simulación de video feed */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800">
              <div className="absolute inset-0 opacity-20">
                {/* Patrón de interferencia simulado */}
                <div className="w-full h-full bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent animate-pulse"></div>
              </div>
              
              {/* Overlay de datos técnicos */}
              <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg p-3 font-mono text-xs">
                <div className="text-green-400">CAM_{cameraId.toUpperCase()}</div>
                <div className="text-cyan-400">FPS: 30</div>
                <div className="text-blue-400">RES: 1920x1080</div>
                <div className="text-purple-400">CODEC: H.264</div>
              </div>
              
              {/* Indicador de grabación */}
              <div className="absolute top-4 right-4 flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-red-400 text-xs font-bold">REC</span>
              </div>
            </div>
            
            {/* Bounding boxes simulados para IA */}
            <div className="absolute border-2 border-cyan-400/70" 
                 style={{top: '30%', left: '20%', width: '25%', height: '40%'}}>
              <div className="absolute -top-6 left-0 bg-black/80 px-2 py-1 rounded text-cyan-400 text-[10px] font-mono">
                PERSONA (92%)
              </div>
            </div>
            
            <div className="absolute border-2 border-emerald-400/70" 
                 style={{top: '60%', left: '60%', width: '30%', height: '25%'}}>
              <div className="absolute -top-6 left-0 bg-black/80 px-2 py-1 rounded text-emerald-400 text-[10px] font-mono">
                VEHÍCULO (87%)
              </div>
            </div>
          </>
        )}

        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto mb-4 text-red-500">
              <WifiOff className="w-full h-full" />
            </div>
            <div className="text-red-400 font-mono text-sm">ERROR DE CONEXIÓN</div>
            <div className="text-slate-500 text-xs mt-2">Intento {retryCount + 1}/3</div>
          </motion.div>
        )}

        {status === 'paused' && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="text-white font-mono text-lg">PAUSADO</div>
          </div>
        )}
      </div>

      {/* Controles de reproducción */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={togglePlayPause}
              className="p-2 bg-slate-800/80 hover:bg-slate-700/80 rounded-full backdrop-blur-sm"
            >
              {status === 'playing' ? (
                <Pause className="w-5 h-5 text-white" />
              ) : (
                <Play className="w-5 h-5 text-white" />
              )}
            </motion.button>
            
            {status === 'error' && retryCount < 3 && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleRetry}
                className="p-2 bg-slate-800/80 hover:bg-slate-700/80 rounded-full backdrop-blur-sm"
              >
                <RotateCcw className="w-5 h-5 text-cyan-400" />
              </motion.button>
            )}
            
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 bg-slate-800/80 hover:bg-slate-700/80 rounded-full backdrop-blur-sm"
            >
              <div className={`w-3 h-3 rounded-full ${isMuted ? 'bg-red-500' : 'bg-green-500'}`}></div>
            </button>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              {getConnectionIcon()}
              <span className={`text-xs font-mono ${getConnectionColor()}`}>
                {connectionQuality.toUpperCase()}
              </span>
            </div>
            
            <div className="flex items-center space-x-1 text-slate-400">
              <Activity className="w-4 h-4" />
              <span className="text-xs font-mono">
                {status === 'playing' ? '<500ms' : '--'}
              </span>
            </div>
            
            <div className="bg-slate-800/80 px-2 py-1 rounded text-xs text-slate-300 font-mono">
              {cameraId}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Overlay de calidad en tiempo real */}
      {status === 'playing' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-20 right-4 bg-black/70 backdrop-blur-sm rounded-lg p-3 font-mono text-xs"
        >
          <div className="text-cyan-400 mb-1">MÉTRICAS EN TIEMPO REAL</div>
          <div className="space-y-1 text-slate-300">
            <div>Latencia: {connectionQuality === 'excellent' ? '80ms' : connectionQuality === 'good' ? '150ms' : '280ms'}</div>
            <div>Jitter: {connectionQuality === 'excellent' ? '5ms' : connectionQuality === 'good' ? '15ms' : '35ms'}</div>
            <div>Packet Loss: {connectionQuality === 'excellent' ? '0%' : connectionQuality === 'good' ? '0.1%' : '0.5%'}</div>
            <div className="text-green-400 mt-2">✓ STUNNEL ACTIVO</div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default WebRTCPlayer;