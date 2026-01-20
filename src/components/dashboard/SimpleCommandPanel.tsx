'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Play, Pause, RotateCcw } from 'lucide-react';

interface TelemetryData {
  timestamp: string;
  latency: number;
  detections: number;
}

interface CommandPanelProps {
  selectedNode: any;
  onClose: () => void;
}

const SimpleCommandPanel: React.FC<CommandPanelProps> = ({ selectedNode, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [objectCounts, setObjectCounts] = useState({
    persons: 0,
    vehicles: 0,
    motorcycles: 0
  });

  // Generar datos simulados
  useEffect(() => {
    const interval = setInterval(() => {
      setObjectCounts({
        persons: Math.floor(Math.random() * 50) + 10,
        vehicles: Math.floor(Math.random() * 30) + 5,
        motorcycles: Math.floor(Math.random() * 20) + 3
      });
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const handleDownloadReport = () => {
    const reportData = {
      camera: selectedNode?.data?.label,
      timestamp: new Date().toISOString(),
      ledgerHash: selectedNode?.data?.ledgerHash || 'HASH_GENERADO_AUTOMATICAMENTE',
      detections: objectCounts,
      signature: 'FIRMA_ELECTRONICA_VALIDA'
    };
    
    console.log('Reporte generado:', reportData);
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

      {/* Telemetría Simplificada */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Contadores de Objetos */}
        <div className="mb-6">
          <h3 className="text-blue-400 font-mono text-xs uppercase mb-3">OBJETOS DETECTADOS</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-800/50 p-3 rounded border border-slate-700 text-center">
              <div className="text-cyan-400 text-xs font-mono mb-1">PERSONAS</div>
              <div className="text-2xl font-bold text-white">{objectCounts.persons}</div>
              <div className="text-[10px] text-slate-400 mt-1">EN ESCENA</div>
            </div>
            <div className="bg-slate-800/50 p-3 rounded border border-slate-700 text-center">
              <div className="text-emerald-400 text-xs font-mono mb-1">VEHÍCULOS</div>
              <div className="text-2xl font-bold text-white">{objectCounts.vehicles}</div>
              <div className="text-[10px] text-slate-400 mt-1">DETECTADOS</div>
            </div>
            <div className="bg-slate-800/50 p-3 rounded border border-slate-700 text-center">
              <div className="text-purple-400 text-xs font-mono mb-1">MOTOS</div>
              <div className="text-2xl font-bold text-white">{objectCounts.motorcycles}</div>
              <div className="text-[10px] text-slate-400 mt-1">EN MOVIMIENTO</div>
            </div>
          </div>
        </div>

        {/* Métricas de Sistema */}
        <div className="mb-6">
          <h3 className="text-cyan-400 font-mono text-xs uppercase mb-3">MÉTRICAS DEL SISTEMA</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center bg-slate-800/50 p-2 rounded border border-slate-700">
              <span className="text-slate-300 text-xs font-mono">Latencia VPN</span>
              <span className="text-green-400 font-mono">{Math.floor(Math.random() * 40) + 20}ms</span>
            </div>
            <div className="flex justify-between items-center bg-slate-800/50 p-2 rounded border border-slate-700">
              <span className="text-slate-300 text-xs font-mono">FPS Stream</span>
              <span className="text-cyan-400 font-mono">30 FPS</span>
            </div>
            <div className="flex justify-between items-center bg-slate-800/50 p-2 rounded border border-slate-700">
              <span className="text-slate-300 text-xs font-mono">Calidad Video</span>
              <span className="text-emerald-400 font-mono">1080p</span>
            </div>
            <div className="flex justify-between items-center bg-slate-800/50 p-2 rounded border border-slate-700">
              <span className="text-slate-300 text-xs font-mono">Detecciones/seg</span>
              <span className="text-purple-400 font-mono">{Math.floor(Math.random() * 15) + 5}</span>
            </div>
          </div>
        </div>

        {/* Estado de Conexión */}
        <div>
          <h3 className="text-green-400 font-mono text-xs uppercase mb-3">ESTADO DE CONEXIÓN</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-xs font-mono">Cámara</span>
              <span className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span className="text-green-400 text-xs">ONLINE</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-xs font-mono">VPN Tunnel</span>
              <span className="flex items-center">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mr-2"></div>
                <span className="text-cyan-400 text-xs">ACTIVO</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-xs font-mono">Ledger</span>
              <span className="flex items-center">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                <span className="text-purple-400 text-xs">SINCRONIZADO</span>
              </span>
            </div>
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

export default SimpleCommandPanel;