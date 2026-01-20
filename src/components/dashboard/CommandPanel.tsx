'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Play, Pause, RotateCcw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface TelemetryData {
  timestamp: string;
  latency: number;
  detections: number;
}

interface CommandPanelProps {
  selectedNode: any;
  onClose: () => void;
}

const CommandPanel: React.FC<CommandPanelProps> = ({ selectedNode, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [telemetryData, setTelemetryData] = useState<TelemetryData[]>([]);
  const [objectCounts, setObjectCounts] = useState({
    persons: 0,
    vehicles: 0,
    motorcycles: 0
  });

  // Generar datos de telemetría simulados
  useEffect(() => {
    const generateTelemetry = () => {
      const now = new Date();
      const newData = [];
      
      for (let i = 9; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 3000);
        newData.push({
          timestamp: time.toLocaleTimeString([], { minute: '2-digit', second: '2-digit' }),
          latency: Math.floor(Math.random() * 40) + 20, // 20-60ms
          detections: Math.floor(Math.random() * 15) + 5  // 5-20 detecciones
        });
      }
      
      setTelemetryData(newData);
      
      // Actualizar contadores de objetos
      setObjectCounts({
        persons: Math.floor(Math.random() * 50) + 10,
        vehicles: Math.floor(Math.random() * 30) + 5,
        motorcycles: Math.floor(Math.random() * 20) + 3
      });
    };

    generateTelemetry();
    const interval = setInterval(generateTelemetry, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const handleDownloadReport = () => {
    // Simular descarga de reporte con firma electrónica
    const reportData = {
      camera: selectedNode?.data?.label,
      timestamp: new Date().toISOString(),
      ledgerHash: selectedNode?.data?.ledgerHash || 'HASH_GENERADO_AUTOMATICAMENTE',
      detections: objectCounts,
      signature: 'FIRMA_ELECTRONICA_VALIDA'
    };
    
    console.log('Reporte generado:', reportData);
    // En una implementación real, aquí se enviaría al backend
  };

  if (!selectedNode) return null;

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="w-full h-full bg-slate-900/90 backdrop-blur-xl border-l border-cyan-500/30 flex flex-col"
    >
      {/* Header del Panel */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-cyan-400 font-mono text-sm font-bold uppercase tracking-wider">
            {selectedNode.data?.label}
          </h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            ×
          </button>
        </div>
        <div className="text-xs text-slate-400 font-mono">
          <div>LEDGER HASH:</div>
          <div className="text-cyan-300 truncate">
            {selectedNode.data?.ledgerHash?.substring(0, 32) || 'GENERANDO_HASH_SEGURO...'}
          </div>
        </div>
      </div>

      {/* Controles de Video */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="relative bg-black rounded-lg aspect-video mb-3 overflow-hidden">
          {isPlaying ? (
            <>
              {/* Simulación de video con bounding boxes */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
                <div className="text-slate-600 text-xs font-mono">STREAM EN VIVO</div>
                
                {/* Bounding Boxes simulados */}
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
              </div>
            </>
          ) : (
            <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                <div className="text-slate-400 text-xs font-mono">CARGANDO STREAM</div>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex-1 py-2 px-3 rounded font-mono text-xs font-bold transition-all ${
              isPlaying 
                ? 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30' 
                : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
            }`}
          >
            {isPlaying ? <Pause size={14} className="mx-auto" /> : <Play size={14} className="mx-auto" />}
          </button>
          <button className="flex-1 py-2 px-3 rounded bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 font-mono text-xs">
            <RotateCcw size={14} className="mx-auto" />
          </button>
        </div>
      </div>

      {/* Telemetría y Métricas */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Contadores de Objetos */}
        <div className="mb-4">
          <h3 className="text-blue-400 font-mono text-xs uppercase mb-2">OBJETOS DETECTADOS</h3>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-slate-800/50 p-2 rounded border border-slate-700">
              <div className="text-cyan-400 text-xs font-mono">PERSONAS</div>
              <div className="text-xl font-bold text-white">{objectCounts.persons}</div>
            </div>
            <div className="bg-slate-800/50 p-2 rounded border border-slate-700">
              <div className="text-emerald-400 text-xs font-mono">VEHÍCULOS</div>
              <div className="text-xl font-bold text-white">{objectCounts.vehicles}</div>
            </div>
            <div className="bg-slate-800/50 p-2 rounded border border-slate-700">
              <div className="text-purple-400 text-xs font-mono">MOTOS</div>
              <div className="text-xl font-bold text-white">{objectCounts.motorcycles}</div>
            </div>
          </div>
        </div>

        {/* Gráfica de Latencia */}
        <div className="mb-4">
          <h3 className="text-cyan-400 font-mono text-xs uppercase mb-2">LATENCIA VPN</h3>
          <div className="bg-slate-800/50 p-2 rounded border border-slate-700">
            <ResponsiveContainer width="100%" height={100}>
              <BarChart data={telemetryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis 
                  dataKey="timestamp" 
                  stroke="#9CA3AF"
                  fontSize={8}
                  tick={{ fill: '#9CA3AF' }}
                />
                <YAxis 
                  stroke="#9CA3AF"
                  fontSize={8}
                  tick={{ fill: '#9CA3AF' }}
                  domain={[0, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    border: '1px solid #06B6D4',
                    borderRadius: '4px',
                    fontSize: '10px'
                  }}
                  formatter={(value) => [`${value}ms`, 'Latencia']}
                />
                <Bar 
                  dataKey="latency" 
                  fill="#06B6D4" 
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfica de Detecciones */}
        <div className="mb-4">
          <h3 className="text-emerald-400 font-mono text-xs uppercase mb-2">DETECCIONES/SEG</h3>
          <div className="bg-slate-800/50 p-2 rounded border border-slate-700">
            <ResponsiveContainer width="100%" height={100}>
              <BarChart data={telemetryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis 
                  dataKey="timestamp" 
                  stroke="#9CA3AF"
                  fontSize={8}
                  tick={{ fill: '#9CA3AF' }}
                />
                <YAxis 
                  stroke="#9CA3AF"
                  fontSize={8}
                  tick={{ fill: '#9CA3AF' }}
                  domain={[0, 30]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    border: '1px solid #10B981',
                    borderRadius: '4px',
                    fontSize: '10px'
                  }}
                  formatter={(value) => [`${value}`, 'Detecciones']}
                />
                <Bar 
                  dataKey="detections" 
                  fill="#10B981" 
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Panel de Acción Auditada */}
      <div className="p-4 border-t border-slate-700/50">
        <button
          onClick={handleDownloadReport}
          className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-mono text-xs font-bold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/30 flex items-center justify-center space-x-2"
        >
          <Download size={16} />
          <span>DESCARGAR REPORTE LEDGER</span>
        </button>
        <div className="mt-2 text-center text-[8px] text-slate-500 font-mono">
          FIRMA ELECTRÓNICA AUTOMÁTICA • CADENA DE CUSTODIA
        </div>
      </div>
    </motion.div>
  );
};

export default CommandPanel;