import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface Camera {
  id: string;
  name: string;
  ip: string;
  port: number;
  protocol: 'RTSP' | 'ONVIF' | 'HTTP';
  status: 'online' | 'offline' | 'connecting';
  streamUrl?: string;
  thumbnail?: string;
  position: { x: number; y: number };
  isSelected: boolean;
  lastSeen: Date;
}

export interface SystemState {
  // Cameras
  cameras: Camera[];
  activeCameras: string[];
  selectedCameraId: string | null;
  
  // System Status
  isConnected: boolean;
  isConnecting: boolean;
  systemHealth: {
    cpu: number;
    memory: number;
    network: number;
  };
  
  // UI State
  isSidebarOpen: boolean;
  isAiPanelOpen: boolean;
  zoomLevel: number;
  canvasPosition: { x: number; y: number };
  
  // Actions
  addCamera: (camera: Omit<Camera, 'id' | 'status' | 'isSelected' | 'lastSeen'>) => void;
  removeCamera: (cameraId: string) => void;
  updateCamera: (cameraId: string, updates: Partial<Camera>) => void;
  selectCamera: (cameraId: string | null) => void;
  toggleCameraActive: (cameraId: string) => void;
  
  // System Actions
  setConnected: (connected: boolean) => void;
  setConnecting: (connecting: boolean) => void;
  updateSystemHealth: (health: Partial<SystemState['systemHealth']>) => void;
  
  // UI Actions
  toggleSidebar: () => void;
  toggleAiPanel: () => void;
  setZoomLevel: (zoom: number) => void;
  setCanvasPosition: (position: { x: number; y: number }) => void;
  
  // Utility
  reset: () => void;
}

const useSystemStore = create<SystemState>()(
  devtools(
    (set, get) => ({
      // Initial State
      cameras: [],
      activeCameras: [],
      selectedCameraId: null,
      isConnected: false,
      isConnecting: false,
      systemHealth: {
        cpu: 0,
        memory: 0,
        network: 0
      },
      isSidebarOpen: true,
      isAiPanelOpen: false,
      zoomLevel: 1,
      canvasPosition: { x: 0, y: 0 },

      // Camera Actions
      addCamera: (cameraData) => set((state) => {
        const newCamera: Camera = {
          ...cameraData,
          id: `cam_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          status: 'connecting',
          isSelected: false,
          lastSeen: new Date()
        };
        
        return {
          cameras: [...state.cameras, newCamera]
        };
      }),

      removeCamera: (cameraId) => set((state) => ({
        cameras: state.cameras.filter(cam => cam.id !== cameraId),
        activeCameras: state.activeCameras.filter(id => id !== cameraId),
        selectedCameraId: state.selectedCameraId === cameraId ? null : state.selectedCameraId
      })),

      updateCamera: (cameraId, updates) => set((state) => ({
        cameras: state.cameras.map(cam => 
          cam.id === cameraId ? { ...cam, ...updates } : cam
        )
      })),

      selectCamera: (cameraId) => set({ selectedCameraId: cameraId }),

      toggleCameraActive: (cameraId) => set((state) => {
        const isActive = state.activeCameras.includes(cameraId);
        return {
          activeCameras: isActive
            ? state.activeCameras.filter(id => id !== cameraId)
            : [...state.activeCameras, cameraId]
        };
      }),

      // System Actions
      setConnected: (connected) => set({ isConnected: connected }),
      setConnecting: (connecting) => set({ isConnecting: connecting }),
      
      updateSystemHealth: (health) => set((state) => ({
        systemHealth: { ...state.systemHealth, ...health }
      })),

      // UI Actions
      toggleSidebar: () => set((state) => ({ 
        isSidebarOpen: !state.isSidebarOpen 
      })),
      
      toggleAiPanel: () => set((state) => ({ 
        isAiPanelOpen: !state.isAiPanelOpen 
      })),
      
      setZoomLevel: (zoom) => set({ zoomLevel: zoom }),
      
      setCanvasPosition: (position) => set({ canvasPosition: position }),

      // Reset
      reset: () => set({
        cameras: [],
        activeCameras: [],
        selectedCameraId: null,
        isConnected: false,
        isConnecting: false,
        systemHealth: { cpu: 0, memory: 0, network: 0 },
        isSidebarOpen: true,
        isAiPanelOpen: false,
        zoomLevel: 1,
        canvasPosition: { x: 0, y: 0 }
      })
    }),
    {
      name: 'system-store'
    }
  )
);

export default useSystemStore;