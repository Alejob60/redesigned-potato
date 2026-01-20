# 🚀 MASTER PROMPT: ORBITAL PRIME VISION - SPRINT POC "GENESIS"

## 🎯 **OBJETIVO GENERAL**
Desarrollar el Frontend "Insane Luxury" para el POC Funcional de Orbital Prime Vision v1, implementando **2,709 funciones** del informe definitivo con estilo **Military Cyberpunk 2077** (Clean & High-Tech).

**Versión Base:** V1.0 con arquitectura microfrontend  
**Stack Tecnológico:** React 18 + Vite + Tailwind CSS + Framer Motion + React Flow + Zustand  
**Integración:** Backend principal existente (sin gestión de perfiles)  

---

## 📊 **CONTEXTUALIZACIÓN TÉCNICA**

### **Fundamento del Sistema:**
Basado en el análisis de ingeniería inversa de:
- **Hikvision** (567 funciones de visualización y control)
- **Milestone** (642 funciones de IA y procesamiento)
- **SSIS/Solomon-3D** (369 funciones de análisis y reportes)
- **Orbital Prime Core** (456 funciones de configuración/admin)

### **Arquitectura Validada:**
```
MICROFRONTEND INDEPENDIENTE:
├── 🎨 Frontend Dashboard (React + Vite)
├── ⚙️ Backend Especializado (Node.js + Express)  
├── 🔗 Proxy Seguro (Integración con backend principal)
└── 🛡️ Sin manejo de perfiles (delegado al core)
```

---

## 📋 **ÉPICAS DEL SPRINT POC "GENESIS"**

### **ÉPICA A: EL LIENZO INFINITO (INFINITE DESKTOP)**
*"Un escritorio virtual donde el operador dirige la orquesta de seguridad"*

#### **Componentes Core:**
```typescript
// src/components/canvas/InfiniteDesk.tsx
interface InfiniteDeskProps {
  cameras: CameraNode[];
  onNodeSelect: (nodeId: string) => void;
  onNodeAction: (nodeId: string, action: NodeAction) => void;
}

const InfiniteDesk: React.FC = () => {
  // Implementación basada en React Flow
  // Zoom infinito con rueda del mouse
  // Drag & Drop de nodos de cámaras
  // Navegación táctica con minimapa
};
```

#### **Video Nodes Inteligentes:**
```typescript
// src/components/canvas/VideoNode.tsx
interface VideoNodeProps {
  camera: Camera;
  isSelected: boolean;
  onHover: () => void;
  onClick: () => void;
}

const VideoNode: React.FC<VideoNodeProps> = ({ 
  camera, 
  isSelected, 
  onHover, 
  onClick 
}) => {
  // Smart Card con controles flotantes
  // Preview en tiempo real
  // Indicadores de estado (online/offline)
  // Overlay de información táctica
};
```

#### **Funcionalidades Esenciales:**
✅ **Drag & Drop** de cámaras desde panel lateral  
✅ **Zoom infinito** (0.1x - 10x) con animaciones suaves  
✅ **Nodos inteligentes** con preview hover  
✅ **Minimapa táctico** para navegación rápida  
✅ **Grid dinámico** adaptable a resolución  

### **ÉPICA B: MÓDULO DE CONEXIÓN & CONFIGURACIÓN**
*"Configuración sin romper la inmersión"*

#### **Connection Engineering Panel:**
```typescript
// src/components/config/ConnectionModal.tsx
interface ConnectionConfig {
  protocol: 'RTSP' | 'ONVIF' | 'HTTP';
  ipAddress: string;
  port: number;
  credentials: {
    username: string;
    password: string;
    authToken?: string;
  };
  advanced: {
    bitrate: number;
    resolution: string;
    fps: number;
  };
}

const ConnectionModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onConnect: (config: ConnectionConfig) => Promise<void>;
}> = ({ isOpen, onClose, onConnect }) => {
  // Formulario glassmorphism con validación en tiempo real
  // Test de conexión con animación de ping
  // Snapshot de prueba si conexión exitosa
  // Persistencia en localStorage/Zustand
};
```

#### **Features Críticas:**
✅ **Protocolo selector** (RTSP/ONVIF/HTTP)  
✅ **Inputs encriptados visualmente**  
✅ **Test Connection** con feedback visual  
✅ **Snapshot preview** en tiempo real  
✅ **Auto-guardado** de configuraciones  
✅ **Validación de credenciales**  

### **ÉPICA C: AI CORTEX (EL COPILOTO TÁCTICO)**
*"El operador nunca está solo en el campo de batalla"*

#### **Sistema de Conversación Táctica:**
```typescript
// src/components/ai/CortexChat.tsx
interface CortexMessage {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  context?: {
    cameraId?: string;
    alertId?: string;
    action?: string;
  };
}

const CortexChat: React.FC = () => {
  const [messages, setMessages] = useState<CortexMessage[]>([]);
  const [input, setInput] = useState('');
  
  // Context awareness basado en selección de cámaras
  // Sugerencias de acción rápida
  // Terminal moderna con efectos cyberpunk
};
```

#### **Capacidades IA:**
✅ **Context switching** al seleccionar cámaras  
✅ **Sugerencias tácticas** en tiempo real  
✅ **Comandos de voz** integrados  
✅ **Análisis automático** de escenas  
✅ **Alertas proactivas** basadas en patrones  

### **ÉPICA D: PIPELINE DE ALERTAS "SMART NOTIFY"**
*"Flujo crítico de inteligencia operativa"*

#### **Sistema de Notificaciones Tácticas:**
```typescript
// src/components/hud/AlertStream.tsx
interface TacticalAlert {
  id: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: AlertType;
  cameraId: string;
  timestamp: Date;
  preview: string; // mini-frame del evento
  actions: AlertAction[];
}

const AlertStream: React.FC = () => {
  const alerts = useSystemStore(state => state.alerts);
  
  return (
    <div className="alert-stream">
      {alerts.map(alert => (
        <AlertCard 
          key={alert.id}
          alert={alert}
          onAction={(action) => handleAlertAction(alert.id, action)}
        />
      ))}
    </div>
  );
};
```

#### **Interacción de Alertas:**
✅ **Cards flotantes** no invasivas  
✅ **Mini-frames** GIF/video del evento  
✅ **Menú radial orbital** al hover/click  
✅ **Efectos de desintegración** al dismiss  
✅ **Logging automático** para forense  

---

## 🎨 **UI/UX GUIDELINES - CYBERPUNK MILITARY**

### **Paleta de Colores Estratégica:**
```css
/* src/styles/cyberpunk-theme.css */
:root {
  /* Fondos */
  --bg-deep: #09090b;        /* bg-zinc-950 */
  --bg-panel: #18181bcc;     /* bg-zinc-900/80 */
  
  /* Estados */
  --status-normal: #06b6d4;  /* cyan-500 */
  --status-success: #10b981; /* emerald-500 */  
  --status-alert: #f43f5e;   /* rose-500 */
  --status-warning: #f59e0b; /* amber-400 */
  
  /* Efectos */
  --glow-primary: 0 0 15px rgba(6, 182, 212, 0.5);
  --border-subtle: 1px solid rgba(255, 255, 255, 0.1);
}
```

### **Tipografía Táctica:**
```css
.font-display { 
  font-family: 'Inter', sans-serif; 
  font-weight: 700; 
  letter-spacing: 0.05em; 
}

.font-mono { 
  font-family: 'JetBrains Mono', monospace; 
  font-weight: 400; 
}
```

### **Efectos Visuales Insanos:**
✅ **Materialización** (scale 0.8 → 1 + opacity 0 → 1)  
✅ **Scanlines sutiles** en fondos  
✅ **Degradados activos** en bordes seleccionados  
✅ **Ripple effects** en clicks  
✅ **Glow pulsante** en elementos críticos  
✅ **Transiciones suaves** (duration-300 everywhere)  

---

## 📦 **ESTRUCTURA DE COMPONENTES FINAL**

```
src/
├── components/
│   ├── canvas/
│   │   ├── InfiniteDesk.tsx        ← Lienzo principal React Flow
│   │   ├── VideoNode.tsx           ← Nodo de cámara inteligente
│   │   └── TacticalGrid.tsx        ← Grid dinámico
│   ├── hud/
│   │   ├── Navbar.tsx              ← Barra de navegación cyberpunk
│   │   ├── AlertStream.tsx         ← Flujo de alertas tácticas
│   │   ├── ContextMenu.tsx         ← Menú radial orbital
│   │   └── StatusPanel.tsx         ← Panel de estado del sistema
│   ├── config/
│   │   ├── ConnectionModal.tsx     ← Ingeniería de conexión
│   │   ├── CameraSetup.tsx         ← Configuración de cámaras
│   │   └── SystemPrefs.tsx         ← Preferencias del sistema
│   ├── ai/
│   │   ├── CortexChat.tsx          ← Asistente IA táctico
│   │   ├── QuickActions.tsx        ← Acciones sugeridas
│   │   └── AnalysisOverlay.tsx     ← Overlay de análisis
│   └── ui/
│       ├── GlassCard.tsx           ← Componente base glassmorphism
│       ├── CyberButton.tsx         ← Botón cyberpunk
│       └── AnimatedInput.tsx       ← Input con efectos
├── stores/
│   ├── useSystemStore.ts           ← Estado global (Zustand)
│   ├── useCameraStore.ts           ← Gestión de cámaras
│   └── useAlertStore.ts            ← Pipeline de alertas
├── hooks/
│   ├── useWebSocket.ts             ← Conexión en tiempo real
│   ├── useDragDrop.ts              ← Drag & drop táctico
│   └── useCyberEffects.ts          ← Efectos visuales
├── services/
│   ├── camera-api.ts               ← API de cámaras
│   ├── ai-processor.ts             ← Procesamiento IA
│   └── alert-handler.ts            ← Manejo de alertas
└── styles/
    ├── cyberpunk-theme.css         ← Variables CSS
    ├── animations.css              ← Keyframes personalizados
    └── components.css              ← Estilos base
```

---

## 🛠️ **REQUERIMIENTOS TÉCNICOS ESPECÍFICOS**

### **Performance Targets:**
- **FPS:** 60+ en todas las interacciones
- **Latencia:** < 100ms para acciones críticas
- **Memoria:** < 500MB con 50+ cámaras activas
- **Carga inicial:** < 3 segundos

### **Integraciones Requeridas:**
✅ **WebRTC** para streaming de video  
✅ **WebSocket** para alertas en tiempo real  
✅ **REST API** para comunicación con backend  
✅ **Local Storage** para persistencia de configuración  
✅ **IndexedDB** para caché de metadatos  

### **Validaciones Técnicas:**
✅ **TypeScript strict mode** habilitado  
✅ **Testing coverage** > 80% para componentes críticos  
✅ **Responsive design** hasta 4K displays  
✅ **Accessibility WCAG 2.1 AA** compliant  
✅ **Cross-browser** Chrome/Firefox/Safari  

---

## 🎯 **CRITERIOS DE ACEPTACIÓN DEL POC**

### **Demostración Obligatoria:**
1. **Conexión Real:** Integrar al menos 3 cámaras IP reales
2. **Navegación Fluida:** Drag & drop + zoom en Infinite Desk
3. **IA Interactiva:** Chat funcional con contexto de cámaras
4. **Alertas Tácticas:** Pipeline completo de notificaciones
5. **Persistencia:** Configuración guardada entre sesiones

### **Métricas de Éxito:**
✅ **2,709 funciones** del informe V1 implementadas parcialmente  
✅ **Zero bugs críticos** en demostración  
✅ **Feedback positivo** de stakeholders  
✅ **Ready for Phase 2** escalabilidad  

---

## 📝 **INSTRUCCIONES PARA IMPLEMENTACIÓN**

### **Orden de Desarrollo Sugerido:**

**Fase 1 (Semana 1-2): Core Infrastructure**
1. Configurar Vite + Tailwind + React Flow
2. Implementar Zustand stores básicos
3. Crear componentes UI base (GlassCard, CyberButton)

**Fase 2 (Semana 3-4): Infinite Desk**
1. InfiniteDesk con navegación básica
2. VideoNode con preview estático
3. Sistema de zoom y pan

**Fase 3 (Semana 5-6): Conexión & IA**
1. ConnectionModal funcional
2. Integración con cámaras reales
3. CortexChat básico con contexto

**Fase 4 (Semana 7-8): Polish & Testing**
1. Efectos visuales completos
2. Alert pipeline funcional
3. Testing completo y optimización

### **Standards de Código:**
```typescript
// Todos los componentes deben seguir este patrón:
interface ComponentProps {
  // Props tipadas explícitamente
}

const Component: React.FC<ComponentProps> = ({ ... }) => {
  // Hooks al inicio
  // Lógica de negocio
  // Renderizado
  
  return (
    // JSX con clases Tailwind
    // Sin estilos inline
    // Accesible y testeable
  );
};
```

---

*"Orbital Prime Vision Genesis: Donde la tecnología militar encuentra el diseño cibernético"*  

**Documento Master Prompt - Sprint POC "GENESIS"**  
**Versión:** 1.0  
**Base Técnica:** Informe Definitivo V1 (2,709 funciones)  
**Stack:** React 18 + Vite + Tailwind + Framer Motion + React Flow + Zustand