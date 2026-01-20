import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  borderGlow?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '',
  hoverEffect = true,
  borderGlow = false
}) => {
  return (
    <motion.div
      className={cn(
        "relative bg-zinc-900/30 backdrop-blur-xl border border-zinc-700/50 rounded-xl p-6",
        "shadow-lg shadow-black/20",
        hoverEffect && "hover:bg-zinc-900/40 transition-all duration-300",
        borderGlow && "hover:border-cyan-500/70 hover:shadow-cyan-500/20",
        className
      )}
      whileHover={hoverEffect ? { y: -2 } : {}}
      transition={{ duration: 0.2 }}
    >
      {/* Efecto de brillo en las esquinas */}
      <div className="absolute inset-0 rounded-xl overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-xl -translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-xl translate-x-16 translate-y-16"></div>
      </div>
      
      {/* Contenido */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;