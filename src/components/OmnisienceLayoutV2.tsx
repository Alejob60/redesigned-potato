'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Tipado para los diferentes campos
interface CameraData {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline' | 'warning';
  coordinates: { lat: number; lng: number };
  lastActivity: string;
}

interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
  location?: string;
}

interface HudStatus {
  systemOnline: boolean;
  camerasActive: number;
  alertsCount: number;
  weather: string;
  timezone: string;
}

// Componente Campo 1: HUD Minimalista
const HUDMinimalist = ({ status }: { status: HudStatus }) => {
  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 z-50 h-16 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-md border-b border-cyan-500/30"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between h-full px-6 py-2">
        {/* Logo y Estado del Sistema */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${status.systemOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
            <span className="text-cyan-400 font-mono text-sm">ORBITAL PRIME</span>
          </div>
          
          <div className="text-xs text-gray-400">
            {status.camerasActive} cámaras activas
          </div>
        </div>

        {/* Ticker de Alertas */}
        <div className="flex-1 mx-8 overflow-hidden">
          <div className="ticker-container">
            <motion.div 
              className="ticker-content text-yellow-400 text-sm whitespace-nowrap font-mono"
              animate={{ x: [-1000, 2000] }}
              transition={{ 
                duration: 20, 
                repeat: Infinity,
                ease: "linear"
              }}
            >
              ⚠️ ALERTA: Congestión detectada en Sector 7 | 🚨 ROBO REPORTADO: Calle 45 entre 8 y 10 | 📊 TRÁFICO ALTO: Zona Industrial Norte
            </motion.div>
          </div>
        </div>

        {/* Widgets Derecha */}
        <div className="flex items-center space-x-6">
          <div className="text-right">
            <div className="text-cyan-300 text-sm font-mono">{status.timezone}</div>
            <div className="text-gray-400 text-xs">{status.weather}</div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
            <span className="text-red-400 text-sm font-bold">{status.alertsCount}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Componente Campo 2: Escritorio Virtual
const InfiniteCanvasWorkspace = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div 
      className="flex-1 pt-16 pb-4 pl-4 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="h-full w-full bg-gradient-to-br from-slate-900/50 to-black/50 rounded-xl border border-cyan-500/20 backdrop-blur-sm">
        {/* Área de trabajo principal */}
        <div className="h-full w-full relative">
          {children}
        </div>
        
        {/* Controles de zoom */}
        <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
          <button className="w-10 h-10 bg-black/50 backdrop-blur-md rounded-lg border border-cyan-500/30 hover:border-cyan-400 transition-colors flex items-center justify-center">
            <span className="text-cyan-400">+</span>
          </button>
          <button className="w-10 h-10 bg-black/50 backdrop-blur-md rounded-lg border border-cyan-500/30 hover:border-cyan-400 transition-colors flex items-center justify-center">
            <span className="text-cyan-400">-</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Componente Campo 3: AI Cortex Panel
const AICortexPanel = ({ isActive }: { isActive: boolean }) => {
  const [messages, setMessages] = useState([
    { id: '1', type: 'ai', content: 'Sistema inicializado. Monitoreando 450 cámaras...', timestamp: new Date() },
    { id: '2', type: 'ai', content: '🔍 Análisis en tiempo real activo', timestamp: new Date() },
    { id: '3', type: 'ai', content: '📊 Patrones normales detectados en Sector 3', timestamp: new Date() }
  ]);

  return (
    <motion.div 
      className={`w-80 bg-gradient-to-b from-slate-900/80 to-black/80 backdrop-blur-xl border-l border-cyan-500/30 flex flex-col ${
        isActive ? '' : 'opacity-70'
      }`}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      {/* Header */}
      <div className="p-4 border-b border-cyan-500/20">
        <div className="flex items-center justify-between">
          <h3 className="text-cyan-400 font-mono text-lg">AI CORTEX</h3>
          <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
        </div>
        <p className="text-gray-400 text-sm mt-1">Asistente Táctico Inteligente</p>
      </div>

      {/* Chat Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <motion.div 
            key={message.id}
            className={`p-3 rounded-lg backdrop-blur-sm ${
              message.type === 'ai' 
                ? 'bg-blue-900/30 border border-blue-500/20 ml-2' 
                : 'bg-cyan-900/30 border border-cyan-500/20 mr-2'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-sm text-gray-300">{message.content}</div>
            <div className="text-xs text-gray-500 mt-1">
              {message.timestamp.toLocaleTimeString()}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-cyan-500/20">
        <div className="flex space-x-2">
          <input 
            type="text" 
            placeholder="Comando para AI Cortex..."
            className="flex-1 bg-black/30 border border-cyan-500/30 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 text-sm"
          />
          <button className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg transition-colors text-sm">
            ↵
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Componente Principal Layout Grid Enhanced
export const OmnisienceLayoutV2 = () => {
  const [hudStatus, setHudStatus] = useState<HudStatus>({
    systemOnline: true,
    camerasActive: 450,
    alertsCount: 3,
    weather: 'Soleado 24°C',
    timezone: 'GMT-5'
  });

  const [isAiCortexActive, setIsAiCortexActive] = useState(true);

  // Simular actualización de estado
  useEffect(() => {
    const interval = setInterval(() => {
      setHudStatus(prev => ({
        ...prev,
        alertsCount: Math.floor(Math.random() * 5),
        camerasActive: 445 + Math.floor(Math.random() * 10)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen bg-black overflow-hidden relative">
      {/* Fondo con efecto de grid cyberpunk */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-12 gap-4 h-full">
          {[...Array(144)].map((_, i) => (
            <div key={i} className="border border-cyan-500/20"></div>
          ))}
        </div>
      </div>

      {/* Campo 1: HUD Minimalista */}
      <HUDMinimalist status={hudStatus} />

      {/* Contenedor principal de los campos 2 y 3 */}
      <div className="flex h-full pt-16">
        {/* Campo 2: Escritorio Virtual */}
        <InfiniteCanvasWorkspace>
          {/* Placeholder para el contenido del escritorio */}
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="text-6xl mb-4">🌌</div>
              <h2 className="text-2xl text-cyan-400 font-mono mb-2">ESCRITORIO VIRTUAL</h2>
              <p className="text-gray-400">Área de trabajo infinito con React Flow</p>
              <div className="mt-6 space-y-2">
                <div className="h-2 bg-cyan-500/30 rounded-full w-64 animate-pulse"></div>
                <div className="h-2 bg-blue-500/30 rounded-full w-48 animate-pulse"></div>
                <div className="h-2 bg-purple-500/30 rounded-full w-56 animate-pulse"></div>
              </div>
            </div>
          </div>
        </InfiniteCanvasWorkspace>

        {/* Campo 3: AI Cortex Panel */}
        <AICortexPanel isActive={isAiCortexActive} />
      </div>

      {/* Overlay informativo */}
      <motion.div 
        className="absolute top-20 left-6 bg-black/70 backdrop-blur-md rounded-lg p-4 border border-cyan-500/30 max-w-sm"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
      >
        <h4 className="text-cyan-400 font-mono text-sm mb-2">ARQUITECTURA MODULAR V2</h4>
        <ul className="text-xs text-gray-300 space-y-1">
          <li>🟢 Campo 1: HUD Minimalista</li>
          <li>🔵 Campo 2: Escritorio Virtual</li>
          <li>🟡 Campo 3: AI Cortex</li>
        </ul>
      </motion.div>
    </div>
  );
};

export default OmnisienceLayoutV2;