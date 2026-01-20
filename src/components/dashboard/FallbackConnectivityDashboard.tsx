'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Shield, Activity } from 'lucide-react';

const FallbackConnectivityDashboard: React.FC = () => {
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
            <p className="text-slate-400 mt-2">Sistema de Monitoreo de Infraestructura</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-slate-900/50 px-4 py-2 rounded-lg border border-cyan-500/30">
              <Shield className="w-5 h-5 text-cyan-400" />
              <span className="text-sm">Sistema Activo</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/50 backdrop-blur-md rounded-xl border border-green-500/30 p-6"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Wifi className="w-6 h-6 text-green-400" />
            <h3 className="text-lg font-semibold">Conectividad</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Estado:</span>
              <span className="text-green-400 font-semibold">OPERATIVO</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Túneles VPN:</span>
              <span className="text-cyan-400">3/3 Activos</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Latencia Promedio:</span>
              <span className="text-blue-400">45ms</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-900/50 backdrop-blur-md rounded-xl border border-blue-500/30 p-6"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Activity className="w-6 h-6 text-blue-400" />
            <h3 className="text-lg font-semibold">Cámaras</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Total:</span>
              <span className="text-white">10 Cámaras</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">En línea:</span>
              <span className="text-green-400">8/10</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Grabando:</span>
              <span className="text-red-400">8 Activas</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-900/50 backdrop-blur-md rounded-xl border border-purple-500/30 p-6"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-6 h-6 text-purple-400" />
            <h3 className="text-lg font-semibold">Seguridad</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Ledger:</span>
              <span className="text-green-400">Sincronizado</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Auditoría:</span>
              <span className="text-cyan-400">Activa</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Alertas:</span>
              <span className="text-yellow-400">0 Pendientes</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-slate-900/50 backdrop-blur-md rounded-xl border border-slate-700/50 p-6"
      >
        <h2 className="text-xl font-semibold mb-4 text-cyan-400">Estado del Sistema</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Servidor Principal:</span>
              <span className="text-green-400">✓ Online</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Base de Datos:</span>
              <span className="text-green-400">✓ Conectada</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Sistema de Archivos:</span>
              <span className="text-green-400">✓ Accesible</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">API REST:</span>
              <span className="text-green-400">✓ Respondiendo</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">WebSocket:</span>
              <span className="text-green-400">✓ Conectado</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Sistema de Logs:</span>
              <span className="text-green-400">✓ Funcionando</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FallbackConnectivityDashboard;