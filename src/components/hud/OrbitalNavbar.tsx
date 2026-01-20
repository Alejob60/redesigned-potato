'use client';

import React, { useState } from 'react';
import { 
  Menu, 
  Bell, 
  User, 
  LogOut, 
  Settings, 
  ShieldCheck, 
  ChevronDown,
  Activity,
  AlertTriangle,
  Battery,
  Wifi,
  Cpu
} from 'lucide-react';

// Definimos la interfaz exactamente como la envía tu componente padre
interface OrbitalNavbarProps {
  status: {
    connectivity: 'online' | 'offline' | 'warning';
    battery: number;
    aiStatus: 'connected' | 'disconnected' | 'processing';
    notifications: number;
    time: string;
  };
}

const OrbitalNavbar: React.FC<OrbitalNavbarProps> = ({ status }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Mock de datos del usuario (Simulación de Ledger)
  const user = {
    name: "Alejandro Benavides",
    role: "CMD. TÁCTICO",
    id: "OP-ADMIN-01"
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-zinc-950/80 border-b border-cyan-500/20 backdrop-blur-xl z-50 flex items-center justify-between px-6 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      
      {/* 1. IZQUIERDA: IDENTIDAD & ESTADO DE RED */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="relative flex items-center justify-center w-10 h-10 bg-cyan-950/30 rounded border border-cyan-500/30 group-hover:border-cyan-400 transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
            <div className="absolute inset-0 bg-cyan-400/20 blur-md rounded opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-widest text-white leading-none font-mono">
              ORBITAL <span className="text-cyan-400">PRIME</span>
            </h1>
            <div className="flex items-center gap-2 mt-1">
               <Wifi size={10} className={status.connectivity === 'online' ? 'text-emerald-500' : 'text-rose-500'} />
               <span className={`text-[9px] font-mono tracking-[0.2em] uppercase ${status.connectivity === 'online' ? 'text-emerald-500' : 'text-rose-500'}`}>
                 {status.connectivity}
               </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. CENTRO: TELEMETRÍA & ACCIONES DE PRUEBA */}
      <div className="hidden lg:flex items-center gap-6">
         {/* Datos de Telemetría (Vienen del Padre) */}
         <div className="flex items-center gap-4 px-4 py-1.5 bg-black/40 rounded-full border border-white/5">
            <div className="flex items-center gap-2">
               <Battery size={14} className="text-zinc-400" />
               <span className="text-xs font-mono text-zinc-300">{status.battery}%</span>
            </div>
            <div className="w-px h-3 bg-white/10"></div>
            <div className="flex items-center gap-2">
               <Cpu size={14} className={status.aiStatus === 'processing' ? 'text-amber-400 animate-pulse' : 'text-zinc-400'} />
               <span className="text-xs font-mono text-zinc-300">AI: {status.aiStatus.toUpperCase()}</span>
            </div>
            <div className="w-px h-3 bg-white/10"></div>
            <span className="text-xs font-mono text-cyan-400">{status.time}</span>
         </div>

         {/* Botones de Prueba (Solicitados) */}
         <div className="flex gap-2">
            <button className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-[10px] text-cyan-400 font-mono rounded transition-colors uppercase tracking-wider">
               Test Net
            </button>
            <button className="px-3 py-1 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-[10px] text-rose-400 font-mono rounded transition-colors uppercase tracking-wider flex items-center gap-1">
               <AlertTriangle size={10} /> Sim Alert
            </button>
         </div>
      </div>

      {/* 3. DERECHA: PERFIL & NOTIFICACIONES */}
      <div className="flex items-center gap-5">
        
        {/* Notificaciones */}
        <div className="relative cursor-pointer group p-2">
          <Bell className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
          {status.notifications > 0 && (
            <span className="absolute top-1.5 right-2 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
          )}
        </div>

        {/* Separador */}
        <div className="h-8 w-px bg-white/10 hidden md:block" />

        {/* Perfil de Usuario (Con Dropdown Funcional) */}
        <div className="relative">
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 group"
          >
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-zinc-200 group-hover:text-white font-sans">{user.name}</div>
              <div className="text-[10px] text-cyan-600 font-mono tracking-wider">{user.role}</div>
            </div>
            
            {/* Avatar Hexagonal */}
            <div className="relative w-9 h-9 flex items-center justify-center bg-gradient-to-br from-cyan-900 to-blue-900 rounded border border-white/10 group-hover:border-cyan-400/50 transition-colors shadow-lg">
               <User size={16} className="text-cyan-200" />
            </div>
            
            <ChevronDown size={14} className={`text-zinc-600 transition-transform duration-300 ${isProfileOpen ? 'rotate-180 text-cyan-400' : ''}`} />
          </button>

          {/* MENÚ DESPLEGABLE (DROPDOWN) */}
          {isProfileOpen && (
            <div className="absolute top-full right-0 mt-3 w-64 bg-zinc-950 border border-cyan-500/30 rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden animate-in fade-in zoom-in-95 duration-200 ring-1 ring-white/10 z-50">
              
              {/* ID Header */}
              <div className="p-3 bg-cyan-950/30 border-b border-cyan-500/10 flex justify-between items-center">
                <span className="text-[10px] text-zinc-400 font-mono">LEDGER ID</span>
                <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/30 px-1.5 rounded border border-emerald-500/20">{user.id}</span>
              </div>

              {/* Opciones */}
              <div className="p-1 space-y-0.5">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white rounded transition-colors text-left font-sans">
                  <Settings size={14} /> Configuración de Perfil
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white rounded transition-colors text-left font-sans">
                  <Activity size={14} /> Historial de Actividad
                </button>
                <div className="h-px bg-white/5 my-1 mx-2" />
                <button className="w-full flex items-center gap-3 px-3 py-2 text-xs text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 rounded transition-colors text-left font-sans font-medium">
                  <LogOut size={14} /> Cerrar Sesión Segura
                </button>
              </div>

              {/* Footer System Version */}
              <div className="p-1.5 border-t border-white/5 bg-black/40 text-[9px] text-center text-zinc-600 font-mono">
                ORBITAL PRIME v1.0.4 :: SECURE
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default OrbitalNavbar;