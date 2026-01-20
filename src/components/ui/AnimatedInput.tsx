import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface AnimatedInputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  disabled?: boolean;
  className?: string;
  required?: boolean;
  icon?: React.ReactNode;
}

const AnimatedInput: React.FC<AnimatedInputProps> = ({
  label,
  placeholder,
  type = 'text',
  value = '',
  onChange,
  error,
  disabled = false,
  className = '',
  required = false,
  icon
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  const inputVariants = {
    rest: {
      boxShadow: '0 0 0 rgba(6, 182, 212, 0)',
      borderColor: error ? 'rgba(244, 63, 94, 0.5)' : 'rgba(255, 255, 255, 0.1)'
    },
    focus: {
      boxShadow: '0 0 15px rgba(6, 182, 212, 0.3)',
      borderColor: error ? 'rgba(244, 63, 94, 0.8)' : 'rgba(6, 182, 212, 0.8)',
      transition: { duration: 0.3 }
    }
  };

  return (
    <div className={clsx('space-y-2', className)}>
      {label && (
        <motion.label
          className={clsx(
            'block text-sm font-medium text-zinc-300',
            required && 'after:content-["_*"] after:text-rose-400'
          )}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {label}
        </motion.label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-500">
            {icon}
          </div>
        )}

        <motion.input
          type={type}
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          className={clsx(
            'w-full bg-zinc-900/50 border rounded-lg px-4 py-3',
            'text-zinc-100 placeholder-zinc-500',
            'focus:outline-none transition-all duration-300',
            icon && 'pl-10',
            error && 'border-rose-500/50',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
          variants={inputVariants}
          animate={isFocused || error ? 'focus' : 'rest'}
          initial="rest"
        />

        {/* Animated underline effect */}
        <motion.div
          className={clsx(
            'absolute bottom-0 left-0 right-0 h-0.5',
            error ? 'bg-rose-500' : 'bg-cyan-500'
          )}
          initial={{ scaleX: 0 }}
          animate={{ 
            scaleX: isFocused ? 1 : 0,
            backgroundColor: error ? '#f43f5e' : '#06b6d4'
          }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {error && (
        <motion.p
          className="text-sm text-rose-400 font-medium"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
};

export default AnimatedInput;