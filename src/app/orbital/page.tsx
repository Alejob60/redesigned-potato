'use client';

import React, { useState, useEffect } from 'react';
import OrbitalNavbar from '../../components/hud/OrbitalNavbar';

const OrbitalPrimeVision = () => {
  const [hudStatus, setHudStatus] = useState({
    connectivity: 'online' as 'online' | 'offline' | 'warning',
    battery: 87,
    aiStatus: 'connected' as 'connected' | 'disconnected' | 'processing',
    notifications: 3,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });

  // Simular cambios en tiempo real
  useEffect(() => {
    const interval = setInterval(() => {
      setHudStatus(prev => ({
        ...prev,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        battery: Math.max(20, prev.battery - (Math.random() > 0.9 ? 1 : 0)),
        notifications: prev.notifications + (Math.random() > 0.95 ? 1 : 0)
      }));

      // Simular caídas de conexión ocasionalmente
      if (Math.random() > 0.98) {
        setHudStatus(prev => ({
          ...prev,
          connectivity: prev.connectivity === 'online' ? 'warning' : 'online'
        }));
      }

      // Simular estado de IA
      if (Math.random() > 0.97) {
        setHudStatus(prev => ({
          ...prev,
          aiStatus: prev.aiStatus === 'connected' ? 'processing' : 'connected'
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-screen h-screen bg-zinc-950 overflow-hidden">
      {/* Orbital HUD Navbar */}
      <OrbitalNavbar status={hudStatus} />
      
      {/* Main Content Area - Escritorio Virtual Infinito */}
      <div className="pt-16 w-full h-full relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1)_0%,transparent_50%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(6,182,212,0.05)_50%,transparent_100%)]" />
        </div>
        
        {/* Infinite Canvas Placeholder */}
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 border-2 border-dashed border-cyan-500/30 rounded-full flex items-center justify-center mx-auto mb-6 relative">
              <div className="absolute inset-0 border-2 border-cyan-500/20 rounded-full animate-ping opacity-20" />
              <div className="w-10 h-10 bg-cyan-500/20 rounded-full animate-pulse flex items-center justify-center">
                <div className="w-4 h-4 bg-cyan-400 rounded-full" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-cyan-400 mb-3 tracking-wider">
              ESCRITORIO VIRTUAL INFINITO
            </h2>
            <p className="text-zinc-500 text-lg font-mono mb-2">
              Sistema de Videovigilancia Táctica
            </p>
            <div className="flex items-center justify-center gap-4 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-zinc-600 font-mono">SISTEMA ACTIVO</span>
              </div>
              <div className="w-px h-4 bg-zinc-800" />
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-cyan-500 rounded-full" />
                <span className="text-xs text-zinc-600 font-mono">READY FOR CAMERAS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrbitalPrimeVision;