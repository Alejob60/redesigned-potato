# 🚀 ORBITAL PRIME VISION - GUÍA DE ARQUITECTURA & CONFIGURACIÓN

## 1. Stack Tecnológico (Justificación Táctica)

### Core UI & Animación
* **React 18 + Next.js:** Velocidad de renderizado militar con SSR.
* **Tailwind CSS + tailwindcss-animate:** Para el estilo "Cyberpunk" sin escribir CSS plano.
* **Framer Motion:** Para las transiciones "Insane" (ventanas que se materializan, menús que se deslizan).
* **Lucide React:** Iconografía técnica vectorial ligera.

### Lienzo Infinito (The War Room)
* **React Flow (@xyflow/react):** Motor del escritorio virtual. Permite nodos arrastrables (Cámaras) y conexiones (Rutas de escape).

### Gestión de Estado (El Cerebro)
* **Zustand:** Manejo de estado global ligero (sin el peso de Redux). Controla:
    * `useSystemStore`: Alertas activas, estado de red.
    * `useCameraStore`: Feeds de video activos en el lienzo.

### Utilidades de Componentes (Shadcn Base)
* **Radix UI Primitives:** Base accesible para Modales, Popovers y Dropdowns.
* **clsx & tailwind-merge:** Para combinar clases condicionales sin romper el diseño (ej: `bg-red-500` si hay alerta, `bg-cyan-500` si es normal).

## 2. Configuración Crítica del Sistema

### A. Sistema de Diseño (tailwind.config.ts)
Configuración de la paleta "Military Cyberpunk".

### B. Estructura de Carpetas
```
src/
├── app/              # Next.js App Router
├── components/       # Componentes reutilizables
│   ├── ui/          # Componentes base (shadcn)
│   ├── hud/         # Componentes del HUD
│   └── canvas/      # Componentes del lienzo
├── hooks/           # Hooks personalizados
├── lib/             # Utilidades
├── stores/          # Zustand stores
└── types/           # Tipos TypeScript
```

## 3. Flujo de Trabajo
* **Instalar:** `pnpm install`
* **Iniciar:** `pnpm dev`
* **Crear Componente:** Usar GlassCard como base para todo panel nuevo.
* **Estado:** Usar los hooks de Zustand para leer datos, nunca pasar props más de 2 niveles hacia abajo.

## 4. Convenciones de Código
* **Nombres de componentes:** PascalCase
* **Variables de estado:** camelCase con prefijo `is` o `has`
* **Clases CSS:** Tailwind utility classes
* **Animaciones:** Framer Motion variants
* **Colores:** Usar variables de tailwind.config.ts

## 5. Performance & Optimización
* **Code Splitting:** Next.js dynamic imports
* **Memoización:** React.memo para componentes pesados
* **Bundle Analysis:** `pnpm build` + análisis de bundle
* **Lazy Loading:** Imágenes y componentes no críticos

## 6. Testing Strategy
* **Unit Tests:** Jest + React Testing Library
* **E2E Tests:** Playwright para flujos críticos
* **Visual Regression:** Chromatic para componentes UI