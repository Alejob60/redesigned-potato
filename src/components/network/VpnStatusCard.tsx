'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wifi, WifiOff, Shield, Activity, RotateCw, CheckCircle, XCircle } from 'lucide-react';

interface TunnelStatus {
  id: string;
  name: string;
  status: 'connected' | 'disconnected' | 'connecting' | 'error';
  publicKey: string;
  endpoint: string;
  allowedIPs: string;
  latestHandshake: string;
  transferRx: string;
  transferTx: string;
  latency: number; // ms
}

interface VpnStatusCardProps {
  tunnel: TunnelStatus;
  onReconnect: (tunnelId: string) => void;
}

const VpnStatusCard: React.FC<VpnStatusCardProps> = ({ tunnel, onReconnect }) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [ping, setPing] = useState<number | null>(null);

  // Simular latencia real
  useEffect(() => {
    const interval = setInterval(() => {
      // Simular ping entre 20-200ms para túneles activos
      if (tunnel.status === 'connected') {
        const simulatedPing = Math.floor(Math.random() * 180) + 20;
        setPing(simulatedPing);
      } else {
        setPing(null);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [tunnel.status]);

  const handleReconnect = async () => {
    setIsConnecting(true);
    try {
      // Simular proceso de reconexión
      await new Promise(resolve => setTimeout(resolve, 3000));
      onReconnect(tunnel.id);
    } finally {
      setIsConnecting(false);
    }
  };

  const getStatusColor = () => {
    switch (tunnel.status) {
      case 'connected': return ping && ping > 150 ? 'border-red-500/50' : 'border-green-500/50';
      case 'connecting': return 'border-yellow-500/50';
      case 'error': return 'border-red-500/50';
      default: return 'border-slate-600/50';
    }
  };

  const getStatusIcon = () => {
    switch (tunnel.status) {
      case 'connected': return <Wifi className="w-5 h-5 text-green-400" />;
      case 'disconnected': return <WifiOff className="w-5 h-5 text-red-400" />;
      case 'connecting': return <RotateCw className="w-5 h-5 text-yellow-400 animate-spin" />;
      case 'error': return <XCircle className="w-5 h-5 text-red-400" />;
      default: return <WifiOff className="w-5 h-5 text-slate-400" />;
    }
  };

  const getStatusText = () => {
    switch (tunnel.status) {
      case 'connected': return 'CONECTADO';
      case 'disconnected': return 'DESCONECTADO';
      case 'connecting': return 'CONECTANDO';
      case 'error': return 'ERROR';
      default: return 'DESCONOCIDO';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative p-6 rounded-xl bg-slate-900/80 backdrop-blur-xl border-2 ${getStatusColor()} transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20`}
      whileHover={{ scale: 1.02 }}
    >
      {/* Indicador de latencia crítica */}
      {ping && ping > 150 && (
        <motion.div
          animate={{ 
            boxShadow: [
              '0 0 0 0 rgba(239, 68, 68, 0.7)',
              '0 0 0 10px rgba(239, 68, 68, 0)',
              '0 0 0 0 rgba(239, 68, 68, 0)'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -inset-1 rounded-xl bg-red-500/10 pointer-events-none"
        />
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-slate-800 rounded-lg">
            {getStatusIcon()}
          </div>
          <div>
            <h3 className="font-mono text-lg font-bold text-white">{tunnel.name}</h3>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              tunnel.status === 'connected' 
                ? ping && ping > 150 ? 'bg-red-900/30 text-red-400' : 'bg-green-900/30 text-green-400'
                : tunnel.status === 'connecting'
                  ? 'bg-yellow-900/30 text-yellow-400'
                  : 'bg-red-900/30 text-red-400'
            }`}>
              {getStatusText()}
            </span>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReconnect}
          disabled={isConnecting || tunnel.status === 'connecting'}
          className={`p-2 rounded-lg ${
            isConnecting 
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : tunnel.status === 'connected'
                ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400'
                : 'bg-green-500/20 hover:bg-green-500/30 text-green-400'
          }`}
        >
          {isConnecting ? (
            <RotateCw className="w-4 h-4 animate-spin" />
          ) : (
            <RotateCw className="w-4 h-4" />
          )}
        </motion.button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-slate-800/50 p-3 rounded-lg">
          <div className="text-xs text-slate-400 mb-1">LATENCIA</div>
          <div className={`text-lg font-mono font-bold ${
            ping && ping > 150 ? 'text-red-400' : 'text-cyan-400'
          }`}>
            {ping ? `${ping}ms` : '--'}
          </div>
        </div>
        
        <div className="bg-slate-800/50 p-3 rounded-lg">
          <div className="text-xs text-slate-400 mb-1">TRANSFERENCIA</div>
          <div className="text-sm font-mono text-white">
            <div>RX: {tunnel.transferRx}</div>
            <div>TX: {tunnel.transferTx}</div>
          </div>
        </div>
      </div>

      <div className="space-y-2 text-xs font-mono">
        <div className="flex justify-between">
          <span className="text-slate-400">Endpoint:</span>
          <span className="text-cyan-400 truncate ml-2">{tunnel.endpoint}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Último Handshake:</span>
          <span className="text-green-400">{tunnel.latestHandshake}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Allowed IPs:</span>
          <span className="text-blue-400">{tunnel.allowedIPs}</span>
        </div>
      </div>

      {/* Indicador de seguridad */}
      <div className="mt-4 pt-3 border-t border-slate-700/30 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Shield className="w-4 h-4 text-green-400" />
          <span className="text-xs text-slate-400">CIFRADO AES-256-GCM</span>
        </div>
        <CheckCircle className="w-4 h-4 text-green-400" />
      </div>
    </motion.div>
  );
};

// Hook para manejar estado de túneles
export const useTunnelManager = () => {
  const [tunnels, setTunnels] = useState<TunnelStatus[]>([
    {
      id: 'tunnel-001',
      name: 'VPN-PASTO-PRIMARY',
      status: 'connected',
      publicKey: 'bxPzK8vFqW3nR9jH2mL5sA7cE4gB1dY6',
      endpoint: '35.202.123.45:51820',
      allowedIPs: '10.0.1.0/24',
      latestHandshake: '2 segundos',
      transferRx: '1.2 GB',
      transferTx: '856 MB',
      latency: 45
    },
    {
      id: 'tunnel-002',
      name: 'VPN-CALI-BACKUP',
      status: 'disconnected',
      publicKey: 'nR7mK3vF9qW2nR5jH8mL1sA4cE7gB3dY',
      endpoint: '35.220.98.12:51820',
      allowedIPs: '10.0.2.0/24',
      latestHandshake: '5 minutos',
      transferRx: '0 bytes',
      transferTx: '0 bytes',
      latency: 0
    }
  ]);

  const reconnectTunnel = (tunnelId: string) => {
    setTunnels(prev => prev.map(tunnel => 
      tunnel.id === tunnelId 
        ? { ...tunnel, status: 'connecting' }
        : tunnel
    ));

    // Simular proceso de conexión
    setTimeout(() => {
      setTunnels(prev => prev.map(tunnel => 
        tunnel.id === tunnelId 
          ? { 
              ...tunnel, 
              status: 'connected',
              latestHandshake: 'ahora mismo',
              transferRx: '0 bytes',
              transferTx: '0 bytes'
            }
          : tunnel
      ));
    }, 3000);
  };

  return { tunnels, reconnectTunnel };
};

export default VpnStatusCard;