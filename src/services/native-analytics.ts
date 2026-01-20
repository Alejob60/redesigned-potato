// Motor de Analítica Nativo - Reemplazo de Solomon-3D
// src/services/native-analytics.ts

import { EventEmitter } from 'events';

interface DetectionObject {
  id: string;
  type: 'person' | 'vehicle' | 'motorcycle' | 'animal';
  confidence: number;
  bbox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  timestamp: number;
  cameraId: string;
  tenantId: string;
}

interface AnalyticsEvent {
  type: 'intrusion' | 'loitering' | 'object_removed' | 'object_placed' | 'line_crossing';
  severity: 'low' | 'medium' | 'high' | 'critical';
  detections: DetectionObject[];
  cameraId: string;
  timestamp: number;
  zone?: string;
}

interface CameraAnalyticsConfig {
  cameraId: string;
  enabled: boolean;
  detectionZones: Array<{
    name: string;
    points: Array<{ x: number; y: number }>;
    type: 'intrusion' | 'loitering' | 'line';
  }>;
  sensitivity: number; // 1-100
  alertThreshold: number; // Porcentaje de confianza mínimo
  recordingDuration: number; // segundos
}

class NativeAnalyticsEngine extends EventEmitter {
  private configs: Map<string, CameraAnalyticsConfig> = new Map();
  private activeDetections: Map<string, DetectionObject[]> = new Map();
  private eventHistory: AnalyticsEvent[] = [];
  private isRunning: boolean = false;

  constructor() {
    super();
    this.initializeDefaultConfigs();
  }

  private initializeDefaultConfigs(): void {
    // Configuraciones por defecto para cada cámara
    const defaultConfigs: CameraAnalyticsConfig[] = [
      {
        cameraId: 'camara_entrada',
        enabled: true,
        detectionZones: [
          {
            name: 'Zona de Entrada Principal',
            points: [{ x: 0.1, y: 0.3 }, { x: 0.9, y: 0.3 }, { x: 0.9, y: 0.8 }, { x: 0.1, y: 0.8 }],
            type: 'intrusion'
          },
          {
            name: 'Línea de Conteo',
            points: [{ x: 0.5, y: 0.6 }, { x: 0.8, y: 0.6 }],
            type: 'line'
          }
        ],
        sensitivity: 85,
        alertThreshold: 70,
        recordingDuration: 30
      },
      {
        cameraId: 'camara_pasillo',
        enabled: true,
        detectionZones: [
          {
            name: 'Zona de Loitering',
            points: [{ x: 0.3, y: 0.2 }, { x: 0.7, y: 0.2 }, { x: 0.7, y: 0.9 }, { x: 0.3, y: 0.9 }],
            type: 'loitering'
          }
        ],
        sensitivity: 75,
        alertThreshold: 65,
        recordingDuration: 45
      },
      {
        cameraId: 'camara_parking',
        enabled: true,
        detectionZones: [
          {
            name: 'Zona de Intrusión Nocturna',
            points: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }],
            type: 'intrusion'
          }
        ],
        sensitivity: 90,
        alertThreshold: 80,
        recordingDuration: 60
      }
    ];

    defaultConfigs.forEach(config => {
      this.configs.set(config.cameraId, config);
      this.activeDetections.set(config.cameraId, []);
      console.log(`🧠 Analytics configurado para: ${config.cameraId}`);
    });
  }

  public start(): void {
    if (this.isRunning) return;
    
    this.isRunning = true;
    console.log('🚀 MOTOR DE ANALÍTICA NATIVO INICIADO');
    
    // Simular procesamiento continuo
    setInterval(() => {
      if (this.isRunning) {
        this.processFrameAnalysis();
      }
    }, 1000); // Procesar 1 frame por segundo
  }

  public stop(): void {
    this.isRunning = false;
    console.log('🛑 MOTOR DE ANALÍTICA DETENIDO');
  }

  private processFrameAnalysis(): void {
    // Simular detección en tiempo real
    this.configs.forEach((config, cameraId) => {
      if (!config.enabled) return;

      // Generar detecciones aleatorias basadas en configuración
      const detections = this.generateSimulatedDetections(config);
      
      if (detections.length > 0) {
        this.activeDetections.set(cameraId, detections);
        
        // Procesar eventos basados en las detecciones
        this.processDetectionEvents(cameraId, detections, config);
      }
    });
  }

  private generateSimulatedDetections(config: CameraAnalyticsConfig): DetectionObject[] {
    const detections: DetectionObject[] = [];
    const now = Date.now();
    
    // Probabilidad de detección basada en sensibilidad
    const detectionProbability = config.sensitivity / 100;
    
    if (Math.random() > detectionProbability) return detections;

    // Generar entre 1-3 objetos detectados
    const objectCount = Math.floor(Math.random() * 3) + 1;
    
    for (let i = 0; i < objectCount; i++) {
      const objectType: DetectionObject['type'] = 
        ['person', 'vehicle', 'motorcycle'][Math.floor(Math.random() * 3)] as any;
      
      const confidence = Math.floor(Math.random() * 30) + config.alertThreshold;
      
      // Solo incluir detecciones por encima del umbral
      if (confidence >= config.alertThreshold) {
        detections.push({
          id: `det_${now}_${i}`,
          type: objectType,
          confidence,
          bbox: {
            x: Math.random() * 0.8,
            y: Math.random() * 0.8,
            width: 0.1 + Math.random() * 0.15,
            height: 0.15 + Math.random() * 0.2
          },
          timestamp: now,
          cameraId: config.cameraId,
          tenantId: 'cliente-demo'
        });
      }
    }
    
    return detections;
  }

  private processDetectionEvents(
    cameraId: string, 
    detections: DetectionObject[], 
    config: CameraAnalyticsConfig
  ): void {
    config.detectionZones.forEach(zone => {
      const zoneDetections = detections.filter(detection => 
        this.isInZone(detection.bbox, zone.points)
      );

      if (zoneDetections.length > 0) {
        const eventType: AnalyticsEvent['type'] = 
          zone.type === 'intrusion' ? 'intrusion' :
          zone.type === 'loitering' ? 'loitering' :
          'line_crossing';

        const averageConfidence = zoneDetections.reduce((sum, det) => sum + det.confidence, 0) / zoneDetections.length;
        const severity: AnalyticsEvent['severity'] = 
          averageConfidence > 90 ? 'critical' :
          averageConfidence > 80 ? 'high' :
          averageConfidence > 70 ? 'medium' : 'low';

        const event: AnalyticsEvent = {
          type: eventType,
          severity,
          detections: zoneDetections,
          cameraId,
          timestamp: Date.now(),
          zone: zone.name
        };

        this.eventHistory.push(event);
        
        // Mantener solo los últimos 1000 eventos
        if (this.eventHistory.length > 1000) {
          this.eventHistory.shift();
        }

        // Emitir evento para subscriptores
        this.emit('analytics_event', event);
        this.emit(`camera_${cameraId}_event`, event);

        console.log(`🚨 EVENTO ANALÍTICO: ${eventType} en ${cameraId} (${zone.name}) - Severidad: ${severity}`);
      }
    });
  }

  private isInZone(bbox: DetectionObject['bbox'], zonePoints: Array<{x: number, y: number}>): boolean {
    // Simplificación: verificar si el centro del bounding box está en la zona
    const centerX = bbox.x + bbox.width / 2;
    const centerY = bbox.y + bbox.height / 2;
    
    // Algoritmo point-in-polygon ray casting
    let inside = false;
    for (let i = 0, j = zonePoints.length - 1; i < zonePoints.length; j = i++) {
      const xi = zonePoints[i].x, yi = zonePoints[i].y;
      const xj = zonePoints[j].x, yj = zonePoints[j].y;
      
      const intersect = ((yi > centerY) !== (yj > centerY)) && 
        (centerX < (xj - xi) * (centerY - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    
    return inside;
  }

  public getActiveDetections(cameraId: string): DetectionObject[] {
    return this.activeDetections.get(cameraId) || [];
  }

  public getRecentEvents(
    cameraId?: string, 
    eventType?: AnalyticsEvent['type'],
    hoursBack: number = 24
  ): AnalyticsEvent[] {
    const cutoffTime = Date.now() - (hoursBack * 60 * 60 * 1000);
    
    return this.eventHistory.filter(event => {
      const timeMatch = event.timestamp > cutoffTime;
      const cameraMatch = !cameraId || event.cameraId === cameraId;
      const typeMatch = !eventType || event.type === eventType;
      
      return timeMatch && cameraMatch && typeMatch;
    });
  }

  public getCameraStats(cameraId: string): {
    totalEvents: number;
    eventsByType: Record<string, number>;
    averageConfidence: number;
    lastEvent?: AnalyticsEvent;
  } {
    const cameraEvents = this.eventHistory.filter(e => e.cameraId === cameraId);
    
    const eventsByType: Record<string, number> = {};
    let totalConfidence = 0;
    let detectionCount = 0;

    cameraEvents.forEach(event => {
      eventsByType[event.type] = (eventsByType[event.type] || 0) + 1;
      
      event.detections.forEach(detection => {
        totalConfidence += detection.confidence;
        detectionCount++;
      });
    });

    return {
      totalEvents: cameraEvents.length,
      eventsByType,
      averageConfidence: detectionCount > 0 ? totalConfidence / detectionCount : 0,
      lastEvent: cameraEvents[cameraEvents.length - 1]
    };
  }

  public updateCameraConfig(cameraId: string, updates: Partial<CameraAnalyticsConfig>): void {
    const existingConfig = this.configs.get(cameraId);
    if (existingConfig) {
      const updatedConfig = { ...existingConfig, ...updates };
      this.configs.set(cameraId, updatedConfig);
      console.log(`⚙️ Configuración actualizada para: ${cameraId}`);
    }
  }

  public getSystemStatus(): {
    totalCameras: number;
    activeCameras: number;
    totalEvents: number;
    eventsLastHour: number;
    cpuUsage: number;
    memoryUsage: number;
  } {
    const activeCameras = Array.from(this.configs.values())
      .filter(config => config.enabled).length;
    
    const lastHour = Date.now() - (60 * 60 * 1000);
    const eventsLastHour = this.eventHistory.filter(e => e.timestamp > lastHour).length;

    // Simular uso de recursos
    const cpuUsage = 45 + Math.random() * 10; // 45-55%
    const memoryUsage = 256 + Math.random() * 128; // 256-384 MB

    return {
      totalCameras: this.configs.size,
      activeCameras,
      totalEvents: this.eventHistory.length,
      eventsLastHour,
      cpuUsage: Math.round(cpuUsage),
      memoryUsage: Math.round(memoryUsage)
    };
  }
}

// Singleton para el motor de analítica
let analyticsInstance: NativeAnalyticsEngine | null = null;

export function getNativeAnalytics(): NativeAnalyticsEngine {
  if (!analyticsInstance) {
    analyticsInstance = new NativeAnalyticsEngine();
    analyticsInstance.start();
  }
  return analyticsInstance;
}

export type { DetectionObject, AnalyticsEvent, CameraAnalyticsConfig };
export default NativeAnalyticsEngine;