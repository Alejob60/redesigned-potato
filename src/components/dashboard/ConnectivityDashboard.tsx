'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Wifi, 
  WifiOff, 
  RefreshCw, 
  Shield, 
  Activity,
  Server,
  Cable,
  Lock
} from 'lucide-react';

// Tipos para el sistema de conectividad
interface Tunnel {
  id: string;
  name: string;
  sourceIp: string;
  destinationIp: string;
  status: 'online' | 'offline' | 'connecting';
  bandwidth: number; // Mbps
  latency: number; // ms
  lastUpdated: Date;
}

interface CameraStream {
  id: string;
  name: string;
  rtspUrl: string;
  status: 'connected' | 'disconnected' | 'error';
  tunnelId: string;
  hashEvent?: string;
}

interface LedgerEvent {
  id: string;
  timestamp: Date;
  eventType: 'CONNECT' | 'DISCONNECT' | 'ERROR' | 'SECURITY_ALERT';
  cameraId: string;
  tunnelId: string;
  hash: string;
  message: string;
}

// Datos de ejemplo para demostración
const initialTunnels: Tunnel[] = [
  {
    id: 'tunnel-001',
    name: 'VPN-PASTO-PRIMARY',
    sourceIp: '192.168.1.100',
    destinationIp: '10.0.1.1',
    status: 'online',
    bandwidth: 150,
    latency: 24,
    lastUpdated: new Date()
  },
  {
    id: 'tunnel-002',
    name: 'VPN-CALI-BACKUP',
    sourceIp: '192.168.1.101',
    destinationIp: '10.0.2.1',
    status: 'online',
    bandwidth: 85,
    latency: 32,
    lastUpdated: new Date()
  },
  {
    id: 'tunnel-003',
    name: 'VPN-BOGOTA-EMERGENCY',
    sourceIp: '192.168.1.102',
    destinationIp: '10.0.3.1',
    status: 'offline',
    bandwidth: 0,
    latency: 0,
    lastUpdated: new Date(Date.now() - 3600000)
  }
];

const initialCameras: CameraStream[] = [
  {
    id: 'cam-001',
    name: 'CAM-PASTO-PLAZA',
    rtspUrl: 'rtsp://10.0.1.10/stream1',
    status: 'connected',
    tunnelId: 'tunnel-001'
  },
  {
    id: 'cam-002',
    name: 'CAM-CALI-AVENIDA',
    rtspUrl: 'rtsp://10.0.2.15/stream1',
    status: 'connected',
    tunnelId: 'tunnel-002'
  },
  {
    id: 'cam-003',
    name: 'CAM-PASTO-TERMINAL',
    rtspUrl: 'rtsp://10.0.1.12/stream1',
    status: 'disconnected',
    tunnelId: 'tunnel-001'
  }
];

const ConnectivityDashboard: React.FC = () => {
  const [tunnels, setTunnels] = useState<Tunnel[]>(initialTunnels);
  const [cameras, setCameras] = useState<CameraStream[]>(initialCameras);
  const [ledgerEvents, setLedgerEvents] = useState<LedgerEvent[]>([]);
  const [selectedTunnel, setSelectedTunnel] = useState<string | null>(null);

  // Simular generación de eventos de ledger
  useEffect(() => {
    const interval = setInterval(() => {
      // Simular evento aleatorio
      if (Math.random() > 0.7) {
        const randomCamera = cameras[Math.floor(Math.random() * cameras.length)];
        const eventType = Math.random() > 0.5 ? 'CONNECT' : 'DISCONNECT';
        
        const newEvent: LedgerEvent = {
          id: `event-${Date.now()}`,
          timestamp: new Date(),
          eventType,
          cameraId: randomCamera.id,
          tunnelId: randomCamera.tunnelId,
          hash: generateHash(`${randomCamera.id}-${eventType}-${Date.now()}`),
          message: `${eventType === 'CONNECT' ? 'Conexión establecida' : 'Conexión terminada'} para ${randomCamera.name}`
        };

        setLedgerEvents(prev => [newEvent, ...prev.slice(0, 19)]); // Mantener últimos 20 eventos
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [cameras]);

  const generateHash = (input: string): string => {
    // Simulación de SHA-256
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
      const char = input.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(16).padStart(64, '0');
  };

  const toggleTunnelStatus = (tunnelId: string) => {
    setTunnels(prev => prev.map(tunnel => 
      tunnel.id === tunnelId 
        ? { 
            ...tunnel, 
            status: tunnel.status === 'online' ? 'offline' : 'online',
            lastUpdated: new Date()
          }
        : tunnel
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-400';
      case 'offline': return 'text-red-400';
      case 'connecting': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <Wifi className="w-5 h-5 text-green-400" />;
      case 'offline': return <WifiOff className="w-5 h-5 text-red-400" />;
      case 'connecting': return <RefreshCw className="w-5 h-5 text-yellow-400 animate-spin" />;
      default: return <WifiOff className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              🧠 CEREBRO DE CONECTIVIDAD
            </h1>
            <p className="text-slate-400 mt-2">Infraestructura de Túneles VPN & Gestión de Cámaras</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-slate-900/50 px-4 py-2 rounded-lg border border-cyan-500/30">
              <Shield className="w-5 h-5 text-cyan-400" />
              <span className="text-sm">Ledger Activo</span>
            </div>
            <div className="flex items-center space-x-2 bg-slate-900/50 px-4 py-2 rounded-lg border border-blue-500/30">
              <Activity className="w-5 h-5 text-blue-400" />
              <span className="text-sm">{cameras.filter(c => c.status === 'connected').length}/{cameras.length} Cámaras</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Grid de Túneles VPN */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4 text-cyan-400">📡 TÚNELES VPN</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tunnels.map((tunnel, index) => (
            <motion.div
              key={tunnel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-900/50 backdrop-blur-md rounded-xl border border-slate-700/50 p-6 hover:border-cyan-500/50 transition-all duration-300 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(tunnel.status)}
                  <h3 className="font-mono text-lg font-semibold">{tunnel.name}</h3>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleTunnelStatus(tunnel.id)}
                  className={`p-2 rounded-lg ${
                    tunnel.status === 'online' 
                      ? 'bg-red-500/20 hover:bg-red-500/30' 
                      : 'bg-green-500/20 hover:bg-green-500/30'
                  }`}
                >
                  <RefreshCw className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Origen:</span>
                  <span className="font-mono text-sm">{tunnel.sourceIp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Destino:</span>
                  <span className="font-mono text-sm">{tunnel.destinationIp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Ancho de banda:</span>
                  <span className="font-mono text-sm text-cyan-400">{tunnel.bandwidth} Mbps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Latencia:</span>
                  <span className="font-mono text-sm text-blue-400">{tunnel.latency} ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Estado:</span>
                  <span className={`font-semibold ${getStatusColor(tunnel.status)}`}>
                    {tunnel.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-700/30">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Última actualización</span>
                  <span>{tunnel.lastUpdated.toLocaleTimeString()}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Gestor de Cámaras */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4 text-blue-400">📹 GESTOR DE CÁMARAS</h2>
        <div className="bg-slate-900/50 backdrop-blur-md rounded-xl border border-slate-700/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Cámara</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Túnel</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">URL RTSP</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Hash Evento</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {cameras.map((camera, index) => {
                  const tunnel = tunnels.find(t => t.id === camera.tunnelId);
                  return (
                    <motion.tr
                      key={camera.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-slate-800/30"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Cable className="w-4 h-4 mr-2 text-cyan-400" />
                          <span className="font-medium">{camera.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          camera.status === 'connected' 
                            ? 'bg-green-900/30 text-green-400' 
                            : camera.status === 'disconnected'
                              ? 'bg-red-900/30 text-red-400'
                              : 'bg-yellow-900/30 text-yellow-400'
                        }`}>
                          {camera.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                        {tunnel?.name || 'Sin asignar'}
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-cyan-400 truncate max-w-xs">
                        {camera.rtspUrl}
                      </td>
                      <td className="px-6 py-4 text-xs font-mono text-blue-400 truncate max-w-xs">
                        {generateHash(`${camera.id}-${camera.status}`)}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Terminal del Ledger */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-green-400">📜 TERMINAL LEDGER</h2>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-black/80 backdrop-blur-md rounded-xl border border-green-500/30 p-6 font-mono text-sm"
        >
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-green-500/20">
            <div className="flex items-center space-x-2">
              <Server className="w-5 h-5 text-green-400" />
              <span className="text-green-400">LEDGER_TERMINAL_v2.1.0</span>
            </div>
            <div className="flex items-center space-x-4 text-green-400/70">
              <span>● REGISTROS_SEGUROS</span>
              <span>● HASH_INTEGRIDAD</span>
              <span>● CADENA_CUSTODIA</span>
            </div>
          </div>
          
          <div className="h-64 overflow-y-auto space-y-2">
            {ledgerEvents.length === 0 ? (
              <div className="text-green-400/50 italic">
                Esperando eventos de conexión...
              </div>
            ) : (
              ledgerEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start space-x-3"
                >
                  <span className="text-green-400/70">[{event.timestamp.toLocaleTimeString()}]</span>
                  <span className={`${
                    event.eventType === 'CONNECT' ? 'text-green-400' :
                    event.eventType === 'DISCONNECT' ? 'text-yellow-400' :
                    event.eventType === 'ERROR' ? 'text-red-400' : 'text-purple-400'
                  }`}>
                    [{event.eventType}]
                  </span>
                  <span className="text-cyan-400">{event.cameraId}</span>
                  <span className="text-blue-400">→</span>
                  <span className="text-slate-300">{event.message}</span>
                  <span className="text-green-400/50 truncate flex-1 text-right">
                    HASH: {event.hash.substring(0, 16)}...
                  </span>
                </motion.div>
              ))
            )}
          </div>
          
          <div className="mt-4 pt-2 border-t border-green-500/20 flex items-center justify-between text-xs text-green-400/70">
            <span>TOTAL_EVENTOS: {ledgerEvents.length}</span>
            <span>ULTIMA_SINCRONIZACION: {new Date().toLocaleTimeString()}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ConnectivityDashboard;