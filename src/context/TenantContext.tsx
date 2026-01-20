// Contexto Global de Tenant
// src/context/TenantContext.tsx

'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Tenant {
  id: string;
  name: string;
  plan: 'basic' | 'professional' | 'enterprise';
  createdAt: string;
}

interface TenantContextType {
  tenant: Tenant | null;
  isLoading: boolean;
  error: string | null;
  setTenant: (tenant: Tenant) => void;
  clearTenant: () => void;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export function TenantProvider({ children }: { children: ReactNode }) {
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeTenant();
  }, []);

  const initializeTenant = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Extraer tenant del hostname
      const hostname = window.location.hostname;
      const tenantMatch = hostname.match(/^([a-zA-Z0-9-]+)\.orbitalprime/);
      const tenantId = tenantMatch ? tenantMatch[1] : null;
      
      if (!tenantId) {
        throw new Error('SUBDOMINIO_TENANT_REQUERIDO');
      }
      
      // Validar formato
      if (!/^[a-zA-Z0-9-]{3,30}$/.test(tenantId)) {
        throw new Error('FORMATO_TENANT_INVÁLIDO');
      }
      
      // Simular fetch al backend (en producción sería una llamada real)
      const mockTenantData: Tenant = {
        id: tenantId,
        name: `${tenantId.charAt(0).toUpperCase() + tenantId.slice(1)} Security`,
        plan: 'professional',
        createdAt: new Date().toISOString()
      };
      
      setTenant(mockTenantData);
      console.log(`🎯 TENANT INICIALIZADO: ${tenantId}`);
      
    } catch (err: any) {
      console.error('❌ ERROR INICIALIZANDO TENANT:', err.message);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const clearTenant = () => {
    setTenant(null);
    setError(null);
  };

  return (
    <TenantContext.Provider value={{
      tenant,
      isLoading,
      error,
      setTenant,
      clearTenant
    }}>
      {children}
    </TenantContext.Provider>
  );
}

// Hook personalizado para usar el contexto
export function useTenant() {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant debe usarse dentro de TenantProvider');
  }
  return context;
}

// Hook para obtener tenant ID con validación
export function useTenantId(): string | null {
  const { tenant, isLoading, error } = useTenant();
  
  if (isLoading) return null;
  if (error || !tenant) return null;
  
  return tenant.id;
}

// Componente de protección de rutas por tenant
export function TenantProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoading, error, tenant } = useTenant();
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-cyan-400 font-mono">VALIDANDO ACCESO</div>
        </div>
      </div>
    );
  }
  
  if (error || !tenant) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center max-w-md p-6 bg-slate-800/50 backdrop-blur-xl rounded-xl border border-red-500/30">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-red-400 mb-2">ACCESO DENEGADO</h1>
          <p className="text-slate-300 mb-4">
            {error === 'SUBDOMINIO_TENANT_REQUERIDO' 
              ? 'Acceso solo permitido mediante subdominios clienteX.orbitalprime.com'
              : error === 'FORMATO_TENANT_INVÁLIDO'
                ? 'Formato de subdominio no válido'
                : 'No se pudo validar el tenant'
            }
          </p>
          <div className="text-xs text-slate-500 font-mono">
            ERROR_CODE: {error || 'UNKNOWN_ERROR'}
          </div>
        </div>
      </div>
    );
  }
  
  return <>{children}</>;
}