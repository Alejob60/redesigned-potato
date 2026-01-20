// Microservicio de Extracción de Frames - Frame Extraction Service
// src/services/frame-extractor.ts

'use strict';

import { spawn } from 'child_process';
import { getPubSubService } from './pubsub-service';
import OpenCV from 'opencv4nodejs';
import fs from 'fs';
import path from 'path';

interface FrameData {
  frameId: string;
  timestamp: number;
  cameraId: string;
  frameBuffer: Buffer;
  metadata: {
    width: number;
    height: number;
    format: string;
    quality: number;
  };
  hash: string;
}

interface ExtractionConfig {
  cameraId: string;
  inputStream: string;
  extractionInterval: number; // ms
  quality: number; // 1-100
  maxWidth?: number;
  maxHeight?: number;
  enableMotionDetection: boolean;
}

class FrameExtractor {
  private config: ExtractionConfig;
  private pubsub: ReturnType<typeof getPubSubService>;
  private isRunning: boolean = false;
  private ffmpegProcess: any = null;
  private frameCounter: number = 0;
  private lastFrameHash: string = '';
  private motionThreshold: number = 30;

  constructor(config: ExtractionConfig) {
    this.config = config;
    this.pubsub = getPubSubService();
  }

  /**
   * Iniciar extracción de frames
   */
  public async start(): Promise<void> {
    if (this.isRunning) {
      throw new Error('Extractor ya está corriendo');
    }

    console.log(`🎬 Iniciando extractor para cámara: ${this.config.cameraId}`);
    
    try {
      await this.setupSubscriptions();
      await this.startFFmpegStream();
      this.isRunning = true;
      
      console.log(`✅ Extractor iniciado para: ${this.config.cameraId}`);
    } catch (error) {
      console.error('❌ Error iniciando extractor:', error);
      throw error;
    }
  }

  /**
   * Detener extracción de frames
   */
  public async stop(): Promise<void> {
    this.isRunning = false;
    
    if (this.ffmpegProcess) {
      this.ffmpegProcess.kill('SIGTERM');
      this.ffmpegProcess = null;
    }
    
    console.log(`🛑 Extractor detenido para: ${this.config.cameraId}`);
  }

  /**
   * Configurar subscripciones Pub/Sub
   */
  private async setupSubscriptions(): Promise<void> {
    const topicName = `camera-${this.config.cameraId}-frames`;
    const subscriptionName = `frame-extractor-${this.config.cameraId}`;
    
    try {
      // Crear topic si no existe
      try {
        await this.pubsub.createTopic(topicName);
      } catch (error: any) {
        if (!error.message.includes('ya existe')) {
          throw error;
        }
      }
      
      // Crear subscripción
      try {
        await this.pubsub.createSubscription(subscriptionName, topicName);
      } catch (error: any) {
        if (!error.message.includes('ya existe')) {
          throw error;
        }
      }
      
      console.log(`📬 Subscripción configurada: ${subscriptionName}`);
    } catch (error) {
      console.error('Error configurando Pub/Sub:', error);
      throw error;
    }
  }

  /**
   * Iniciar proceso FFmpeg para captura de frames
   */
  private async startFFmpegStream(): Promise<void> {
    return new Promise((resolve, reject) => {
      const ffmpegArgs = this.buildFFmpegArgs();
      
      this.ffmpegProcess = spawn('ffmpeg', ffmpegArgs, {
        stdio: ['ignore', 'pipe', 'pipe']
      });

      let frameBuffer: Buffer[] = [];
      
      this.ffmpegProcess.stdout.on('data', (chunk: Buffer) => {
        if (this.isRunning) {
          frameBuffer.push(chunk);
        }
      });

      this.ffmpegProcess.stderr.on('data', (data: Buffer) => {
        const logLine = data.toString();
        if (logLine.includes('frame=')) {
          console.log(`📹 FFmpeg log: ${logLine.trim()}`);
        }
      });

      this.ffmpegProcess.on('close', (code: number) => {
        console.log(`🎬 FFmpeg proceso terminado con código: ${code}`);
        if (this.isRunning) {
          // Reiniciar automáticamente si no fue detenido intencionalmente
          setTimeout(() => {
            if (this.isRunning) {
              this.startFFmpegStream().catch(console.error);
            }
          }, 1000);
        }
      });

      this.ffmpegProcess.on('error', (error: Error) => {
        console.error('❌ Error en proceso FFmpeg:', error);
        reject(error);
      });

      // Iniciar extracción periódica
      this.startFrameExtractionLoop();
      
      setTimeout(() => resolve(), 1000); // Dar tiempo a FFmpeg para iniciar
    });
  }

  /**
   * Construir argumentos de FFmpeg
   */
  private buildFFmpegArgs(): string[] {
    const args: string[] = [
      '-i', this.config.inputStream,
      '-vf', `fps=1/${this.config.extractionInterval / 1000}`, // Frames por intervalo
      '-f', 'image2pipe',
      '-pix_fmt', 'rgb24',
      '-vcodec', 'rawvideo',
      '-'
    ];

    if (this.config.maxWidth || this.config.maxHeight) {
      const scaleFilter = `scale=${this.config.maxWidth || -1}:${this.config.maxHeight || -1}`;
      args.splice(args.indexOf('-vf') + 1, 0, scaleFilter);
    }

    return args;
  }

  /**
   * Loop de extracción de frames
   */
  private startFrameExtractionLoop(): void {
    const extractFrame = async () => {
      if (!this.isRunning) return;

      try {
        const frameData = await this.extractSingleFrame();
        if (frameData) {
          await this.processFrame(frameData);
        }
      } catch (error) {
        console.error('Error extrayendo frame:', error);
      }

      // Programar siguiente extracción
      setTimeout(extractFrame, this.config.extractionInterval);
    };

    // Iniciar primer extracción
    setTimeout(extractFrame, 100);
  }

  /**
   * Extraer frame individual
   */
  private async extractSingleFrame(): Promise<FrameData | null> {
    // Esta sería la implementación real usando OpenCV
    // Por ahora simulamos la extracción
    
    const frameId = `frame_${this.config.cameraId}_${++this.frameCounter}_${Date.now()}`;
    const timestamp = Date.now();
    
    // Simular datos de frame (en producción usar OpenCV)
    const frameBuffer = Buffer.from(`frame_data_${frameId}`, 'utf8');
    const hash = this.calculateFrameHash(frameBuffer);
    
    // Solo enviar frame si hay movimiento significativo
    if (this.config.enableMotionDetection && !this.hasSignificantMotion(hash)) {
      return null;
    }
    
    this.lastFrameHash = hash;
    
    const frameData: FrameData = {
      frameId,
      timestamp,
      cameraId: this.config.cameraId,
      frameBuffer,
      metadata: {
        width: this.config.maxWidth || 1920,
        height: this.config.maxHeight || 1080,
        format: 'raw',
        quality: this.config.quality
      },
      hash
    };

    return frameData;
  }

  /**
   * Calcular hash de frame para detección de movimiento
   */
  private calculateFrameHash(frameBuffer: Buffer): string {
    return require('crypto')
      .createHash('md5')
      .update(frameBuffer)
      .digest('hex');
  }

  /**
   * Detectar movimiento significativo entre frames
   */
  private hasSignificantMotion(currentHash: string): boolean {
    if (!this.lastFrameHash) return true;
    
    // Comparación simple de hashes (en producción usar diferencia de píxeles)
    const similarity = this.calculateHashSimilarity(this.lastFrameHash, currentHash);
    return similarity < (100 - this.motionThreshold);
  }

  /**
   * Calcular similitud entre hashes
   */
  private calculateHashSimilarity(hash1: string, hash2: string): number {
    let differences = 0;
    for (let i = 0; i < hash1.length; i++) {
      if (hash1[i] !== hash2[i]) {
        differences++;
      }
    }
    return (1 - differences / hash1.length) * 100;
  }

  /**
   * Procesar frame extraído
   */
  private async processFrame(frameData: FrameData): Promise<void> {
    try {
      // Publicar frame en Pub/Sub
      const topicName = `camera-${this.config.cameraId}-frames`;
      
      await this.pubsub.publish(
        topicName,
        Buffer.from(JSON.stringify({
          frameId: frameData.frameId,
          timestamp: frameData.timestamp,
          cameraId: frameData.cameraId,
          metadata: frameData.metadata,
          hash: frameData.hash
        })),
        {
          frameId: frameData.frameId,
          cameraId: frameData.cameraId,
          timestamp: frameData.timestamp.toString(),
          source: 'frame_extractor'
        }
      );

      console.log(`📤 Frame publicado: ${frameData.frameId} (${frameData.hash.substring(0, 8)})`);
      
      // Guardar frame localmente para debugging (opcional)
      if (process.env.DEBUG_FRAMES === 'true') {
        await this.saveFrameLocally(frameData);
      }

    } catch (error) {
      console.error('Error procesando frame:', error);
    }
  }

  /**
   * Guardar frame localmente para debugging
   */
  private async saveFrameLocally(frameData: FrameData): Promise<void> {
    const debugDir = path.join(process.cwd(), 'debug', 'frames');
    
    if (!fs.existsSync(debugDir)) {
      fs.mkdirSync(debugDir, { recursive: true });
    }
    
    const filename = `${frameData.frameId}.bin`;
    const filepath = path.join(debugDir, filename);
    
    await fs.promises.writeFile(filepath, frameData.frameBuffer);
    console.log(`💾 Frame guardado para debug: ${filename}`);
  }

  /**
   * Obtener estadísticas del extractor
   */
  public getStats(): {
    cameraId: string;
    isRunning: boolean;
    framesExtracted: number;
    lastFrameTime?: number;
    motionDetection: boolean;
  } {
    return {
      cameraId: this.config.cameraId,
      isRunning: this.isRunning,
      framesExtracted: this.frameCounter,
      lastFrameTime: this.frameCounter > 0 ? Date.now() : undefined,
      motionDetection: this.config.enableMotionDetection
    };
  }

  /**
   * Actualizar configuración en tiempo real
   */
  public updateConfig(newConfig: Partial<ExtractionConfig>): void {
    this.config = { ...this.config, ...newConfig };
    console.log(`⚙️ Configuración actualizada para: ${this.config.cameraId}`);
  }
}

// Factory para crear extractores
export class FrameExtractorFactory {
  private static extractors: Map<string, FrameExtractor> = new Map();

  public static async createExtractor(config: ExtractionConfig): Promise<FrameExtractor> {
    if (this.extractors.has(config.cameraId)) {
      throw new Error(`Extractor para cámara ${config.cameraId} ya existe`);
    }

    const extractor = new FrameExtractor(config);
    this.extractors.set(config.cameraId, extractor);
    
    await extractor.start();
    
    return extractor;
  }

  public static getExtractor(cameraId: string): FrameExtractor | undefined {
    return this.extractors.get(cameraId);
  }

  public static async destroyExtractor(cameraId: string): Promise<void> {
    const extractor = this.extractors.get(cameraId);
    if (extractor) {
      await extractor.stop();
      this.extractors.delete(cameraId);
    }
  }

  public static getAllExtractors(): FrameExtractor[] {
    return Array.from(this.extractors.values());
  }
}

export default FrameExtractor;