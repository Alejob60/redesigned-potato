import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  blurIntensity?: 'sm' | 'md' | 'lg';
  borderColor?: 'default' | 'cyan' | 'emerald' | 'rose' | 'amber';
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  blurIntensity = 'md',
  borderColor = 'default'
}) => {
  const blurClasses = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md', 
    lg: 'backdrop-blur-lg'
  };

  const borderClasses = {
    default: 'border border-white/10',
    cyan: 'border border-cyan-500/30',
    emerald: 'border border-emerald-500/30',
    rose: 'border border-rose-500/30',
    amber: 'border border-amber-400/30'
  };

  const hoverVariants = hoverEffect ? {
    rest: { 
      scale: 1,
      boxShadow: '0 0 0 rgba(6, 182, 212, 0)'
    },
    hover: { 
      scale: 1.02,
      boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)',
      transition: { duration: 0.3 }
    }
  } : {};

  return (
    <motion.div
      className={clsx(
        'bg-zinc-900/80',
        blurClasses[blurIntensity],
        borderClasses[borderColor],
        'rounded-lg p-6',
        'transition-all duration-300',
        className
      )}
      variants={hoverVariants}
      initial="rest"
      whileHover={hoverEffect ? "hover" : undefined}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;