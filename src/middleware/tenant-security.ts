// Middleware de Seguridad Multi-Tenant
// src/middleware/tenant-security.ts

import { NextRequest, NextResponse } from 'next/server';

export function tenantSecurityMiddleware(request: NextRequest) {
  const hostname = request.headers.get('host') || '';
  const userAgent = request.headers.get('user-agent') || '';
  
  // Extraer tenant del subdominio
  const tenantMatch = hostname.match(/^([a-zA-Z0-9-]+)\.orbitalprime/);
  const tenantId = tenantMatch ? tenantMatch[1] : null;
  
  // Validar tenant requerido
  if (!tenantId) {
    console.warn(`🚨 ACCESO DENEGADO: No tenant en hostname ${hostname}`);
    return new NextResponse(
      JSON.stringify({ 
        error: 'TENANT_REQUIRED', 
        message: 'Acceso solo permitido mediante subdominios clienteX.orbitalprime.com' 
      }), 
      { 
        status: 403, 
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
  
  // Validar formato de tenant
  if (!/^[a-zA-Z0-9-]{3,30}$/.test(tenantId)) {
    console.warn(`🚨 TENANT INVÁLIDO: ${tenantId}`);
    return new NextResponse(
      JSON.stringify({ 
        error: 'INVALID_TENANT_FORMAT', 
        message: 'Formato de tenant no válido' 
      }), 
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
  
  // Log de acceso autorizado
  console.info(`✅ ACCESO AUTORIZADO: Tenant=${tenantId}, IP=${request.ip || 'unknown'}, UA=${userAgent.substring(0, 50)}`);
  
  // Agregar tenant al request para uso posterior
  const response = NextResponse.next();
  response.headers.set('x-tenant-id', tenantId);
  
  return response;
}

// Middleware específico para API routes
export function apiTenantValidator(req: NextRequest) {
  const tenantId = req.headers.get('x-tenant-id');
  
  if (!tenantId) {
    return new NextResponse(
      JSON.stringify({ 
        error: 'MISSING_TENANT_HEADER', 
        message: 'Header x-tenant-id requerido para todas las llamadas API' 
      }), 
      { status: 401, headers: { 'Content-Type': 'application/json' } }
    );
  }
  
  return null; // Continuar con la request
}