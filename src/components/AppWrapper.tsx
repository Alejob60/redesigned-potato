// Wrapper de Aplicación con Loader Profesional
// src/components/AppWrapper.tsx

'use client';

import React, { useState, useEffect } from 'react';
import SuperLoader from './ui/SuperLoader';
import CameraFlowDashboard from './dashboard/CameraFlowDashboard';
import { TenantProvider } from '../context/TenantContext';
import { getNativeTranscoder } from '../services/native-transcoder';
import { getNativeAnalytics } from '../services/native-analytics';

interface AppWrapperProps {
  children?: React.ReactNode;
}

const AppWrapper: React.FC<AppWrapperProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        console.log('🚀 INICIANDO ORBITAL PRIME...');
        
        // Paso 1: Inicializar servicios nativos
        await initializeNativeServices();
        
        // Paso 2: Verificar conectividad
        await verifySystemConnectivity();
        
        // Paso 3: Pre-cargar componentes críticos
        await preloadCriticalComponents();
        
        // Paso 4: Marcar como inicializado
        setIsInitialized(true);
        
        // Retraso para mostrar el loader profesional
        setTimeout(() => {
          setIsLoading(false);
          console.log('✅ ORBITAL PRIME INICIALIZADO CORRECTAMENTE');
        }, 2500);
        
      } catch (err: any) {
        console.error('❌ ERROR INICIALIZANDO APLICACIÓN:', err);
        setError(err.message || 'Error desconocido durante la inicialización');
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  const initializeNativeServices = async (): Promise<void> => {
    return new Promise((resolve) => {
      console.log('🔧 Inicializando servicios nativos...');
      
      // Inicializar transcodificador
      const transcoder = getNativeTranscoder();
      console.log('✅ Transcodificador nativo iniciado');
      
      // Inicializar motor de analítica
      const analytics = getNativeAnalytics();
      console.log('✅ Motor de analítica iniciado');
      
      setTimeout(resolve, 800);
    });
  };

  const verifySystemConnectivity = async (): Promise<void> => {
    return new Promise((resolve) => {
      console.log('📡 Verificando conectividad del sistema...');
      
      // Simular verificación de conexiones
      const connections = [
        { name: 'Cámara Entrada', status: 'online' },
        { name: 'Cámara Pasillo', status: 'online' },
        { name: 'Cámara Parking', status: 'warning' }
      ];
      
      console.table(connections);
      setTimeout(resolve, 600);
    });
  };

  const preloadCriticalComponents = async (): Promise<void> => {
    return new Promise((resolve) => {
      console.log('⚡ Precargando componentes críticos...');
      
      // Simular precarga de assets
      const assets = [
        'camera-icons',
        'analytics-engine',
        'security-modules',
        'ui-components'
      ];
      
      assets.forEach(asset => {
        console.log(`📦 Precargado: ${asset}`);
      });
      
      setTimeout(resolve, 400);
    });
  };

  // Mostrar loader mientras se inicializa
  if (isLoading) {
    return <SuperLoader />;
  }

  // Mostrar error si falla la inicialización
  if (error) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-red-400 mb-2">ERROR DE INICIALIZACIÓN</h1>
          <p className="text-slate-300 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  // Aplicación principal con providers
  return (
    <TenantProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {isInitialized ? (
          <CameraFlowDashboard />
        ) : (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <div className="text-cyan-400 font-mono">FINALIZANDO INICIALIZACIÓN</div>
            </div>
          </div>
        )}
      </div>
    </TenantProvider>
  );
};

export default AppWrapper;