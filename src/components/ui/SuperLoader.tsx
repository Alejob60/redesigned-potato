// Loader Profesional - Super Professional Loading Screen
// src/components/ui/SuperLoader.tsx

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Satellite, Shield, Cpu, Database, Wifi, Lock, CheckCircle } from 'lucide-react';

interface LoadingStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: 'pending' | 'loading' | 'completed';
  progress: number;
}

const SuperLoader: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const loadingSteps: LoadingStep[] = [
    {
      id: 'security',
      title: 'Inicializando Seguridad',
      description: 'Verificando aislamiento multi-tenant',
      icon: <Lock className="w-6 h-6" />,
      status: 'pending',
      progress: 0
    },
    {
      id: 'network',
      title: 'Conectando Infraestructura',
      description: 'Estableciendo túneles seguros',
      icon: <Wifi className="w-6 h-6" />,
      status: 'pending',
      progress: 0
    },
    {
      id: 'core',
      title: 'Activando Orbital Core',
      description: 'Iniciando motores nativos',
      icon: <Cpu className="w-6 h-6" />,
      status: 'pending',
      progress: 0
    },
    {
      id: 'analytics',
      title: 'Cargando Analítica',
      description: 'Preparando motores de detección',
      icon: <Database className="w-6 h-6" />,
      status: 'pending',
      progress: 0
    },
    {
      id: 'dashboard',
      title: 'Renderizando Interface',
      description: 'Construyendo dashboard táctico',
      icon: <Satellite className="w-6 h-6" />,
      status: 'pending',
      progress: 0
    }
  ];

  useEffect(() => {
    if (currentStep >= loadingSteps.length) {
      setIsComplete(true);
      return;
    }

    const currentStepData = loadingSteps[currentStep];
    let progress = 0;
    
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5; // Progreso variable
      
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Actualizar estado del paso
        setTimeout(() => {
          setCurrentStep(prev => prev + 1);
        }, 500);
      }
      
      // Actualizar visualmente el progreso
      const updatedSteps = [...loadingSteps];
      updatedSteps[currentStep] = {
        ...currentStepData,
        status: progress < 100 ? 'loading' : 'completed',
        progress
      };
    }, 100);

    return () => clearInterval(interval);
  }, [currentStep]);

  const getStatusColor = (status: LoadingStep['status']) => {
    switch (status) {
      case 'completed': return 'text-emerald-500';
      case 'loading': return 'text-cyan-500';
      case 'pending': return 'text-slate-500';
    }
  };

  const getStatusIcon = (status: LoadingStep['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'loading': return (
        <div className="w-5 h-5 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      );
      case 'pending': return <div className="w-5 h-5 rounded-full bg-slate-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        {/* Header del Loader */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 mb-6"
          >
            <Satellite className="w-10 h-10 text-white" />
          </motion.div>
          
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2"
          >
            ORBITAL PRIME
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-slate-400 text-lg"
          >
            Sistema de Videovigilancia Inteligente
          </motion.p>
        </div>

        {/* Barra de Progreso Global */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isComplete ? 1 : currentStep / loadingSteps.length }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="h-2 bg-slate-800 rounded-full mb-8 overflow-hidden"
        >
          <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
        </motion.div>

        {/* Pasos de Carga */}
        <div className="space-y-4 mb-8">
          <AnimatePresence mode="wait">
            {loadingSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center space-x-4 p-4 rounded-xl border transition-all duration-300 ${
                  index === currentStep 
                    ? 'bg-slate-800/50 border-cyan-500/30 shadow-lg shadow-cyan-500/10' 
                    : index < currentStep
                      ? 'bg-slate-800/30 border-emerald-500/20'
                      : 'bg-slate-800/20 border-slate-700/30'
                }`}
              >
                <div className={`flex-shrink-0 ${getStatusColor(step.status)}`}>
                  {index < currentStep ? getStatusIcon('completed') : 
                   index === currentStep ? getStatusIcon(step.status) : 
                   getStatusIcon('pending')}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold ${
                    index <= currentStep ? 'text-white' : 'text-slate-500'
                  }`}>
                    {step.title}
                  </h3>
                  <p className={`text-sm ${
                    index <= currentStep ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    {step.description}
                  </p>
                </div>
                
                {index === currentStep && step.status === 'loading' && (
                  <div className="flex-shrink-0 w-24">
                    <div className="flex items-center justify-between text-xs text-cyan-400">
                      <span>{Math.round(step.progress)}%</span>
                    </div>
                    <div className="mt-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-cyan-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${step.progress}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </div>
                  </div>
                )}
                
                {index < currentStep && (
                  <div className="flex-shrink-0 text-emerald-500">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Estado del Sistema */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700">
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
            <span className="text-slate-300 text-sm font-mono">
              {isComplete ? 'SISTEMA LISTO' : 'INICIALIZANDO COMPONENTES'}
            </span>
          </div>
        </motion.div>

        {/* Indicador de Seguridad */}
        {isComplete && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/30">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-mono">
                SEGURIDAD MULTI-TENANT ACTIVA
              </span>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default SuperLoader;