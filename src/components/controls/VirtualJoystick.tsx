'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Move, ZoomIn, ZoomOut, RotateCw, RotateCcw } from 'lucide-react';

interface VirtualJoystickProps {
  cameraId: string;
  onPTZCommand: (command: PTZCommand) => void;
  isActive: boolean;
}

interface PTZCommand {
  type: 'move' | 'zoom' | 'preset' | 'stop';
  x?: number; // -1 to 1
  y?: number; // -1 to 1
  zoom?: 'in' | 'out';
  preset?: number;
}

const VirtualJoystick: React.FC<VirtualJoystickProps> = ({ 
  cameraId, 
  onPTZCommand,
  isActive 
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [currentPreset, setCurrentPreset] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Motion values for smooth animations
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useTransform(x, [-100, 100], [0.8, 1.2]);
  
  // Handle drag interactions
  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    // Return to center with spring animation
    x.set(0, { type: "spring", stiffness: 300, damping: 20 });
    y.set(0, { type: "spring", stiffness: 300, damping: 20 });
    
    // Send stop command
    onPTZCommand({ type: 'stop' });
  };

  const handleDrag = (_: any, info: any) => {
    if (!containerRef.current) return;
    
    const containerRect = containerRef.current.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;
    
    // Calculate normalized coordinates (-1 to 1)
    const normalizedX = (info.point.x - containerRect.left - centerX) / (centerX * 0.7);
    const normalizedY = (info.point.y - containerRect.top - centerY) / (centerY * 0.7);
    
    // Clamp values to -1 to 1 range
    const clampedX = Math.max(-1, Math.min(1, normalizedX));
    const clampedY = Math.max(-1, Math.min(1, normalizedY));
    
    x.set(clampedX * 100);
    y.set(clampedY * 100);
    
    // Send continuous PTZ command
    onPTZCommand({
      type: 'move',
      x: clampedX,
      y: clampedY
    });
  };

  const handleZoom = (direction: 'in' | 'out') => {
    onPTZCommand({ type: 'zoom', zoom: direction });
    
    // Visual feedback animation
    const scaleValue = direction === 'in' ? 1.1 : 0.9;
    // Simulate zoom effect
  };

  const handlePreset = (presetNumber: number) => {
    setCurrentPreset(presetNumber);
    onPTZCommand({ type: 'preset', preset: presetNumber });
  };

  const presets = [1, 2, 3, 4, 5, 6];

  if (!isActive) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm rounded-xl flex items-center justify-center"
      >
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-3 text-slate-400">
            <Move className="w-full h-full" />
          </div>
          <div className="text-slate-300 font-mono text-sm">SELECCIONA UNA CÁMARA</div>
          <div className="text-slate-500 text-xs mt-1">para activar controles PTZ</div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 pointer-events-none"
    >
      {/* Main Joystick Area */}
      <div 
        ref={containerRef}
        className="absolute bottom-4 left-4 w-48 h-48 pointer-events-auto"
      >
        {/* Outer ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-cyan-500/30 bg-slate-900/50 backdrop-blur-md"
          style={{ scale }}
        />
        
        {/* Inner draggable area */}
        <motion.div
          className="absolute inset-8 rounded-full bg-slate-800/80 border-2 border-cyan-400/50 cursor-move flex items-center justify-center"
          drag
          dragConstraints={containerRef}
          dragElastic={0.2}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDrag={handleDrag}
          style={{ x, y }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="text-cyan-400">
            <Move className="w-8 h-8" />
          </div>
        </motion.div>
        
        {/* Center marker */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-400 pointer-events-none" />
        
        {/* Direction indicators */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 text-cyan-400/70 text-xs font-mono">
          UP
        </div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 text-cyan-400/70 text-xs font-mono">
          DOWN
        </div>
        <div className="absolute left-0 top-1/2 transform -translate-x-2 -translate-y-1/2 text-cyan-400/70 text-xs font-mono">
          LEFT
        </div>
        <div className="absolute right-0 top-1/2 transform translate-x-2 -translate-y-1/2 text-cyan-400/70 text-xs font-mono">
          RIGHT
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col space-y-2 pointer-events-auto">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleZoom('in')}
          className="p-3 bg-slate-900/80 backdrop-blur-md rounded-full border border-emerald-500/30 hover:border-emerald-500/50 transition-colors"
        >
          <ZoomIn className="w-6 h-6 text-emerald-400" />
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleZoom('out')}
          className="p-3 bg-slate-900/80 backdrop-blur-md rounded-full border border-rose-500/30 hover:border-rose-500/50 transition-colors"
        >
          <ZoomOut className="w-6 h-6 text-rose-400" />
        </motion.button>
      </div>

      {/* Preset Controls */}
      <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-700/50 p-3 pointer-events-auto">
        <div className="text-xs text-slate-400 font-mono mb-2 text-center">PRESETS</div>
        <div className="grid grid-cols-3 gap-2">
          {presets.map((preset) => (
            <motion.button
              key={preset}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handlePreset(preset)}
              className={`w-8 h-8 rounded-lg font-mono text-xs transition-all ${
                currentPreset === preset
                  ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {preset}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Status Indicator */}
      <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md rounded-lg border border-slate-700/50 p-3 pointer-events-auto">
        <div className="flex items-center space-x-2 mb-2">
          <div className={`w-3 h-3 rounded-full ${isDragging ? 'bg-green-500 animate-pulse' : 'bg-slate-500'}`}></div>
          <span className="text-xs font-mono text-slate-300">PTZ ACTIVE</span>
        </div>
        
        <div className="text-[10px] font-mono text-slate-400 space-y-1">
          <div>X: {x.get().toFixed(1)}</div>
          <div>Y: {y.get().toFixed(1)}</div>
          <div className="text-cyan-400">CAM: {cameraId}</div>
        </div>
      </div>

      {/* Touch Instructions */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-black/70 backdrop-blur-sm rounded-lg px-3 py-2 pointer-events-auto">
        <div className="text-[10px] text-slate-300 font-mono text-center">
          🎮 ARRASTRA EL JOYSTICK • PRESIONA ZOOM • SELECCIONA PRESET
        </div>
      </div>
    </motion.div>
  );
};

// Hook para manejar comandos PTZ
export const usePTZController = (cameraId: string) => {
  const sendPTZCommand = (command: PTZCommand) => {
    // Simular envío de comando PTZ real
    console.log(`PTZ_COMMAND_${cameraId}:`, command);
    
    // Aquí iría la llamada real a la API
    // Ejemplo: fetch(`/api/cameras/${cameraId}/ptz`, { method: 'POST', body: JSON.stringify(command) })
  };

  return { sendPTZCommand };
};

export default VirtualJoystick;