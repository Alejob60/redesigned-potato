// Tipos para el sistema Orbital Prime
export interface CameraSource {
  id: string;
  name: string;
  url: string;
  type: 'rtsp' | 'mjpg' | 'hls';
  status: 'online' | 'offline' | 'error';
  location?: {
    lat: number;
    lng: number;
  };
  lastUpdated: Date;
}

export interface DetectionResult {
  id: string;
  cameraId: string;
  timestamp: Date;
  detections: Array<{
    type: 'face' | 'body' | 'vehicle' | 'object';
    confidence: number;
    bbox: [number, number, number, number]; // [x, y, width, height]
    anonymized?: boolean;
  }>;
  processed: boolean;
}

export interface SystemMetrics {
  cpuUsage: number;
  memoryUsage: number;
  gpuUsage?: number;
  activeStreams: number;
  totalDetections: number;
  uptime: number; // segundos
  lastHeartbeat: Date;
}

export interface DashboardState {
  // Estado global del dashboard
  cameras: CameraSource[];
  currentView: 'grid' | 'map' | 'analytics';
  selectedCamera?: string;
  metrics: SystemMetrics;
  notifications: Notification[];
  isProcessing: boolean;
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

// Tipos para componentes de UI
export interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

// Tipos para servicios API
export interface ApiService {
  getCameras(): Promise<CameraSource[]>;
  getMetrics(): Promise<SystemMetrics>;
  processVideo(cameraId: string, videoUrl: string): Promise<DetectionResult>;
  getNotifications(): Promise<Notification[]>;
}

// Constantes del sistema
export const SYSTEM_CONSTANTS = {
  COLORS: {
    PRIMARY: '#0078d4',
    SUCCESS: '#107c10',
    WARNING: '#ffb900',
    ERROR: '#d13438',
    BACKGROUND: '#f3f2f1'
  },
  THEMES: {
    LIGHT: 'light',
    DARK: 'dark'
  },
  ANIMATION: {
    DURATION: {
      FAST: 150,
      NORMAL: 300,
      SLOW: 500
    },
    EASING: {
      DEFAULT: 'ease-in-out',
      SPRING: 'spring(0.2, 0.8)'
    }
  }
} as const;